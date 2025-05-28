import { ColumnConfig, ResearchData } from "@/types/collection";
import { useMemo, useRef } from "react";
import Fuse from "fuse.js";

// Check if a field uses range-based filtering based on inputType
const isRangeBasedFilter = (columns: ColumnConfig[], field: string): boolean =>
    columns.some((col) => col.field === field && col.inputType === "range");

const isMultiselectFilter = (columns: ColumnConfig[], field: string): boolean =>
    columns.some(
        (col) => col.field === field && col.inputType === "multiselect"
    );

const FUZZY_SEARCH_FIELDS = ["PrincipalInvestigator"];

export function useFilteredData(
    data: ResearchData[],
    searchTerm: string,
    filters: Record<string, string>,
    columns: ColumnConfig[],
    threshold: number = 0.4,
    distance: number = 100
) {
    // Use a ref to cache Fuse instances
    const fuseInstancesRef = useRef<Record<string, Fuse<any>>>({});

    return useMemo(() => {
        // 1. Check if data is empty
        if (!data || data.length === 0) return { filteredData: [], scores: {} };

        // 2. Check if any filters are active
        const hasActiveFilters = Object.values(filters).some(
            (value) => value !== ""
        );

        // if no filters or search term, return all data
        if (!hasActiveFilters && !searchTerm) {
            return { filteredData: data, scores: {} };
        }

        // 3. Prepare fuzzy searchers
        const fuzzySearchers: Record<string, Fuse<any>> = {};

        // Only create fuzzy searchers for fields that have filter values
        for (const field of FUZZY_SEARCH_FIELDS) {
            const filterValue = filters[field];
            if (filterValue) {
                // Check if we already have a cached instance
                if (!fuseInstancesRef.current[field]) {
                    // Extract unique values for the field
                    const uniqueValues = Array.from(
                        new Set(
                            data
                                .map(
                                    (item) => item[field as keyof ResearchData]
                                )
                                .filter(Boolean)
                                .map(String)
                        )
                    );

                    // Create and cache the Fuse instance
                    fuseInstancesRef.current[field] = new Fuse(
                        uniqueValues.map((value) => ({ value })),
                        {
                            keys: ["value"],
                            threshold: 0.3,
                            includeScore: true,
                            ignoreLocation: true,
                        }
                    );
                }

                fuzzySearchers[field] = fuseInstancesRef.current[field];
            }
        }

        // 4. Apply filters to data
        const filterResults = hasActiveFilters
            ? applyFilters(data, filters, columns, fuzzySearchers)
            : data;

        // 5. If no search term, return filtered data
        if (!searchTerm) return { filteredData: filterResults, scores: {} };

        // 6. Apply Search on filtered data
        const fuseOptions = {
            includeScore: true,
            // keys: Object.keys(filters),
            keys: ["Title", "PrincipalInvestigator"],
            threshold: threshold,
            distance: distance,
            useExtendedSearch: true,
            ignoreLocation: true,
            shouldSort: true,
        };

        const fuse = new Fuse(filterResults, fuseOptions);

        // process search term to handle AND OR conditions
        // const processSearchTerm = (term: string): string => {
        //     if (!term || term.trim() === "") return "";

        //     // 使用正则表达式分割，保留分隔符
        //     const parts = term.trim().split(/\s+(AND|OR|NOT)\s+/i);
        //     const result: string[] = [];

        //     console.log(parts);

        //     for (let i = 0; i < parts.length; i++) {
        //         const part = parts[i];

        //         if (part.toUpperCase() === "AND") {
        //             result.push(" ");
        //         } else if (part.toUpperCase() === "OR") {
        //             result.push("|");
        //         } else if (part.toUpperCase() === "NOT") {
        //             // NOT 操作符需要处理下一个部分
        //             i++; // 跳到下一个部分
        //             if (i < parts.length) {
        //                 const nextPart = parts[i].trim();
        //                 result.push(`!"${nextPart}"`);
        //             }
        //         } else if (part !== "") {
        //             result.push(`"${part}"`);
        //         }
        //     }

        //     return result.join("");
        // };

        // const processedSearchTerm = processSearchTerm(searchTerm);

        // console.log("Processed Search Term:", processedSearchTerm);

        const searchResults = fuse.search(searchTerm);

        console.log(searchResults);

        // 7. Format Results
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

function applyFilters(
    data: ResearchData[],
    filters: Record<string, string>,
    columns: ColumnConfig[],
    fuzzySearchers: Record<string, Fuse<any>>
): ResearchData[] {
    // Quick check if we should apply any filtering
    const activeFilters = Object.entries(filters).filter(
        ([_, value]) => value !== ""
    );
    if (activeFilters.length === 0) return data;

    return data.filter((item) => {
        return activeFilters.every(([key, filterValue]) => {
            const itemValue = item[key as keyof ResearchData];

            // Handle null or undefined values
            if (itemValue === null || itemValue === undefined) {
                return false;
            }

            // Process range fields
            if (isRangeBasedFilter(columns, key)) {
                const [minStr, maxStr] = filterValue.split("-");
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

            if (isMultiselectFilter(columns, key)) {
                const selectedValues = filterValue.split(",").filter(Boolean);

                if (selectedValues.length === 0) return true;

                const itemValueStr = String(itemValue);

                return selectedValues.some(
                    (selected) =>
                        itemValueStr.toLowerCase() === selected.toLowerCase()
                );
            }

            // Use fuzzy search for designated fields
            if (FUZZY_SEARCH_FIELDS.includes(key) && fuzzySearchers[key]) {
                const searchResults = fuzzySearchers[key].search(filterValue);

                // Check for match in fuzzy search results
                return searchResults.some(
                    (result) =>
                        String(itemValue).toLowerCase() ===
                        result.item.value.toLowerCase()
                );
            }

            // Default case: text matching
            return String(itemValue)
                .toLowerCase()
                .includes(filterValue.toLowerCase());
        });
    });
}
