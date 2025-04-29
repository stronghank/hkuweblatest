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
import useResearchData from "@/hooks/useResearchData";
import { Table, Button } from "antd";
import { TableRowSelection } from "antd/es/table/interface";
import { useSession } from "next-auth/react";
import { isAdminUser } from "@/utils/utils";
import { every } from "lodash";

// const FeasibilityCategoryMapping: any = {
//     1: "Data Available",
//     2: "Restrictions Apply",
//     3: "No Primary Data Collected/Data Collection In Progress",
//     4: "Data Sharing Currently Not Possible",
//     5: "Contact Pi For Details",
// };

interface ResearchTableProps {
    // columns: ColumnConfig[];
    searchTerm: string;
    filters: Record<string, string>;
    onFilterChange: (key: string, value: string) => void;
    setSearchTerm: (searchTerm: string) => void;
    setColumns: (columns: ColumnConfig[]) => void;
    handleColumnChange: (updatedColumns: ColumnConfig[]) => void;
}

const ResearchTable: React.FC<ResearchTableProps> = ({
    // columns,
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
    const { data, isLoaded, error, fetchData } = useResearchData();

    // === Filtered Data ===
    // const visibleColumns = columns.filter((col) => col.visible === true);
    // const { filteredData, scores } = useFilteredData(
    //     data,
    //     searchTerm,
    //     filters,
    //     columns,
    //     threshold,
    //     distance
    // );

    // const [sortField, setSortField] = useState<keyof ResearchData | null>(null);
    // const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

    // // === Sorted Data ===
    // const sortedData = [...filteredData].sort((a, b) => {
    //     if (!sortField) return 0;

    //     // TODO: Sample Size 特殊处理
    //     if (sortField === "SampleSize") {
    //         // Extract the first number from each sampleSize string, handling comma-separated numbers
    //         const extractNumber = (str: any): number => {
    //             if (
    //                 str === null ||
    //                 str === undefined ||
    //                 str === "" ||
    //                 str === "-"
    //             ) {
    //                 return -1; // No number found, use -1 to sort it last
    //             }

    //             // First try to extract numeric patterns with commas (like "1,234,567")
    //             const commaMatches = String(str).match(/[\d,]+/);
    //             if (commaMatches && commaMatches.length > 0) {
    //                 // Remove all commas and convert to integer
    //                 const cleanNumber = commaMatches[0].replace(/,/g, "");
    //                 if (/^\d+$/.test(cleanNumber)) {
    //                     return parseInt(cleanNumber, 10);
    //                 }
    //             }

    //             // Fallback to simpler extraction if comma pattern doesn't work
    //             const matches = String(str).match(/\d+/);
    //             if (matches && matches.length > 0) {
    //                 return parseInt(matches[0], 10);
    //             }

    //             return -1; // No number found
    //         };

    //         const aNum = extractNumber(a[sortField]);
    //         const bNum = extractNumber(b[sortField]);

    //         console.log(aNum, bNum);

    //         // Both empty/non-numeric
    //         if (aNum === -1 && bNum === -1) return 0;
    //         // Empty values last
    //         if (aNum === -1) return 1;
    //         if (bNum === -1) return -1;

    //         // Sort by the extracted numbers
    //         return sortDirection === "asc" ? aNum - bNum : bNum - aNum;
    //     }

    //     const aValue = a[sortField];
    //     const bValue = b[sortField];

    //     console.log(aValue, bValue);

    //     const isAEmpty =
    //         aValue === null ||
    //         aValue === undefined ||
    //         aValue === "" ||
    //         aValue === "-";

    //     const isBEmpty =
    //         bValue === null ||
    //         bValue === undefined ||
    //         bValue === "" ||
    //         bValue === "-";

    //     // empty value is always greater than non-empty value
    //     if (isAEmpty && isBEmpty) return 0;
    //     if (isAEmpty) return 1;
    //     if (isBEmpty) return -1;

    //     // sort non-empty values
    //     if (typeof aValue === "string" && typeof bValue === "string") {
    //         return sortDirection === "asc"
    //             ? aValue.localeCompare(bValue)
    //             : bValue.localeCompare(aValue);
    //     }

    //     if (typeof aValue === "number" && typeof bValue === "number") {
    //         return sortDirection === "asc" ? aValue - bValue : bValue - aValue;
    //     }

    //     // dealing with date fields
    //     const aDate = new Date(aValue as string).getTime();
    //     const bDate = new Date(bValue as string).getTime();
    //     if (!isNaN(aDate) && !isNaN(bDate)) {
    //         return sortDirection === "asc" ? aDate - bDate : bDate - aDate;
    //     }

    //     // dealing with other types (e.g., boolean)
    //     return sortDirection === "asc"
    //         ? String(aValue).localeCompare(String(bValue))
    //         : String(bValue).localeCompare(String(aValue));
    // });

    // const processedData = sortedData.map((item) => {
    //     if (
    //         item.FeasibilityCategory &&
    //         item.FeasibilityCategory in FeasibilityCategoryMapping
    //     ) {
    //         item.FeasibilityCategory =
    //             FeasibilityCategoryMapping[item.FeasibilityCategory];
    //     }
    //     return item;
    // });

    // ==== Pagination ====
    // const [currentPage, setCurrentPage] = useState<number>(1);
    // const totalPages = Math.ceil(sortedData.length / itemsPerPage);
    // const startIndex = (currentPage - 1) * itemsPerPage;

    // // ==== Current Page Data ====
    // const currentData = sortedData.slice(startIndex, startIndex + itemsPerPage);

    // ==== Delete Modal ====
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
    const [isDeleting, setIsDeleting] = useState<boolean>(false);
    const [deleteError, setDeleteError] = useState<string | null>(null);

    // ==== Delete operation ====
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

    const columns = [
        {
            title: "Title",
            dataIndex: "Title",
            key: "Title",
        },
    ];
    const { data: session } = useSession();
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

    const isAdmin = isAdminUser(session?.user || null);

    const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
        console.log("selectedRowKeys changed: ", newSelectedRowKeys);
        setSelectedRowKeys(newSelectedRowKeys);
    };

    const rowSelection: TableRowSelection<ResearchData> = {
        selectedRowKeys,
        onChange: onSelectChange,
    };

    const handleDeleteSelected = async () => {
        if (selectedRowKeys.length === 0) return;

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
                    body: JSON.stringify({ ids: selectedRowKeys }),
                }
            );

            if (!response.ok) {
                throw new Error("Failed to delete selected items");
            }

            // Refresh data after deletion
            setSelectedRowKeys([]);
            setIsDeleteModalOpen(false);
            fetchData();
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

    return (
        <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex gap-4 flex-col">
                <div className="flex gap-8 justify-end">
                    {isAdmin && (
                        <Button
                            danger
                            onClick={() => setIsDeleteModalOpen(true)}
                            // className="ml-2 bg-red-600 text-white py-2 px-3 rounded-md text-sm flex items-center"
                            disabled={Boolean(!selectedRowKeys.length)}
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4 mr-1"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                />
                            </svg>
                            Delete Selected ({selectedRowKeys.length})
                        </Button>
                    )}
                </div>

                <Table
                    dataSource={data}
                    columns={columns}
                    rowKey="Id"
                    rowSelection={{
                        type: "checkbox",
                        ...rowSelection,
                    }}
                />
            </div>

            {/* <ResearchTableHeader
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

            {isLoaded ? (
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
            ) : (
                <div className="flex justify-center items-center h-64 text-gray-500">
                    {error ? <p>Error: {error}</p> : <p>Loading data...</p>}
                </div>
            )}

            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                startIndex={startIndex}
                itemsPerPage={itemsPerPage}
                totalItems={sortedData.length}
                setCurrentPage={setCurrentPage}
            /> */}

            <DeleteModal
                isOpen={isDeleteModalOpen}
                selectedCount={selectedRowKeys.length}
                isDeleting={isDeleting}
                error={deleteError}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={handleDeleteSelected}
            />
        </div>
    );
};

export default ResearchTable;
