import { ColumnConfig } from "@/types/collection";
import React, { useState } from "react";

interface ColumnSelectorProps {
    columns: ColumnConfig[];
    onColumnChange: (updatedColumns: ColumnConfig[]) => void;
}

const ColumnSelector: React.FC<ColumnSelectorProps> = ({
    columns,
    onColumnChange,
}) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleToggleColumn = (fieldName: string) => {
        const updatedColumns = columns.map((column) => {
            if (column.field === fieldName) {
                return { ...column, visible: !column.visible };
            }
            return column;
        });

        onColumnChange(updatedColumns);
    };

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"
                    />
                </svg>
                Columns
            </button>

            {isOpen && (
                <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
                    <div className="py-1 px-2">
                        <div className="text-sm text-gray-700 font-medium border-b border-gray-200 pb-1 mb-2">
                            Display Columns
                        </div>

                        {columns.map((column) => (
                            <div
                                key={column.field}
                                className="flex items-center py-1"
                            >
                                <input
                                    id={`column-${column.field}`}
                                    type="checkbox"
                                    checked={column.visible !== false}
                                    onChange={() =>
                                        handleToggleColumn(column.field)
                                    }
                                    className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
                                />
                                <label
                                    htmlFor={`column-${column.field}`}
                                    className="ml-2 block text-sm text-gray-700"
                                >
                                    {column.label}
                                </label>
                            </div>
                        ))}

                        <div className="border-t border-gray-200 mt-2 pt-2 flex justify-end">
                            <button
                                onClick={() => setIsOpen(false)}
                                className="px-3 py-1 text-sm text-gray-700 hover:bg-gray-100 rounded"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ColumnSelector;
