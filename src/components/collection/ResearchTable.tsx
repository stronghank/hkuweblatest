import { useFilteredData } from "@/hooks/useFilteredData";
import DeleteModal from "./DeleteModal";
import { ColumnConfig, ResearchData } from "@/types/collection";
import { useEffect, useRef, useState } from "react";
import useResearchData from "@/hooks/useResearchData";
import { Table, Button, Input, Space, InputRef, Select } from "antd";
import Cookies from "js-cookie";
import { v4 as uuidv4 } from "uuid";

import {
    ColumnType,
    FilterConfirmProps,
    TableRowSelection,
} from "antd/es/table/interface";
import { useSession } from "next-auth/react";
import { extractKeywords, isAdminUser } from "@/utils/utils";
import DetailLink from "./DetailLink";
import Highlighter from "react-highlight-words";
import { columns } from "mssql";
import { useRouter } from "next/router";

// Add interface for scholar data
interface Scholar {
    Id: number;
    Name: string;
    ShortName: string;
    Link: string;
}

// Add component for PI links
const PILink: React.FC<{
    piName: string;
    scholars: Scholar[];
    searchTerm: string;
    filters: string[];
}> = ({ piName, scholars, searchTerm, filters }) => {
    const scholar = scholars.find((s) => s.ShortName === piName.trim());

    // Log if a scholar is found or not
    console.log(
        `PILink: Looking for PI "${piName.trim()}". Found scholar:`,
        scholar
    );

    let keywords: string[] = [];
    if (searchTerm.trim() !== "") {
        keywords = extractKeywords(searchTerm);
    }

    const validFilters = (filters || []).filter(
        (filter) => filter.trim() !== "" && filter.trim() !== "-"
    );

    const processedFilterKeywords: string[] = [];
    if (validFilters.length > 0) {
        validFilters.forEach((filter) => {
            const trimmedFilter = filter.trim();
            if (trimmedFilter.includes("-")) {
                const rangeValues = trimmedFilter.split("-");
                rangeValues.forEach((value) => {
                    if (value.trim() !== "") {
                        processedFilterKeywords.push(value.trim());
                    }
                });
            } else {
                processedFilterKeywords.push(trimmedFilter);
            }
        });
    }

    keywords = keywords.concat(processedFilterKeywords.filter(Boolean));

    const highlightedName = (
        <Highlighter
            highlightStyle={{ backgroundColor: "#ffc069", padding: 0 }}
            searchWords={keywords}
            autoEscape
            textToHighlight={piName}
        />
    );

    if (!scholar) {
        return <span>{piName}</span>;
    }

    return (
        <a
            href={scholar.Link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 underline"
            onClick={(e) => {
                e.stopPropagation();
            }}
        >
            {highlightedName}
        </a>
    );
};

// Add component for multiple PI links
const MultiplePILinks: React.FC<{
    piString: string;
    scholars: Scholar[];
    searchTerm: string;
    filters: string[];
}> = ({ piString, scholars, searchTerm, filters }) => {
    const piNames = piString.split(";").map((name) => name.trim());

    return (
        <span>
            {piNames.map((piName, index) => (
                <span key={piName}>
                    <PILink
                        piName={piName}
                        scholars={scholars}
                        searchTerm={searchTerm}
                        filters={filters}
                    />
                    {index < piNames.length - 1 ? "; " : ""}
                </span>
            ))}
        </span>
    );
};

const FeasibilityCategoryMapping: any = {
    "Data Available": 1,
    "Restrictions Apply": 2,
    "No Primary Data Collected/Data Collection In Progress": 3,
    "Data Sharing Currently Not Possible": 4,
    "Contact Pi For Details": 5,
};

interface ResearchTableProps {
    column_configs: ColumnConfig[];
    searchTerm: string;
    filters: Record<string, string>;
}

const ResearchTable: React.FC<ResearchTableProps> = ({
    column_configs,
    searchTerm,
    filters,
}) => {
    // === Original Data ===
    const { data, isLoaded, error, fetchData } = useResearchData();
    const { data: session, status } = useSession();
    const { filteredData, scores } = useFilteredData(
        data,
        searchTerm,
        filters,
        column_configs
    );
    console.log("Filtered Data:", filteredData.slice(0, 10));
    console.log("scores:", scores.slice(0, 10));

    useEffect(() => {
        function getTop5AvgScore(scores: number[]): number {
            if (!scores || scores.length <= 0) return -1;

            let weightSum = 0;
            for (const [index, _] of scores.entries()) {
                weightSum += 1.0 / (index + 1);
            }

            let top5Avg = 0;
            for (const [index, score] of scores.entries()) {
                let weight = 1.0 / (index + 1);
                weight = weight / weightSum; // Normalize weight
                top5Avg += score * weight;
            }

            return top5Avg;
        }

        const trackSearchQuery = async () => {
            if (!searchTerm.trim() || !session?.user?.email) return;

            try {
                const keywords = extractKeywords(searchTerm);
                const resultsCount = filteredData.length;
                const top5AvgScore = getTop5AvgScore(
                    scores.map((score) => score.score).slice(0, 5)
                );
                const top5Results = scores.map((score) => score.id).slice(0, 5);
                const bestScore = scores[0]?.score || -1;

                let userId = null;
                if (status === "authenticated") {
                    userId = session.user.email;
                } else if (Cookies.get("anonymousUserId")) {
                    userId = Cookies.get("anonymousUserId");
                } else {
                    userId = "anonymous-" + uuidv4();
                    Cookies.set("anonymousUserId", userId, {
                        expires: 30 / (24 * 60), // 30 minutes
                        secure: process.env.NODE_ENV === "production",
                        sameSite: "strict",
                    });
                }

                await fetch(
                    `${process.env.NEXT_PUBLIC_SUB_PATH}/api/track/searchquery`,
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                        },
                        body: JSON.stringify({
                            query: searchTerm,
                            keywords,
                            userId,
                            resultsCount,
                            top5AvgScore,
                            top5Results,
                            bestScore,
                        }),
                    }
                );
            } catch (error) {
                console.error("Error tracking search query:", error);
            }
        };

        trackSearchQuery();
    }, [filteredData, scores, searchTerm, filters, status]);
    // ==== Delete Modal ====
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
    const [isDeleting, setIsDeleting] = useState<boolean>(false);
    const [deleteError, setDeleteError] = useState<string | null>(null);

    // Add state for scholars data
    const [scholars, setScholars] = useState<Scholar[]>([]);

    // Log the state of scholars data whenever it changes
    useEffect(() => {
        console.log("Scholars state updated:", scholars);
    }, [scholars]);

    // Fetch scholars data on component mount
    useEffect(() => {
        console.log("Fetching scholars data...");
        const fetchScholars = async () => {
            try {
                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_SUB_PATH}/api/scholars`
                );
                if (response.ok) {
                    const data = await response.json();
                    console.log("Scholars data fetched successfully:", data);
                    setScholars(data);
                } else {
                    console.error(
                        "Failed to fetch scholars data:",
                        response.status,
                        response.statusText
                    );
                }
            } catch (error) {
                console.error("Error fetching scholars:", error);
            }
        };

        fetchScholars();
    }, []); // Empty dependency array means this runs once on mount

    const renderField = (
        text: any,
        searchTerm: string,
        filters: string[] = []
    ) => {
        const displayText =
            text && text.toString().trim() !== "" ? text.toString() : "-";

        let keywords: string[] = [];
        if (searchTerm.trim() !== "") {
            keywords = extractKeywords(searchTerm);
        }

        // remove empty filters and filters that are just "-"
        filters = filters.filter(
            (filter) => filter.trim() !== "" && filter.trim() !== "-"
        );

        const processedFilterKeywords: string[] = [];
        if (filters.length > 0) {
            filters.forEach((filter) => {
                const trimmedFilter = filter.trim();
                if (trimmedFilter.includes("-")) {
                    const rangeValues = trimmedFilter.split("-");
                    rangeValues.forEach((value) => {
                        if (value.trim() !== "") {
                            processedFilterKeywords.push(value.trim());
                        }
                    });
                } else {
                    processedFilterKeywords.push(trimmedFilter);
                }
            });
        }

        keywords = keywords.concat(processedFilterKeywords.filter(Boolean));

        if (keywords.length > 0 && displayText !== "-") {
            return (
                <Highlighter
                    highlightStyle={{ backgroundColor: "#ffc069", padding: 0 }}
                    searchWords={keywords}
                    autoEscape
                    textToHighlight={displayText}
                />
            );
        }

        return (
            <span className={displayText === "-" ? "text-gray-800 italic" : ""}>
                {displayText}
            </span>
        );
    };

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

    const ALL_COLUMNS = [
        { key: "Title", title: "Title" },
        { key: "Journal", title: "Journal" },
        { key: "SampleSize", title: "Sample Size" },
        { key: "Population", title: "Population" },
        { key: "Year", title: "Year" },
        { key: "PrincipalInvestigator", title: "Principal Investigator" },
        { key: "PIDepartment", title: "PI Department" },
        { key: "DataSource", title: "Data Source" },
        { key: "StudyType", title: "Study Type" },
        { key: "FeasibilityCategory", title: "Feasibility of Data Sharing" },
        { key: "Detail", title: "Detail" },
    ];

    const DEFAULT_VISIBLE_COLUMNS = [
        "Title",
        "Journal",
        "Year",
        "PrincipalInvestigator",
        "Detail",
    ];

    const [visibleColumns, setVisibleColumns] = useState<string[]>(() => {
        const saved = localStorage.getItem("researchTable_visibleColumns");
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch {
                return DEFAULT_VISIBLE_COLUMNS;
            }
        }

        return DEFAULT_VISIBLE_COLUMNS;
    });

    useEffect(() => {
        localStorage.setItem(
            "researchTable_visibleColumns",
            JSON.stringify(visibleColumns)
        );
    }, [visibleColumns]);

    // ==== Delete operation ====
    const allColumns = [
        {
            title: "Title",
            dataIndex: "Title",
            key: "Title",
            ...getSorter("Title"),
            render: (text: any) =>
                renderField(text, searchTerm, Object.values(filters)),
        },
        {
            dataIndex: "Journal",
            title: "Journal",
            key: "Journal",
            ...getSorter("Journal"),
            render: (text: any) =>
                renderField(text, searchTerm, Object.values(filters)),
        },
        {
            dataIndex: "SampleSize",
            title: "Sample Size",
            key: "SampleSize",
            ...getSorter("SampleSize"),
            render: (text: any) =>
                renderField(text, searchTerm, Object.values(filters)),
        },
        {
            dataIndex: "Population",
            title: "Population",
            key: "Population",
            ...getSorter("Population"),
            render: (text: any) =>
                renderField(text, searchTerm, Object.values(filters)),
        },
        {
            dataIndex: "Year",
            title: "Year",
            key: "Year",
            ...getSorter("Year"),
            render: (text: any) =>
                renderField(text, searchTerm, Object.values(filters)),
        },
        {
            dataIndex: "PrincipalInvestigator",
            title: "Principal Investigator",
            key: "PrincipalInvestigator",
            ...getSorter("PrincipalInvestigator"),
            render: (text: any) => {
                if (!text) return "-";
                return (
                    <MultiplePILinks
                        piString={text}
                        scholars={scholars}
                        searchTerm={searchTerm}
                        filters={Object.values(filters)}
                    />
                );
            },
        },
        {
            dataIndex: "PIDepartment",
            title: "PI Department",
            key: "PIDepartment",
            ...getSorter("PIDepartment"),
            render: (text: any) =>
                renderField(text, searchTerm, Object.values(filters)),
        },
        {
            dataIndex: "DataSource",
            title: "Data Source",
            key: "DataSource",
            ...getSorter("DataSource"),
            render: (text: any) =>
                renderField(text, searchTerm, Object.values(filters)),
        },
        {
            dataIndex: "StudyType",
            title: "Study Type",
            key: "StudyType",
            ...getSorter("StudyType"),
            render: (text: any) =>
                renderField(text, searchTerm, Object.values(filters)),
        },
        {
            dataIndex: "FeasibilityCategory",
            title: "Feasibility of Data Sharing",
            key: "FeasibilityCategory",
            ...getSorter("FeasibilityCategory"),
            render: (text: any) =>
                renderField(text, searchTerm, Object.values(filters)),
        },
        {
            title: "Detail",
            key: "Detail",
            render: (_: any, item: ResearchData) => <DetailLink item={item} />,
        },
    ];

    const columns = allColumns.filter((col) =>
        visibleColumns.includes(col.key)
    );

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

    const handleColumnVisibilityChange = (selectedColumns: string[]) => {
        const columnsWithDetail = selectedColumns.includes("Detail")
            ? selectedColumns
            : [...selectedColumns, "Detail"];
        setVisibleColumns(columnsWithDetail);
    };

    return (
        <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex gap-4 flex-col">
                <div className="flex gap-8 justify-end">
                    <Select
                        mode="multiple"
                        placeholder="Select Columns"
                        onChange={handleColumnVisibilityChange}
                        style={{ minWidth: 200 }}
                        value={visibleColumns}
                        maxTagCount="responsive"
                        options={ALL_COLUMNS.map((col) => ({
                            label: col.title,
                            value: col.key,
                            disabled: col.key === "Detail", // Detail 列不允许取消选择
                        }))}
                    />
                    {isAdmin && (
                        <Button
                            danger
                            onClick={() => setIsDeleteModalOpen(true)}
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
                            Delete Selected{" "}
                            {selectedRowKeys.length > 0
                                ? `(${selectedRowKeys.length})`
                                : ""}
                        </Button>
                    )}
                </div>

                <Table
                    dataSource={filteredData}
                    columns={columns}
                    rowKey="Id"
                    rowSelection={{
                        type: "checkbox",
                        ...rowSelection,
                    }}
                    loading={!isLoaded}
                    scroll={{ x: 1000 }}
                    size="small"
                />
            </div>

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
