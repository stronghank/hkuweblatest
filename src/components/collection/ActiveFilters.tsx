import { ColumnConfig } from "@/types/collection";
import React from "react";

interface ActiveFiltersProps {
    filters: Record<string, string>;
    setFilters: (filters: Record<string, string>) => void;
    setSearchTerm: (term: string) => void;
    updateUrlWithState: (state: Record<string, any>) => void;
}

const ActiveFilters: React.FC<ActiveFiltersProps> = ({
    filters,
    setFilters,
    setSearchTerm,
    updateUrlWithState,
}) => {
    const hasActiveFilters = Object.values(filters).some(
        (value) => value !== ""
    );

    const removeFilter = (key: string): void => {
        const newFilters = { ...filters, [key]: "" };
        setFilters(newFilters);
        updateUrlWithState({ filters: newFilters });
    };

    const clearAllFilters = (): void => {
        const emptyFilters = Object.keys(filters).reduce(
            (acc, key) => {
                acc[key] = "";
                return acc;
            },
            {} as Record<string, string>
        );

        setSearchTerm("");
        setFilters(emptyFilters);
        updateUrlWithState({ searchTerm: "", filters: emptyFilters, page: 1 });
    };

    if (!hasActiveFilters) return null;

    return (
        <div className="my-4 flex flex-wrap gap-4 px-4">
            {Object.entries(filters).map(([key, value]) => {
                if (!value) return null;
                return (
                    <div
                        key={key}
                        className="flex items-center bg-teal-50 border border-teal-200 rounded-full px-3 py-1 text-sm text-teal-800"
                    >
                        <span className="mr-1 font-medium capitalize">
                            {key}:
                        </span>
                        <span>{value}</span>
                        <button
                            onClick={() => removeFilter(key)}
                            className="ml-2 text-teal-600 hover:text-teal-800"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        </button>
                    </div>
                );
            })}
            <button
                onClick={clearAllFilters}
                className="text-teal-600 hover:text-teal-800"
            >
                Clear all filters
            </button>
        </div>
    );
};

export default ActiveFilters;
