import PageHeader from "@/components/shared/PageHeader";
import config from "@/config";
import React, { useState, useCallback, useRef } from "react";
import * as XLSX from "xlsx";
import { Flip, toast, ToastContainer } from "react-toastify";
import { eSearch, eSearchResponse } from "@/utils/eSearch";
import { eSummary, eSummaryResponse } from "@/utils/eSummary";
import { eFetch } from "@/utils/eFetch";
import UploadArea from "@/components/upload/UploadArea";
import { ProcessStats } from "@/types/upload";
import Button from "@/components/shared/Button";
import { delay } from "@/utils/utils";

interface UploadPageProps {}

type ExtractedData = {
    Year: string;
    Title: string;
    Journal: string;
    rowIndex?: number; // Original row index for error tracking
}[];

// Define error tracking structure
type ProcessError = {
    step: number;
    data: ExtractedData[0];
    error: string;
    timestamp: string;
};

const UploadPage: React.FC<UploadPageProps> = ({}) => {
    const [file, setFile] = useState<File | null>(null);
    const [currentStep, setCurrentStep] = useState(0);
    const [stats, setStats] = useState<ProcessStats>({
        total: 0,
        processed: 0,
        successful: 0,
        failed: 0,
    });

    const process = async () => {
        if (!file) {
            toast.error("请先上传文件");
            return;
        }

        // === Step 1: Read Excel File ===
        const extractedData = await readExcelFile(file);
        console.log("step1", extractedData);

        // === Step 2: Process Data ===
        const eSearchResults = await eSearchInBatches(extractedData);
        console.log("step2", eSearchResults);

        // === Step 3: Process eSearch Results ===
        setCurrentStep(3);
        const filteredResults = eSearchResults.filter(
            (result) => result.idlist.length === 1
        );
        console.log("step3", filteredResults);

        // === Step 4: Process eSummary Results ===
        const eSummaryResults = await eSummaryInBatches(filteredResults);
        console.log("step4", eSummaryResults);

        // === Step 5: Fetch Abstracts ===
        setCurrentStep(5);
        const dataHasAbstracts = Object.values(eSummaryResults).filter(
            (result) => result.hasAbstract
        );
        const abstracts = await fetchAbstracts(dataHasAbstracts);
        console.log("step5", abstracts);

        // === Step 6: Combining and Save Data ===
        setCurrentStep(6);
        const combinedData = Object.values(eSummaryResults).map((result) => ({
            ...result,
            abstract: abstracts[result.uid],
        }));
        console.log("step6", combinedData);
    };

    const readExcelFile = (file: File): Promise<ExtractedData> => {
        setCurrentStep(1);

        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = (e) => {
                try {
                    const data = e.target?.result;
                    const workbook = XLSX.read(data, { type: "binary" });
                    const sheetName = workbook.SheetNames[0] as string;
                    const sheet = workbook.Sheets[sheetName];

                    if (!sheet) {
                        reject(new Error("无法解析Excel文件"));
                        return;
                    }

                    // Convert sheet to JSON
                    const jsonData = XLSX.utils.sheet_to_json(sheet);

                    // Extract required fields with row index
                    const extractedData = jsonData.map(
                        (row: any, index: number) => ({
                            Year: row.Year?.toString() || "",
                            Title: row.Title?.toString() || "",
                            Journal: row.Journal?.toString() || "",
                            rowIndex: index + 2, // Adding 2 because Excel rows start at 1 and there's a header row
                        })
                    );

                    setStats((prev) => ({
                        ...prev,
                        total: extractedData.length,
                    }));

                    resolve(extractedData);
                } catch (error) {
                    reject(new Error("解析Excel文件失败"));
                }
            };

            reader.onerror = () => {
                reject(new Error("读取文件失败"));
            };

            reader.readAsArrayBuffer(file);
        });
    };

    const eSearchInBatches = async (data: ExtractedData) => {
        setCurrentStep(2);

        const batchSize = 3;
        const tasks = data.map((item) =>
            eSearch(
                {
                    year: item.Year,
                    title: item.Title,
                    journal: item.Journal,
                },
                3,
                2000
            )
        );

        const results: eSearchResponse[] = [];

        for (let i = 0; i < tasks.length; i += batchSize) {
            const batch = tasks.slice(i, i + batchSize);
            const batchResults = await Promise.allSettled(batch);

            batchResults.forEach((result, index) => {
                if (result.status === "fulfilled") {
                    results.push(result.value);
                } else {
                    console.log(`Error in row ${index + 1}: ${result.reason}`);
                }
            });
        }

        await delay(1000);

        setStats((prev) => ({
            ...prev,
            processed: results.length,
        }));
        return results;
    };

    const eSummaryInBatches = async (
        data: eSearchResponse[]
    ): Promise<{ [key: string]: eSummaryResponse } | {}> => {
        setCurrentStep(4);

        const idlist = [];
        for (const item of data) {
            idlist.push(item.idlist[0]);
        }

        const results = await eSummary({
            ids: idlist as string[],
        });

        setStats((prev) => ({
            ...prev,
            processed: Object.keys(results).length,
        }));

        return results;
    };

    const fetchAbstracts = async (data: eSummaryResponse[]) => {
        const abstracts = await eFetch({ ids: data.map((item) => item.uid) });
        return abstracts;
    };

    const { title, subtitle } = config.ui.pages.upload;

    return (
        <div className="min-h-full flex flex-col items-center justify-start py-10 px-4 bg-white">
            <div className="w-full max-w-4xl flex flex-col">
                <PageHeader
                    title={title}
                    subtitle={subtitle}
                    className="flex justify-center flex-col items-center"
                />

                {/* File Upload Area */}
                <UploadArea file={file} setFile={setFile} />

                <Button onClick={process} className="mx-auto mb-8">
                    Start Processing
                </Button>

                {/* Processing Statistics */}
                {currentStep > 0 && (
                    <div className="bg-white shadow rounded-lg p-6 mb-6">
                        <h2 className="text-lg font-semibold mb-4">处理统计</h2>
                        <div className="grid grid-cols-4 gap-4">
                            <div className="bg-gray-50 rounded-lg p-3 text-center">
                                <p className="text-sm text-gray-500">
                                    总记录数
                                </p>
                                <p className="text-2xl font-bold">
                                    {stats.total}
                                </p>
                            </div>
                            <div className="bg-gray-50 rounded-lg p-3 text-center">
                                <p className="text-sm text-gray-500">已处理</p>
                                <p className="text-2xl font-bold">
                                    {stats.processed}
                                </p>
                            </div>
                            <div className="bg-green-50 rounded-lg p-3 text-center">
                                <p className="text-sm text-green-600">成功</p>
                                <p className="text-2xl font-bold text-green-600">
                                    {stats.successful}
                                </p>
                            </div>
                            <div className="bg-red-50 rounded-lg p-3 text-center">
                                <p className="text-sm text-red-600">失败</p>
                                <p className="text-2xl font-bold text-red-600">
                                    {stats.failed}
                                </p>
                            </div>
                        </div>

                        {/* Progress bar */}
                        {stats.total > 0 && (
                            <div className="mt-4">
                                <div className="w-full bg-gray-200 rounded-full h-2.5">
                                    <div
                                        className="bg-blue-600 h-2.5 rounded-full"
                                        style={{
                                            width: `${Math.round((stats.processed / stats.total) * 100)}%`,
                                        }}
                                    ></div>
                                </div>
                                <p className="text-right text-sm text-gray-500 mt-1">
                                    {Math.round(
                                        (stats.processed / stats.total) * 100
                                    )}
                                    % 完成
                                </p>
                            </div>
                        )}
                    </div>
                )}

                {/* Extracted Data Preview */}
                {/* {extractedData.length > 0 && currentStep > 1 && (
                    <div className="mt-8 bg-white shadow rounded-lg p-6">
                        <h2 className="text-lg font-semibold mb-4">
                            提取的数据预览 (前5条)
                        </h2>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            行号
                                        </th>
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
                                                    {item.rowIndex || index + 1}
                                                </td>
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
                )} */}

                {/* Final Results */}
                {/* {currentStep === 9 && processedData.length > 0 && (
                    <div className="mt-8 bg-white shadow rounded-lg p-6">
                        <h2 className="text-lg font-semibold mb-4">处理完成</h2>
                        <div className="bg-green-50 p-4 rounded-lg">
                            <div className="flex items-center">
                                <svg
                                    className="w-6 h-6 text-green-500 mr-2"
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
                                <span className="text-green-700 font-medium">
                                    成功处理并保存了 {processedData.length}{" "}
                                    条记录
                                </span>
                            </div>
                        </div>
                        {errors.length > 0 && (
                            <div className="bg-yellow-50 p-4 rounded-lg mt-4">
                                <div className="flex items-center">
                                    <svg
                                        className="w-6 h-6 text-yellow-500 mr-2"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                                        ></path>
                                    </svg>
                                    <span className="text-yellow-700 font-medium">
                                        处理过程中共有 {errors.length}{" "}
                                        条记录出现错误
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>
                )} */}
            </div>
            <ToastContainer
                autoClose={1000}
                closeOnClick={true}
                hideProgressBar={true}
                transition={Flip}
            />
        </div>
    );
};

export default UploadPage;
