import { ResearchData } from "@/types/collection";
import { useMemo } from "react";

export function useFilteredData(
    data: ResearchData[],
    searchTerm: string,
    filters: Record<string, string>
) {
    return useMemo(() => {
        const result = data.filter((item) => {
            // global search term
            const matchesSearchTerm =
                searchTerm === "" ||
                Object.keys(item).some((key) => {
                    const value = item[key as keyof ResearchData];
                    return (
                        value !== null &&
                        value !== undefined &&
                        String(value)
                            .toLowerCase()
                            .includes(searchTerm.toLowerCase())
                    );
                });

            // apply filters
            const matchesFilters = Object.entries(filters).every(
                ([key, filterValue]) => {
                    if (!filterValue) return true;

                    // 将 key 首字母大写，以匹配 ResearchData 的属性名
                    const fieldKey = (key.charAt(0).toUpperCase() +
                        key.slice(1)) as keyof ResearchData;
                    const itemValue = item[fieldKey];

                    return (
                        itemValue !== null &&
                        itemValue !== undefined &&
                        String(itemValue)
                            .toLowerCase()
                            .includes(filterValue.toLowerCase())
                    );
                }
            );

            return matchesSearchTerm && matchesFilters;
        });

        return result;
    }, [data, searchTerm, filters]);
}
