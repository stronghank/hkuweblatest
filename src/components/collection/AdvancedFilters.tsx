import { ColumnConfig, ResearchData } from "@/types/collection";
import { hasActiveFilters } from "@/utils/utils";
import React, { useState, useEffect } from "react";
import RangeFilter from "../filter/RangeFilter";
import TextFilter from "../filter/TextFilter";
import MultiselectFilter from "../filter/MultiSelectFilter";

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

// Parse multiselect values from filter string (format: value1,value2,value3)
const parseMultiselectValues = (valueStr: string): string[] => {
    if (!valueStr) return [];
    return valueStr.split(",").filter(Boolean);
};

const AdvancedFilters: React.FC<AdvancedFiltersProps> = ({
    columns,
    filters,
    onFilterChange,
}) => {
    const [showAdvanced, setShowAdvanced] = useState<boolean>(
        hasActiveFilters(filters)
    );

    // State to track selected options for each multiselect field
    const [multiselectValues, setMultiselectValues] = useState<
        Record<string, string[]>
    >({});

    // Initialize multiselect values from filters
    useEffect(() => {
        const initialValues: Record<string, string[]> = {};

        columns.forEach((column) => {
            if (column.inputType === "multiselect" && filters[column.field]) {
                initialValues[column.field] = parseMultiselectValues(
                    filters[column.field] || ""
                );
            }
        });

        setMultiselectValues(initialValues);
    }, []); // Run once on mount

    // Handle range filter changes
    const handleRangeChange = (field: string, min: string, max: string) => {
        const rangeValue = min || max ? `${min}-${max}` : "";
        onFilterChange(field, rangeValue);
    };

    // Handle multiselect changes
    const handleMultiselectChange = (
        field: string,
        value: string,
        isChecked: boolean
    ) => {
        setMultiselectValues((prev) => {
            const currentValues = prev[field] || [];

            let newValues: string[];
            if (isChecked) {
                // Add value if checked
                newValues = [...currentValues, value];
            } else {
                // Remove value if unchecked
                newValues = currentValues.filter((v) => v !== value);
            }

            // Update the filter with comma-separated values
            const filterValue = newValues.join(",");
            onFilterChange(field, filterValue);

            // Return updated state
            return {
                ...prev,
                [field]: newValues,
            };
        });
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
                                const selectedValues =
                                    multiselectValues[fieldName] || [];

                                return (
                                    <MultiselectFilter
                                        key={fieldName}
                                        fieldName={fieldName}
                                        column={column}
                                        selectedValues={selectedValues}
                                        handleMultiselectChange={
                                            handleMultiselectChange
                                        }
                                        clearSelection={() => {
                                            setMultiselectValues((prev) => ({
                                                ...prev,
                                                [fieldName]: [],
                                            }));
                                            onFilterChange(fieldName, "");
                                        }}
                                    />
                                );
                            }

                            // For regular text fields
                            return (
                                <TextFilter
                                    key={fieldName}
                                    column={column}
                                    fieldName={fieldName}
                                    filters={filters}
                                    onFilterChange={onFilterChange}
                                />
                            );
                        })}
                    </div>
                </form>
            )}
        </div>
    );
};

export default AdvancedFilters;
