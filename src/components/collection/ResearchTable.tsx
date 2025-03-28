import { useFilteredData } from "@/hooks/useFilteredData";
import ActiveFilters from "./ActiveFilters";
import DeleteModal from "./DeleteModal";
import Pagination from "./Pagination";
import ResearchTableContent from "./ResearchTableContent";
import ResearchTableHeader from "./ResearchTableHeader";
import { ColumnConfig, ResearchData } from "@/types/collection";
import { useEffect, useState } from "react";
import config from "@/config";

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

    const [data, setData] = useState<ResearchData[]>([]);
    const visibleColumns = columns.filter((col) => col.visible === true);
    const { filteredData, scores } = useFilteredData(
        data,
        searchTerm,
        filters,
        columns,
        threshold,
        distance
    );

    // ==== Pagination ====
    const [currentPage, setCurrentPage] = useState<number>(1);
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;

    // ==== current page data ====
    const currentData = filteredData.slice(
        startIndex,
        startIndex + itemsPerPage
    );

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
        const currentIds = data.map((item) => item.Id);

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
    }, []);

    return (
        <div className="bg-white rounded-xl shadow-md p-6">
            <ResearchTableHeader
                filteredDataLength={filteredData.length}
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
            />

            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                startIndex={startIndex}
                itemsPerPage={itemsPerPage}
                totalItems={filteredData.length}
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
