import { ColumnConfig, ResearchData } from "@/types/collection";
import { useMemo } from "react";
import Fuse from "fuse.js";

// Check if a field uses range-based filtering based on inputType
const isRangeBasedFilter = (
    columns: ColumnConfig[],
    field: string
): boolean => {
    const column = columns.find((col) => col.field === field);
    return (
        column?.inputType === "yearRange" || column?.inputType === "numberRange"
    );
};

export function useFilteredData(
    data: ResearchData[],
    searchTerm: string,
    filters: Record<string, string>,
    columns: ColumnConfig[],
    threshold: number = 0.4,
    distance: number = 100
) {
    return useMemo(() => {
        // get filter filtered results
        const filterResults = data.filter((item) => {
            // apply filters
            return Object.entries(filters).every(([key, filterValue]) => {
                if (!filterValue) return true;

                const itemValue = item[key as keyof ResearchData];

                // Handle null or undefined values
                if (itemValue === null || itemValue === undefined) {
                    return false;
                }

                // Process range fields based on inputType
                if (isRangeBasedFilter(columns, key)) {
                    // Handle range filter: format "min-max"
                    const [minStr, maxStr] = filterValue.split("-");

                    // Parse values to numbers, treating empty strings as unbounded
                    const itemNumValue = Number(itemValue);

                    // Skip non-numeric values
                    if (isNaN(itemNumValue)) return false;

                    // Apply min filter if provided
                    if (minStr && minStr.trim() !== "") {
                        const min = Number(minStr);
                        if (itemNumValue < min) return false;
                    }

                    // Apply max filter if provided
                    if (maxStr && maxStr.trim() !== "") {
                        const max = Number(maxStr);
                        if (itemNumValue > max) return false;
                    }

                    return true;
                }

                // Default case: text matching
                return String(itemValue)
                    .toLowerCase()
                    .includes(filterValue.toLowerCase());
            });
        });

        if (!searchTerm) return { filteredData: filterResults, scores: {} };

        const fuseOptions = {
            includeScore: true,
            keys: Object.keys(filters),
            threshold: threshold,
            distance: distance,
            useExtendedSearch: true,
            ignoreLocation: true,
        };

        const fuse = new Fuse(filterResults, fuseOptions);

        const searchResults = fuse.search(searchTerm);

        return {
            filteredData: searchResults.map((result) => result.item),
            scores: searchResults.reduce(
                (acc, result) => {
                    acc[result.item.Id] = result.score as number;
                    return acc;
                },
                {} as Record<string, number>
            ),
        };
    }, [data, searchTerm, filters, columns, threshold, distance]);
}
