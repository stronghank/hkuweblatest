import { FilterValues } from "@/types/collection";
import React from "react";
import ActiveFilters from "./ActiveFilters";

interface NoResultsMessageProps {
  filters: FilterValues;
  removeFilter: (key: keyof FilterValues) => void;
  clearAllFilters: () => void;
}

const NoResultsMessage: React.FC<NoResultsMessageProps> = ({
  filters,
  removeFilter,
  clearAllFilters,
}) => {
  return (
    <div className="text-center py-12 bg-gray-50 rounded-lg">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="mx-auto h-12 w-12 text-gray-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <p className="mt-4 text-lg text-gray-500">
        No results match your search criteria.
      </p>

      <ActiveFilters
        filters={filters}
        removeFilter={removeFilter}
        clearAllFilters={clearAllFilters}
      />
    </div>
  );
};

export default NoResultsMessage;
