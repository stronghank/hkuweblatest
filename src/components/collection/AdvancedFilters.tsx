import React from "react";
import { FilterValues } from "@/types/collection";

interface AdvancedFiltersProps {
    filters: FilterValues;
    setFilters: React.Dispatch<React.SetStateAction<FilterValues>>;
    showAdvanced: boolean;
    setShowAdvanced: React.Dispatch<React.SetStateAction<boolean>>;
}

const AdvancedFilters: React.FC<AdvancedFiltersProps> = ({
    filters,
    setFilters,
    showAdvanced,
    setShowAdvanced,
}) => {
    return (
        <>
            {/* Advanced Filter Toggle */}
            <div className="flex items-center justify-end">
                <button
                    onClick={() => setShowAdvanced(!showAdvanced)}
                    className="flex items-center text-teal-600 hover:text-teal-800 transition-colors"
                >
                    <span className="mr-2">
                        {showAdvanced ? "Hide" : "Show"} Advanced Filters
                    </span>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className={`h-5 w-5 transform transition-transform ${showAdvanced ? "rotate-180" : ""}`}
                        viewBox="0 0 20 20"
                        fill="currentColor"
                    >
                        <path
                            fillRule="evenodd"
                            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 011.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                            clipRule="evenodd"
                        />
                    </svg>
                </button>
            </div>

            {/* Advanced Filters */}
            {showAdvanced && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-700 mb-3">
                        Advanced Filters
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="flex flex-col">
                            <label className="mb-1 text-sm text-gray-600">
                                Title
                            </label>
                            <input
                                type="text"
                                placeholder="Filter by title"
                                value={filters.title}
                                onChange={(e) =>
                                    setFilters({
                                        ...filters,
                                        title: e.target.value,
                                    })
                                }
                                className="rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-1 focus:ring-teal-500"
                            />
                        </div>
                        <div className="flex flex-col">
                            <label className="mb-1 text-sm text-gray-600">
                                Journal
                            </label>
                            <input
                                type="text"
                                placeholder="Filter by journal"
                                value={filters.journal}
                                onChange={(e) =>
                                    setFilters({
                                        ...filters,
                                        journal: e.target.value,
                                    })
                                }
                                className="rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-1 focus:ring-teal-500"
                            />
                        </div>
                        <div className="flex flex-col">
                            <label className="mb-1 text-sm text-gray-600">
                                Year
                            </label>
                            <input
                                type="text"
                                placeholder="Filter by year"
                                value={filters.year}
                                onChange={(e) =>
                                    setFilters({
                                        ...filters,
                                        year: e.target.value,
                                    })
                                }
                                className="rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-1 focus:ring-teal-500"
                            />
                        </div>
                        <div className="flex flex-col">
                            <label className="mb-1 text-sm text-gray-600">
                                Data Source
                            </label>
                            <input
                                type="text"
                                placeholder="Filter by data source"
                                value={filters.dataSource}
                                onChange={(e) =>
                                    setFilters({
                                        ...filters,
                                        dataSource: e.target.value,
                                    })
                                }
                                className="rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-1 focus:ring-teal-500"
                            />
                        </div>
                        <div className="flex flex-col">
                            <label className="mb-1 text-sm text-gray-600">
                                Principal Investigator
                            </label>
                            <input
                                type="text"
                                placeholder="Filter by PI name"
                                value={filters.principalInvestigator}
                                onChange={(e) =>
                                    setFilters({
                                        ...filters,
                                        principalInvestigator: e.target.value,
                                    })
                                }
                                className="rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-1 focus:ring-teal-500"
                            />
                        </div>
                        <div className="flex flex-col">
                            <label className="mb-1 text-sm text-gray-600">
                                PI Department
                            </label>
                            <input
                                type="text"
                                placeholder="Filter by department"
                                value={filters.pidDepartment}
                                onChange={(e) =>
                                    setFilters({
                                        ...filters,
                                        pidDepartment: e.target.value,
                                    })
                                }
                                className="rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-1 focus:ring-teal-500"
                            />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default AdvancedFilters;
