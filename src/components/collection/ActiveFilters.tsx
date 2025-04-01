import React from "react";

interface ActiveFiltersProps {
    filters: Record<string, string>;
    onFilterChange: (key: string, value: string) => void;
    setSearchTerm: (term: string) => void;
    setCurrentPage: (page: number) => void;
}

const ActiveFilters: React.FC<ActiveFiltersProps> = ({
    filters,
    onFilterChange,
    setSearchTerm,
    setCurrentPage,
}) => {
    const hasActiveFilters = Object.values(filters).some(
        (value) => value !== ""
    );

    const removeFilter = (key: string): void => {
        onFilterChange(key, "");
    };

    const clearAllFilters = (): void => {
        Object.keys(filters).forEach((key) => {
            onFilterChange(key, "");
        });

        setSearchTerm("");
        setCurrentPage(1);
    };

    const formatFilterValue = (value: string): string => {
        // 如果是范围类型 (例如: "10-20")
        if (value.includes("-")) {
            const [min, max] = value.split("-");
            if (min && max) return `${min} - ${max}`;
            if (min) return `≥ ${min}`;
            if (max) return `≤ ${max}`;
        }

        const maxLength = 25;

        // 如果是多选类型 (例如: "option1,option2,option3")
        if (value.includes(",")) {
            const options = value.split(",");
            if (options.length > 1) {
                let option1 = options[0] as string;
                if (option1.length > maxLength) {
                    option1 = `${option1.substring(0, maxLength)}...`;
                }
                return `${option1}+${options.length - 1}`;
            }
            return value.replace(/,/g, ", ");
        }

        if (value.length > maxLength) {
            return `${value.substring(0, maxLength)}...`;
        }

        return value;
    };

    const formatFilterKey = (key: string): string => {
        if (key === "FeasibilityCategory") return "Feasibility";
        else return key;
    };

    if (!hasActiveFilters) return null;

    return (
        <div className="my-4 flex flex-wrap gap-4 px-4">
            {Object.entries(filters).map(([key, value]) => {
                if (!value) return null;
                const displayKey = formatFilterKey(key);
                const displayValue = formatFilterValue(value);
                return (
                    <div
                        key={key}
                        className="flex items-center bg-teal-50 border border-teal-200 rounded-full px-3 py-1 text-sm text-teal-800"
                    >
                        <span className="mr-1 font-medium capitalize">
                            {displayKey}:
                        </span>
                        <span>{displayValue}</span>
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
