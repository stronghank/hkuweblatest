import PageHeader from "@/components/shared/PageHeader";
import config from "@/config";
import React, { useState, useCallback, useRef } from "react";
import * as XLSX from "xlsx";

interface UploadPageProps {}

// Define process steps
const PROCESS_STEPS = [
    { id: 1, name: "从excel提取数据" },
    { id: 2, name: "发起eSearch请求" },
    { id: 3, name: "检索论文" },
    { id: 4, name: "发起eSummary请求" },
    { id: 5, name: "封装eSummary响应" },
    { id: 6, name: "发起eFetch请求" },
    { id: 7, name: "封装eFetch 响应" },
    { id: 8, name: "写入数据库" },
    { id: 9, name: "执行完毕" },
];

type ExtractedData = {
    Year: string;
    Title: string;
    Journal: string;
}[];

const UploadPage: React.FC<UploadPageProps> = ({}) => {
    const [file, setFile] = useState<File | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);
    const [extractedData, setExtractedData] = useState<ExtractedData>([]);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback(
        (e: React.DragEvent<HTMLDivElement>) => {
            e.preventDefault();
            setIsDragging(false);
        },
        []
    );

    const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);

        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            const droppedFile = e.dataTransfer.files[0];
            if (validateFile(droppedFile)) {
                setFile(droppedFile);
                processExcelFile(droppedFile);
            }
        }
    }, []);

    const handleFileChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            if (e.target.files && e.target.files.length > 0) {
                const selectedFile = e.target.files[0];
                if (validateFile(selectedFile)) {
                    setFile(selectedFile);
                    processExcelFile(selectedFile);
                }
            }
        },
        []
    );

    const validateFile = (file: File): boolean => {
        const validExtensions = ["xlsx", "xls"];
        const fileExtension = file.name.split(".").pop()?.toLowerCase() || "";

        if (!validExtensions.includes(fileExtension)) {
            setError("请上传有效的Excel文件 (.xlsx 或 .xls)");
            return false;
        }

        setError(null);
        return true;
    };

    const processExcelFile = async (file: File) => {
        try {
            setCurrentStep(1);
            const data = await readExcelFile(file);
            setExtractedData(data);

            // Mock the next steps for UI demonstration
            // In a real scenario, you'd call API endpoints for each step
            simulateProcessSteps();
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "处理Excel文件时出错"
            );
            setCurrentStep(0);
        }
    };

    const readExcelFile = (file: File): Promise<ExtractedData> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = (e) => {
                try {
                    const data = e.target?.result;
                    const workbook = XLSX.read(data, { type: "binary" });
                    const sheetName = workbook.SheetNames[0];
                    const sheet = workbook.Sheets[sheetName];

                    // Convert sheet to JSON
                    const jsonData = XLSX.utils.sheet_to_json(sheet);

                    // Extract required fields
                    const extractedData = jsonData.map((row: any) => ({
                        Year: row.Year?.toString() || "",
                        Title: row.Title?.toString() || "",
                        Journal: row.Journal?.toString() || "",
                    }));

                    resolve(extractedData);
                } catch (error) {
                    reject(new Error("解析Excel文件失败"));
                }
            };

            reader.onerror = () => {
                reject(new Error("读取文件失败"));
            };

            reader.readAsBinaryString(file);
        });
    };

    const simulateProcessSteps = () => {
        // Simulate API calls and processing steps with delays
        let step = 2;
        const interval = setInterval(() => {
            setCurrentStep(step);
            step++;

            if (step > PROCESS_STEPS.length) {
                clearInterval(interval);
            }
        }, 1000); // 1 second delay between steps for demonstration
    };

    const triggerFileInput = () => {
        fileInputRef.current?.click();
    };

    const { title, subtitle } = config.ui.pages.upload;

    return (
        <div className="min-h-full flex flex-col items-center justify-start py-10 px-4 bg-white">
            <div className="w-full max-w-4xl">
                <PageHeader title={title} subtitle={subtitle} />

                {/* File Upload Area */}
                <div
                    className={`border-2 border-dashed rounded-lg p-8 mb-8 text-center cursor-pointer ${
                        isDragging
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-300"
                    }`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={triggerFileInput}
                >
                    <input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                        accept=".xlsx,.xls"
                        onChange={handleFileChange}
                    />
                    <div className="flex flex-col items-center justify-center">
                        <svg
                            className="w-12 h-12 text-gray-400 mb-3"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                            />
                        </svg>
                        <p className="mb-2 text-lg font-semibold">
                            点击上传或拖放文件
                        </p>
                        <p className="text-sm text-gray-500">
                            支持 .xlsx 和 .xls 格式
                        </p>
                    </div>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
                        <p>{error}</p>
                    </div>
                )}

                {/* File Details */}
                {file && (
                    <div className="bg-gray-50 p-4 rounded-lg mb-6">
                        <h2 className="font-semibold mb-2">已选择文件:</h2>
                        <p>
                            {file.name} ({Math.round(file.size / 1024)} KB)
                        </p>
                    </div>
                )}

                {/* Process Steps */}
                <div className="bg-white shadow rounded-lg p-6">
                    <h2 className="text-lg font-semibold mb-4">处理进度</h2>
                    <ul className="space-y-4">
                        {PROCESS_STEPS.map((step, index) => (
                            <li key={step.id} className="flex items-center">
                                <div
                                    className={`flex-shrink-0 h-8 w-8 flex items-center justify-center rounded-full ${
                                        currentStep > index
                                            ? "bg-green-500"
                                            : currentStep === index + 1
                                              ? "bg-blue-500"
                                              : "bg-gray-200"
                                    } text-white`}
                                >
                                    {currentStep > index ? (
                                        <svg
                                            className="w-5 h-5"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M5 13l4 4L19 7"
                                            ></path>
                                        </svg>
                                    ) : (
                                        <span>{step.id}</span>
                                    )}
                                </div>
                                <span
                                    className={`ml-3 ${
                                        currentStep > index
                                            ? "text-green-600 font-medium"
                                            : currentStep === index + 1
                                              ? "text-blue-600 font-medium"
                                              : "text-gray-500"
                                    }`}
                                >
                                    {step.name}
                                </span>
                                {currentStep === index + 1 && (
                                    <div className="ml-auto">
                                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500"></div>
                                    </div>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Extracted Data Preview */}
                {extractedData.length > 0 && currentStep > 1 && (
                    <div className="mt-8 bg-white shadow rounded-lg p-6">
                        <h2 className="text-lg font-semibold mb-4">
                            提取的数据预览 (前5条)
                        </h2>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Year
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Title
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Journal
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {extractedData
                                        .slice(0, 5)
                                        .map((item, index) => (
                                            <tr key={index}>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                    {item.Year}
                                                </td>
                                                <td className="px-6 py-4 whitespace-normal text-sm">
                                                    {item.Title}
                                                </td>
                                                <td className="px-6 py-4 whitespace-normal text-sm">
                                                    {item.Journal}
                                                </td>
                                            </tr>
                                        ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="mt-4 text-sm text-gray-500">
                            共 {extractedData.length} 条记录
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default UploadPage;
