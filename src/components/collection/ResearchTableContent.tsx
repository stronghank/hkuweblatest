import { ColumnConfig, ResearchData } from "@/types/collection";
import { capitalizeTitle, isAdminUser } from "@/utils/utils";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useState } from "react";
import NoResultsMessage from "./NoResultsMessage";
import config from "@/config";
import HighlightText from "../shared/HighlightText";
import SortableHeader from "./SortableHeader";

interface TableProps {
    data: ResearchData[];
    columns: ColumnConfig[];
    searchTerm: string;
    scores: Record<string, number>;
    filters: Record<string, string>;
    selectedItems: number[];
    handleSelectItem: (id: number) => void;
    handleSelectAllOnPage: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const ResearchTableContent: React.FC<TableProps> = ({
    data,
    columns,
    searchTerm,
    scores,
    filters,
    selectedItems,
    handleSelectAllOnPage,
    handleSelectItem,
}) => {
    const { defaultColumnWidths } = config.ui.pages.collection;

    const router = useRouter();
    const { data: session } = useSession();
    const isAdmin = isAdminUser(session?.user || null);
    const [sortField, setSortField] = useState<keyof ResearchData | null>(null);
    const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

    const sortedData = [...data].sort((a, b) => {
        if (!sortField) return 0;

        const aValue = a[sortField];
        const bValue = b[sortField];

        if (typeof aValue === "string" && typeof bValue === "string") {
            return sortDirection === "asc"
                ? aValue.localeCompare(bValue)
                : bValue.localeCompare(aValue);
        }

        if (typeof aValue === "number" && typeof bValue === "number") {
            return sortDirection === "asc" ? aValue - bValue : bValue - aValue;
        }

        return 0;
    });

    const getHighlights = () => {
        const highlights = [];

        if (searchTerm) {
            highlights.push(searchTerm);
        }

        Object.values(filters).forEach((value) => {
            if (value) {
                highlights.push(value);
            }
        });

        return highlights;
    };

    const shouldShowScores = searchTerm !== "" && scores;

    return data.length === 0 ? (
        <NoResultsMessage />
    ) : (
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
                        {shouldShowScores && (
                            <th className="p-3 font-semibold">Match Score</th>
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
                    {sortedData.map((item, index) => (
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

                            {/* Score Column */}
                            {shouldShowScores && (
                                <td className="p-3 text-gray-800 font-medium">
                                    {scores[item.Id] ? (
                                        <div
                                            className={`inline-flex items-center px-2 py-1 rounded ${
                                                scores[item.Id] < 0.3
                                                    ? "bg-green-50 text-green-700"
                                                    : scores[item.Id] < 0.6
                                                      ? "bg-teal-50 text-teal-700"
                                                      : "bg-yellow-50 text-yellow-700"
                                            }`}
                                        >
                                            <span className="font-semibold">
                                                {/* Convert to percentage relevance for more intuitive display */}
                                                {Math.round(
                                                    (1 - scores[item.Id]) * 100
                                                )}
                                                %
                                            </span>
                                        </div>
                                    ) : (
                                        "N/A"
                                    )}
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
                                        <HighlightText
                                            text={String(item[column.field])}
                                            highlights={getHighlights()}
                                        />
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

export default ResearchTableContent;
