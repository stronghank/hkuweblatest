import { ColumnConfig, ResearchData } from "@/types/collection";
import { capitalizeTitle } from "@/utils/utils";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useState } from "react";

interface ResearchTableProps {
    data: ResearchData[];
    selectedItems: number[];
    handleSelectItem: (id: number) => void;
    handleSelectAllOnPage: () => void;
    isAdmin: boolean;
    columns: ColumnConfig[];
}

interface ColumnWidthConfig {
    [key: string]: string; // 字段名对应的宽度，例如 { "Title": "300px" }
}

const defaultColumnWidths: ColumnWidthConfig = {
    Title: "300px", // 标题列较宽
    Journal: "200px",
    Year: "80px", // 年份列可以窄一些
    SampleSize: "150px",
    Population: "200px",
    PrincipalInvestigator: "200px",
    PIDepartment: "180px",
    DataSource: "150px",
};

const SortableHeader = ({
    field,
    sortField,
    setSortField,
    sortDirection,
    setSortDirection,
    children,
}: {
    field: keyof ResearchData;
    sortField: keyof ResearchData | null;
    setSortField: React.Dispatch<
        React.SetStateAction<keyof ResearchData | null>
    >;
    sortDirection: "asc" | "desc";
    setSortDirection: React.Dispatch<React.SetStateAction<"asc" | "desc">>;
    children: React.ReactNode;
}) => {
    const handleSort = (field: keyof ResearchData) => {
        if (sortField === field) {
            setSortDirection(sortDirection === "asc" ? "desc" : "asc");
        } else {
            setSortField(field);
            setSortDirection("asc");
        }
    };

    return (
        <th
            className="p-3 font-semibold cursor-pointer select-none group"
            onClick={() => handleSort(field)}
        >
            <div className="flex items-center gap-1">
                {children}
                <span className="ml-1">
                    {sortField === field ? (
                        sortDirection === "asc" ? (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M5.293 7.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L10 4.414l-3.293 3.293a1 1 0 01-1.414 0z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        ) : (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M14.707 12.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L10 15.586l3.293-3.293a1 1 0 011.414 0z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        )
                    ) : (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4 opacity-0 group-hover:opacity-50"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                        >
                            <path
                                fillRule="evenodd"
                                d="M5.293 7.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L10 4.414l-3.293 3.293a1 1 0 01-1.414 0z"
                                clipRule="evenodd"
                            />
                            <path
                                fillRule="evenodd"
                                d="M14.707 12.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L10 15.586l3.293-3.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                            />
                        </svg>
                    )}
                </span>
            </div>
        </th>
    );
};

const ResearchTable: React.FC<ResearchTableProps> = ({
    data,
    selectedItems,
    handleSelectItem,
    handleSelectAllOnPage,
    isAdmin,
    columns,
}) => {
    const router = useRouter();
    const [sortField, setSortField] = useState<keyof ResearchData | null>(null);
    const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

    const sortedData = [...data].sort((a, b) => {
        if (!sortField) return 0;

        const aValue = a[sortField];
        const bValue = b[sortField];

        // check if the values are empty
        const aEmpty = aValue === null || aValue === undefined || aValue === "";
        const bEmpty = bValue === null || bValue === undefined || bValue === "";

        // empty value always goes to the end, regardless of sort direction
        if (aEmpty && bEmpty) return 0;
        if (aEmpty) return 1; // 空值永远放在最后，无论排序方向
        if (bEmpty) return -1;

        // parse all values as strings for comparison
        const aString = String(aValue);
        const bString = String(bValue);

        // try to parse as numbers
        const aNum = parseFloat(aString);
        const bNum = parseFloat(bString);

        if (!isNaN(aNum) && !isNaN(bNum)) {
            return sortDirection === "asc" ? aNum - bNum : bNum - aNum;
        }

        // default to string comparison
        return sortDirection === "asc"
            ? aString.localeCompare(bString, undefined, { numeric: true })
            : bString.localeCompare(aString, undefined, { numeric: true });
    });

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full rounded-lg border-collapse">
                <thead>
                    <tr className="bg-gray-100 text-left text-gray-700">
                        {isAdmin && (
                            <th className="p-3 w-12">
                                <input
                                    type="checkbox"
                                    checked={
                                        data.length > 0 &&
                                        data.every((item) =>
                                            selectedItems.includes(item.Id)
                                        )
                                    }
                                    onChange={handleSelectAllOnPage}
                                    className="rounded text-teal-600 focus:ring-teal-500 h-4 w-4 cursor-pointer"
                                />
                            </th>
                        )}
                        {columns.map((column) => (
                            <SortableHeader
                                key={column.field}
                                field={column.field}
                                sortDirection={sortDirection}
                                sortField={sortField}
                                setSortDirection={setSortDirection}
                                setSortField={setSortField}
                            >
                                {column.label}
                            </SortableHeader>
                        ))}
                        <th className="p-3 font-semibold text-center">
                            Details
                        </th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {sortedData.map((item) => (
                        <tr
                            key={item.Id}
                            className="hover:bg-gray-50 transition"
                        >
                            {/* Delete Selection Column */}
                            {isAdmin && (
                                <td className="p-3">
                                    <input
                                        type="checkbox"
                                        checked={selectedItems.includes(
                                            item.Id
                                        )}
                                        onChange={() =>
                                            handleSelectItem(item.Id)
                                        }
                                        className="rounded text-teal-600 focus:ring-teal-500 h-4 w-4 cursor-pointer"
                                    />
                                </td>
                            )}

                            {/* Render Data */}
                            {columns.map((column) =>
                                item[column.field] ? (
                                    <td
                                        key={column.field}
                                        className="p-3 text-gray-800"
                                        style={{
                                            minWidth:
                                                defaultColumnWidths[
                                                    column.field
                                                ] || "auto",
                                            whiteSpace: "normal",
                                        }}
                                    >
                                        {item[column.field]}
                                    </td>
                                ) : (
                                    <td
                                        key={column.field}
                                        className="p-3 text-gray-60 font-medium"
                                    >
                                        NA
                                    </td>
                                )
                            )}

                            <td className="p-3 text-center">
                                <Link
                                    href={`/collection/${item.Id}?returnTo=${encodeURIComponent(
                                        router.asPath // window.location.pathname + window.location.search
                                    )}`}
                                    className="inline-flex items-center justify-center p-2 text-teal-600 hover:text-teal-800 hover:bg-teal-50 rounded-full transition"
                                    title="View details"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-5 w-5"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                        />
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                        />
                                    </svg>
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ResearchTable;
