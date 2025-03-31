import { ColumnConfig, ResearchData } from "@/types/collection";
import { hasActiveFilters } from "@/utils/utils";
import React, { useState } from "react";
import RangeFilter from "../filter/RangeFilter";

interface AdvancedFiltersProps {
    columns: ColumnConfig[];
    filters: Record<string, string>;
    onFilterChange: (name: string, value: string) => void;
}

// Parse range values from filter string (format: min-max)
const parseRangeValues = (rangeStr: string): [string, string] => {
    if (!rangeStr) return ["", ""];
    const [min, max] = rangeStr.split("-");
    return [min || "", max || ""];
};

const AdvancedFilters: React.FC<AdvancedFiltersProps> = ({
    columns,
    filters,
    onFilterChange,
}) => {
    const [showAdvanced, setShowAdvanced] = useState<boolean>(
        hasActiveFilters(filters)
    );

    // Handle range filter changes
    const handleRangeChange = (field: string, min: string, max: string) => {
        const rangeValue = min || max ? `${min}-${max}` : "";
        onFilterChange(field, rangeValue);
    };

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

                            // For range fields (yearRange, numberRange)
                            if (column.inputType === "range") {
                                const [minValue, maxValue] = parseRangeValues(
                                    filters[fieldName] || ""
                                );

                                return (
                                    <RangeFilter
                                        key={fieldName}
                                        fieldName={fieldName}
                                        column={column}
                                        minValue={minValue}
                                        maxValue={maxValue}
                                        handleRangeChange={handleRangeChange}
                                    />
                                );
                            }

                            if (column.inputType === "multiselect") {
                                // For select fields
                                return (
                                    <div key={fieldName} className="mb-2">
                                        <label
                                            htmlFor={`filter-${fieldName}`}
                                            className="block text-sm font-medium text-gray-700 mb-1"
                                        >
                                            {column.label}
                                        </label>
                                        <select
                                            id={`filter-${fieldName}`}
                                            name={fieldName}
                                            value={filters[fieldName] || ""}
                                            onChange={(e) =>
                                                onFilterChange(
                                                    fieldName,
                                                    e.target.value
                                                )
                                            }
                                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                                        >
                                            <option value="">All</option>
                                            {column.options?.map((option) => (
                                                <option
                                                    key={option}
                                                    value={option}
                                                >
                                                    {option}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                );
                            }

                            // For regular text fields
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
