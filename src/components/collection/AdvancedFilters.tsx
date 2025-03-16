import { ColumnConfig, ResearchData } from "@/types/collection";
import { hasActiveFilters } from "@/utils/utils";
import React, { useState } from "react";

interface AdvancedFiltersProps {
    columns: ColumnConfig[];
    filters: Record<string, string>;
    onFilterChange: (name: string, value: string) => void;
}

const AdvancedFilters: React.FC<AdvancedFiltersProps> = ({
    columns,
    filters,
    onFilterChange,
}) => {
    const [showAdvanced, setShowAdvanced] = useState<boolean>(
        hasActiveFilters(filters)
    );

    return (
        <div className="mt-4">
            {/* Display button */}
            <button
                type="button"
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="text-teal-600 hover:text-teal-800 flex items-center text-sm justify-self-end"
            >
                {showAdvanced ? (
                    <>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4 mr-1"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 15l7-7 7 7"
                            />
                        </svg>
                        Hide Advanced Filters
                    </>
                ) : (
                    <>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4 mr-1"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 9l-7 7-7-7"
                            />
                        </svg>
                        Show Advanced Filters
                    </>
                )}
            </button>

            {/* Advanced Filters */}
            {showAdvanced && (
                <form className="mt-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {columns.map((column) => {
                            const fieldName = column.field;

                            return (
                                <div key={column.field} className="mb-2">
                                    <label
                                        htmlFor={`filter-${fieldName}`}
                                        className="block text-sm font-medium text-gray-700 mb-1"
                                    >
                                        {column.label}
                                    </label>
                                    <input
                                        id={`filter-${fieldName}`}
                                        name={fieldName}
                                        type="text"
                                        value={filters[column.field] || ""}
                                        onChange={(e) => {
                                            onFilterChange(
                                                column.field,
                                                e.target.value
                                            );
                                        }}
                                        placeholder={`Filter by ${column.label.toLowerCase()}`}
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                                    />
                                </div>
                            );
                        })}
                    </div>
                </form>
            )}
        </div>
    );
};

export default AdvancedFilters;
