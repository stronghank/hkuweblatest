import { ColumnConfig, ResearchData } from "@/types/collection";
import { useMemo } from "react";
import Fuse from "fuse.js";

// Check if a field uses range-based filtering based on inputType
const isRangeBasedFilter = (columns: ColumnConfig[], field: string): boolean =>
    columns.some((col) => col.field === field && col.inputType === "range");

export function useFilteredData(
    data: ResearchData[],
    searchTerm: string,
    filters: Record<string, string>,
    columns: ColumnConfig[],
    threshold: number = 0.4,
    distance: number = 100
) {
    return useMemo(() => {
        // Create fuzzy searchers for specific fields
        const fuzzySearchers: Record<string, Fuse<any>> = {};

        // Initialize fuzzy searcher for Principal Investigator
        if (filters.PrincipalInvestigator) {
            // Extract unique values for Principal Investigators
            const uniqueInvestigators = Array.from(
                new Set(
                    data
                        .map((item) => item.PrincipalInvestigator)
                        .filter(Boolean)
                        .map(String)
                )
            );

            // Create a Fuse instance for Principal Investigators
            fuzzySearchers.PrincipalInvestigator = new Fuse(
                uniqueInvestigators.map((name) => ({ name })),
                {
                    keys: ["name"],
                    threshold: 0.3, // Lower threshold for name matching
                    includeScore: true,
                    ignoreLocation: true,
                }
            );
        }

        // Get filter filtered results
        const filterResults = data.filter((item) => {
            // Apply filters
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

                // Use fuzzy search for Principal Investigator
                if (key === "PrincipalInvestigator") {
                    // No need to create a new Fuse instance for each item
                    // Instead, directly check if the investigator's name is a fuzzy match
                    const searchResults =
                        fuzzySearchers.PrincipalInvestigator!.search(
                            filterValue
                        );

                    // Check if the current item's Principal Investigator is in the fuzzy search results
                    return searchResults.some(
                        (result) =>
                            String(itemValue).toLowerCase() ===
                            result.item.name.toLowerCase()
                    );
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
