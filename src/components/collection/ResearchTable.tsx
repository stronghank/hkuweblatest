import { useFilteredData } from "@/hooks/useFilteredData";
import ActiveFilters from "./ActiveFilters";
import DeleteModal from "./DeleteModal";
import Pagination from "./Pagination";
import ResearchTableContent from "./ResearchTableContent";
import ResearchTableHeader from "./ResearchTableHeader";
import { ColumnConfig, ResearchData } from "@/types/collection";
import { useEffect, useRef, useState } from "react";
import config from "@/config";
import { useRouter } from "next/router";
import useResearchData from "@/hooks/useResearchData";
import { Table, Button, Input, Space, InputRef } from "antd";
import {
    ColumnType,
    FilterConfirmProps,
    TableRowSelection,
} from "antd/es/table/interface";
import { useSession } from "next-auth/react";
import { isAdminUser } from "@/utils/utils";
import DetailLink from "./DetailLink";
import { fetchData } from "next-auth/client/_utils";
import { record } from "zod";
import Highlighter from "react-highlight-words";

const FeasibilityCategoryMapping: any = {
    "Data Available": 1,
    "Restrictions Apply": 2,
    "No Primary Data Collected/Data Collection In Progress": 3,
    "Data Sharing Currently Not Possible": 4,
    "Contact Pi For Details": 5,
};

interface ResearchTableProps {
    columns_identifier: ColumnConfig[];
    searchTerm: string;
    filters: Record<string, string>;
    onFilterChange: (key: string, value: string) => void;
    setSearchTerm: (searchTerm: string) => void;
    setColumns: (columns: ColumnConfig[]) => void;
    handleColumnChange: (updatedColumns: ColumnConfig[]) => void;
}

const ResearchTable: React.FC<ResearchTableProps> = ({
    columns_identifier,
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

    const filteredData = useFilteredData(
        data,
        searchTerm,
        filters,
        columns_identifier
    );

    // ==== Delete Modal ====
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
    const [isDeleting, setIsDeleting] = useState<boolean>(false);
    const [deleteError, setDeleteError] = useState<string | null>(null);

    const [searchText, setSearchText] = useState("");
    const [searchedColumn, setSearchedColumn] = useState("");
    const searchInput = useRef<InputRef>(null); // Use InputRef from antd

    interface DataType extends ResearchData {
        key: React.Key;
    }

    type DataIndex = keyof ResearchData;

    const getSorter = (column: keyof ResearchData) => {
        return {
            sorter: (a: ResearchData, b: ResearchData) => {
                if (column === "FeasibilityCategory") {
                    return (
                        FeasibilityCategoryMapping[a.FeasibilityCategory] -
                        FeasibilityCategoryMapping[b.FeasibilityCategory]
                    );
                } else {
                    return String(a[column]).localeCompare(String(b[column]));
                }
            },
        };
    };

    // ==== Delete operation ====
    const columns = [
        {
            title: "Title",
            dataIndex: "Title",
            key: "Title",
            ...getSorter("Title"),
        },
        {
            dataIndex: "Journal",
            title: "Journal",
            key: "Journal",
            ...getSorter("Journal"),
        },
        {
            dataIndex: "SampleSize",
            title: "Sample Size",
            key: "SampleSize",
            ...getSorter("SampleSize"),
        },
        {
            dataIndex: "Population",
            title: "Population",
            key: "Population",
            ...getSorter("Population"),
        },
        {
            dataIndex: "Year",
            title: "Year",
            key: "Year",
            ...getSorter("Year"),
        },
        {
            dataIndex: "PrincipalInvestigator",
            title: "Principal Investigator",
            key: "PrincipalInvestigator",
            ...getSorter("PrincipalInvestigator"),
        },
        {
            dataIndex: "PIDepartment",
            title: "PI Department",
            key: "PIDepartment",
            ...getSorter("PIDepartment"),
        },
        {
            dataIndex: "DataSource",
            title: "Data Source",
            key: "DataSource",
            ...getSorter("DataSource"),
        },
        {
            dataIndex: "StudyType",
            title: "Study Type",
            key: "StudyType",
            ...getSorter("StudyType"),
        },
        {
            dataIndex: "FeasibilityCategory",
            title: "Feasibility of Data Sharing",
            key: "FeasibilityCategory",
            ...getSorter("FeasibilityCategory"),
        },
        // options: [
        //     "Data available",
        //     "Restrictions apply",
        //     "No Primary Data Collected / Data Collection In Progress",
        //     "Data sharing currently not possible",
        //     "Contact PI for details",
        // ],
        {
            title: "Detail",
            key: "Detail",
            render: (_: any, item: ResearchData) => <DetailLink item={item} />,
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
