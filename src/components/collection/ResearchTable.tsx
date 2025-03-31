import { useFilteredData } from "@/hooks/useFilteredData";
import ActiveFilters from "./ActiveFilters";
import DeleteModal from "./DeleteModal";
import Pagination from "./Pagination";
import ResearchTableContent from "./ResearchTableContent";
import ResearchTableHeader from "./ResearchTableHeader";
import { ColumnConfig, ResearchData } from "@/types/collection";
import { useEffect, useState } from "react";
import config from "@/config";
import { useRouter } from "next/router";

interface ResearchTableProps {
    columns: ColumnConfig[];
    searchTerm: string;
    filters: Record<string, string>;
    onFilterChange: (key: string, value: string) => void;
    setSearchTerm: (searchTerm: string) => void;
    setColumns: (columns: ColumnConfig[]) => void;
    handleColumnChange: (updatedColumns: ColumnConfig[]) => void;
}

const ResearchTable: React.FC<ResearchTableProps> = ({
    columns,
    searchTerm,
    filters,
    onFilterChange,
    setSearchTerm,
    handleColumnChange,
}) => {
    const { itemsPerPage } = config.features.pagination;
    const { threshold, distance } = config.features.search;
    const router = useRouter();

    // === Original Data ===
    const [data, setData] = useState<ResearchData[]>([]);

    // === Filtered Data ===
    const visibleColumns = columns.filter((col) => col.visible === true);
    const { filteredData, scores } = useFilteredData(
        data,
        searchTerm,
        filters,
        columns,
        threshold,
        distance
    );

    const [sortField, setSortField] = useState<keyof ResearchData | null>(null);
    const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

    // === Sorted Data ===
    const sortedData = [...filteredData].sort((a, b) => {
        if (!sortField) return 0;

        // TODO: Sample Size 特殊处理
        if (sortField === "SampleSize") {
            // Extract the first number from each sampleSize string, handling comma-separated numbers
            const extractNumber = (str: any): number => {
                if (
                    str === null ||
                    str === undefined ||
                    str === "" ||
                    str === "-"
                ) {
                    return -1; // No number found, use -1 to sort it last
                }

                // First try to extract numeric patterns with commas (like "1,234,567")
                const commaMatches = String(str).match(/[\d,]+/);
                if (commaMatches && commaMatches.length > 0) {
                    // Remove all commas and convert to integer
                    const cleanNumber = commaMatches[0].replace(/,/g, "");
                    if (/^\d+$/.test(cleanNumber)) {
                        return parseInt(cleanNumber, 10);
                    }
                }

                // Fallback to simpler extraction if comma pattern doesn't work
                const matches = String(str).match(/\d+/);
                if (matches && matches.length > 0) {
                    return parseInt(matches[0], 10);
                }

                return -1; // No number found
            };

            const aNum = extractNumber(a[sortField]);
            const bNum = extractNumber(b[sortField]);

            console.log(aNum, bNum);

            // Both empty/non-numeric
            if (aNum === -1 && bNum === -1) return 0;
            // Empty values last
            if (aNum === -1) return 1;
            if (bNum === -1) return -1;

            // Sort by the extracted numbers
            return sortDirection === "asc" ? aNum - bNum : bNum - aNum;
        }

        if (sortField === "FeasibilityCategory") {
            // Define the priority order (lower number = higher priority)
            const priorityOrder: Record<string, number> = {
                "Data Available": 1,
                "Restrictions Apply": 2,
                "No Primary Data Collected/Data Collection In Progress": 3,
                "Data Sharing Currently Not Possible": 4,
                "Contact Pi For Details": 5,
            };

            const aValue = a[sortField] as string;
            const bValue = b[sortField] as string;

            // Handle empty/null values
            const isAEmpty = !aValue || aValue === "" || aValue === "-";
            const isBEmpty = !bValue || bValue === "" || bValue === "-";

            // Empty values last
            if (isAEmpty && isBEmpty) return 0;
            if (isAEmpty) return 1;
            if (isBEmpty) return -1;

            // Get priorities (default to highest number if not found in map)
            const aPriority = priorityOrder[aValue] || 999;
            const bPriority = priorityOrder[bValue] || 999;

            // Compare based on priority
            return sortDirection === "asc"
                ? aPriority - bPriority
                : bPriority - aPriority;
        }

        const aValue = a[sortField];
        const bValue = b[sortField];

        const isAEmpty =
            aValue === null ||
            aValue === undefined ||
            aValue === "" ||
            aValue === "-";

        const isBEmpty =
            bValue === null ||
            bValue === undefined ||
            bValue === "" ||
            bValue === "-";

        // empty value is always greater than non-empty value
        if (isAEmpty && isBEmpty) return 0;
        if (isAEmpty) return 1;
        if (isBEmpty) return -1;

        // sort non-empty values
        if (typeof aValue === "string" && typeof bValue === "string") {
            return sortDirection === "asc"
                ? aValue.localeCompare(bValue)
                : bValue.localeCompare(aValue);
        }

        if (typeof aValue === "number" && typeof bValue === "number") {
            return sortDirection === "asc" ? aValue - bValue : bValue - aValue;
        }

        // dealing with date fields
        const aDate = new Date(aValue as string).getTime();
        const bDate = new Date(bValue as string).getTime();
        if (!isNaN(aDate) && !isNaN(bDate)) {
            return sortDirection === "asc" ? aDate - bDate : bDate - aDate;
        }

        // dealing with other types (e.g., boolean)
        return sortDirection === "asc"
            ? String(aValue).localeCompare(String(bValue))
            : String(bValue).localeCompare(String(aValue));
    });

    // ==== Pagination ====
    const [currentPage, setCurrentPage] = useState<number>(1);
    const totalPages = Math.ceil(sortedData.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;

    // ==== Current Page Data ====
    const currentData = sortedData.slice(startIndex, startIndex + itemsPerPage);

    // ==== Delete Modal ====
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
    const [isDeleting, setIsDeleting] = useState<boolean>(false);
    const [deleteError, setDeleteError] = useState<string | null>(null);

    // ==== Delete operation ====
    const [selectedItems, setSelectedItems] = useState<number[]>([]);

    const handleDeleteSelected = async () => {
        if (selectedItems.length === 0) return;

        setIsDeleting(true);
        setDeleteError(null);

        try {
            const subPath = process.env.NEXT_PUBLIC_SUB_PATH;
            const response = await fetch(
                `${subPath}/api/collection/batch-delete`,
                {
                    method: "DELETE",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ ids: selectedItems }),
                }
            );

            if (!response.ok) {
                throw new Error("Failed to delete selected items");
            }

            // Refresh data after deletion
            await refreshData();
            setSelectedItems([]);
            setIsDeleteModalOpen(false);
        } catch (err) {
            setDeleteError(
                err instanceof Error
                    ? err.message
                    : "An error occurred during deletion"
            );
        } finally {
            setIsDeleting(false);
        }
    };

    // Selection handling
    const handleSelectItem = (id: number) => {
        setSelectedItems((prev) =>
            prev.includes(id)
                ? prev.filter((itemId) => itemId !== id)
                : [...prev, id]
        );
    };

    const handleSelectAllOnPage = () => {
        const currentIds = currentData.map((item) => item.Id);

        if (currentIds.every((id) => selectedItems.includes(id))) {
            // If all are selected, deselect all
            setSelectedItems((prev) =>
                prev.filter((id) => !currentIds.includes(id))
            );
        } else {
            // Otherwise select all
            const newSelectedItems = [...selectedItems];
            currentIds.forEach((id) => {
                if (!newSelectedItems.includes(id)) {
                    newSelectedItems.push(id);
                }
            });
            setSelectedItems(newSelectedItems);
        }
    };

    const refreshData = async () => {
        try {
            const subPath = process.env.NEXT_PUBLIC_SUB_PATH;
            const response = await fetch(`${subPath}/api/collection`);
            if (!response.ok) {
                throw new Error("Network response was not ok");
            }
            const result = await response.json();
            setData(result);
        } catch (err) {
            setData([]);
            console.log(err);
        }
    };

    // ==== Get Research Data ====
    useEffect(() => {
        const fetchData = async () => {
            try {
                const subPath = process.env.NEXT_PUBLIC_SUB_PATH;
                const response = await fetch(`${subPath}/api/collection`);
                if (!response.ok) {
                    throw new Error("Network response was not ok");
                }
                const result = await response.json();
                setData(result);
            } catch (err) {
                setData([]);
                console.log(err);
            }
        };
        fetchData();

        // Check URL for sort parameters
        const { sortField: urlSortField, sortDirection: urlSortDirection } =
            router.query;
        if (urlSortField && typeof urlSortField === "string") {
            setSortField(urlSortField as keyof ResearchData);
        }
        if (
            urlSortDirection &&
            (urlSortDirection === "asc" || urlSortDirection === "desc")
        ) {
            setSortDirection(urlSortDirection);
        }
    }, [router.query]);

    return (
        <div className="bg-white rounded-xl shadow-md p-6">
            <ResearchTableHeader
                filteredDataLength={sortedData.length}
                columns={columns}
                handleColumnChange={handleColumnChange}
                selectedItems={selectedItems}
                setIsDeleteModalOpen={setIsDeleteModalOpen}
            />

            <ActiveFilters
                filters={filters}
                onFilterChange={onFilterChange}
                setSearchTerm={setSearchTerm}
                setCurrentPage={setCurrentPage}
            />

            <ResearchTableContent
                data={currentData}
                columns={visibleColumns}
                filters={filters}
                searchTerm={searchTerm}
                scores={scores}
                selectedItems={selectedItems}
                handleSelectAllOnPage={handleSelectAllOnPage}
                handleSelectItem={handleSelectItem}
                sortField={sortField}
                sortDirection={sortDirection}
                setSortField={setSortField}
                setSortDirection={setSortDirection}
            />

            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                startIndex={startIndex}
                itemsPerPage={itemsPerPage}
                totalItems={sortedData.length}
                setCurrentPage={setCurrentPage}
            />

            <DeleteModal
                isOpen={isDeleteModalOpen}
                selectedCount={selectedItems.length}
                isDeleting={isDeleting}
                error={deleteError}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={handleDeleteSelected}
            />
        </div>
    );
};

export default ResearchTable;
