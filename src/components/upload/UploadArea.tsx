import { ProcessStats } from "@/types/upload";
import { useCallback, useRef, useState } from "react";

interface UploadAreaProps {
    file: File | null;
    setFile: React.Dispatch<React.SetStateAction<File | null>>;
}

const UploadArea: React.FC<UploadAreaProps> = ({ file, setFile }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback(() => {
        setIsDragging(false);
    }, []);

    const triggerFileInput = () => {
        fileInputRef.current?.click();
    };

    const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);

        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            const droppedFile = e.dataTransfer.files[0];
            if (!droppedFile) return;

            if (validateFile(droppedFile)) {
                setFile(droppedFile);
                // processExcelFile(droppedFile);
            }
        }
    }, []);

    const handleFileChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            if (e.target.files && e.target.files.length > 0) {
                const selectedFile = e.target.files[0];
                if (!selectedFile) return;

                if (validateFile(selectedFile)) {
                    setFile(selectedFile);
                    // processExcelFile(selectedFile);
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

    return (
        <>
            <div
                className={`border-2 border-dashed rounded-lg p-8 mb-8 text-center cursor-pointer ${
                    isDragging
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-300"
                } ${isProcessing ? "opacity-50 pointer-events-none" : ""}`}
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
                    disabled={isProcessing}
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

            {/* File Details */}
            {file && (
                <div className="bg-gray-50 p-4 rounded-lg mb-6">
                    <h2 className="font-semibold mb-2">已选择文件:</h2>
                    <p>
                        {file.name} ({Math.round(file.size / 1024)} KB)
                    </p>
                </div>
            )}

            {/* Error Message */}
            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
                    <p>{error}</p>
                </div>
            )}
        </>
    );
};

export default UploadArea;
