import { FilterValues, ResearchData } from "@/types/collection";
import { handleError } from "@/utils/errorHandler";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export const useResearchData = (initialSearchTerm: string = "") => {
  const [data, setData] = useState<ResearchData[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>(initialSearchTerm);
  const [filters, setFilters] = useState<FilterValues>({
    title: "",
    dataSource: "",
    journal: "",
    year: "",
    sampleSize: "",
    principalInvestigator: "",
    pidDepartment: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const subPath = process.env.NEXT_PUBLIC_SUB_PATH;
        const response = await fetch(`${subPath}/api/collection`);
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const hasActiveFilters = (): boolean => {
    return Object.values(filters).some((value) => value !== "");
  };

  const removeFilter = (key: keyof FilterValues): void => {
    setFilters((prev) => ({ ...prev, [key]: "" }));
  };

  const clearAllFilters = (): void => {
    setSearchTerm("");
    setFilters({
      title: "",
      dataSource: "",
      journal: "",
      year: "",
      sampleSize: "",
      principalInvestigator: "",
      pidDepartment: "",
    });
  };

  const filteredData = data.filter((item) => {
    const includesIgnoreCase = (field: any, searchValue: string) => {
      if (searchValue === "") return true;
      if (field === null || field === undefined) return false;

      const fieldStr =
        typeof field === "number" ? field.toString() : field.toLowerCase();
      return fieldStr.includes(searchValue.toLowerCase());
    };

    const matchesSearchTerm =
      searchTerm === "" ||
      [
        item.Title,
        item.DataSource,
        item.Journal,
        item.Year,
        item.SampleSize,
        item.PrincipalInvestigator,
        item.PIDepartment,
      ].some((field) => includesIgnoreCase(field, searchTerm));

    const matchesTitle = includesIgnoreCase(item.Title, filters.title);
    const matchesDataSource = includesIgnoreCase(
      item.DataSource,
      filters.dataSource,
    );
    const matchesJournal = includesIgnoreCase(item.Journal, filters.journal);
    const matchesYear = includesIgnoreCase(item.Year, filters.year);
    const matchesSampleSize = includesIgnoreCase(
      item.SampleSize,
      filters.sampleSize,
    );
    const matchesPI = includesIgnoreCase(
      item.PrincipalInvestigator,
      filters.principalInvestigator,
    );
    const matchesDepartment = includesIgnoreCase(
      item.PIDepartment,
      filters.pidDepartment,
    );

    return (
      matchesSearchTerm &&
      matchesTitle &&
      matchesDataSource &&
      matchesJournal &&
      matchesYear &&
      matchesSampleSize &&
      matchesPI &&
      matchesDepartment
    );
  });

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const refreshData = async () => {
    try {
      setLoading(true);
      const subPath = process.env.NEXT_PUBLIC_SUB_PATH;
      const response = await fetch(`${subPath}/api/collection`);
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return {
    data,
    filteredData,
    loading,
    error,
    searchTerm,
    setSearchTerm,
    handleSearchChange,
    filters,
    setFilters,
    hasActiveFilters,
    removeFilter,
    clearAllFilters,
    refreshData,
  };
};
