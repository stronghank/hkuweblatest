import { FilterValues } from "@/types/collection";
import React from "react";

interface ActiveFiltersProps {
  filters: FilterValues;
  removeFilter: (key: keyof FilterValues) => void;
  clearAllFilters: () => void;
}

const ActiveFilters: React.FC<ActiveFiltersProps> = ({
  filters,
  removeFilter,
  clearAllFilters,
}) => {
  const hasActiveFilters = Object.values(filters).some((value) => value !== "");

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
            <span className="mr-1 font-medium capitalize">{key}:</span>
            <span>{value}</span>
            <button
              onClick={() => removeFilter(key as keyof FilterValues)}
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
