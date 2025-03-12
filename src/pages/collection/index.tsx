import WithAuth from "@/components/WithAuth";
import { useEffect, useState } from "react";
import { Role } from "../api/auth/[...nextauth]";
import { useSession } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { FilterValues, ResearchData } from "@/types/collection";
import SearchBar from "@/components/collection/SearchBar";
import AdvancedFilters from "@/components/collection/AdvancedFilters";
import NoResultsMessage from "@/components/collection/NoResultsMessage";
import ResearchTable from "@/components/collection/ResearchTable";
import Pagination from "@/components/collection/Pagination";
import DeleteModal from "@/components/collection/DeleteModal";
import ActiveFilters from "@/components/collection/ActiveFilters";
import router, { useRouter } from "next/router";

const LibraryCollection: React.FC = () => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const initialSearchTerm = searchParams.get("search") || "";
    const initialPage = searchParams.get("page") || "1";
    const initialFilters: FilterValues = {
        title: searchParams.get("filter_title") || "",
        dataSource: searchParams.get("filter_dataSource") || "",
        journal: searchParams.get("filter_journal") || "",
        year: searchParams.get("filter_year") || "",
        sampleSize: searchParams.get("filter_sampleSize") || "",
        principalInvestigator:
            searchParams.get("filter_principalInvestigator") || "",
        pidDepartment: searchParams.get("filter_pidDepartment") || "",
    };

    const [data, setData] = useState<ResearchData[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [searchTerm, setSearchTerm] = useState<string>(initialSearchTerm);
    const [filters, setFilters] = useState<FilterValues>({
        ...initialFilters,
    });

    // 获取数据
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
                setError(
                    err instanceof Error ? err.message : "An error occurred"
                );
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const removeFilter = (key: keyof FilterValues): void => {
        const newFilters = { ...filters, [key]: "" };
        setFilters(newFilters);
        updateUrlWithState({ filters: newFilters });
    };

    const clearAllFilters = (): void => {
        const emptyFilters = {
            title: "",
            dataSource: "",
            journal: "",
            year: "",
            sampleSize: "",
            principalInvestigator: "",
            pidDepartment: "",
        };
        setSearchTerm("");
        setFilters(emptyFilters);
        updateUrlWithState({ searchTerm: "", filters: emptyFilters, page: 1 });
    };

    const filteredData = data.filter((item) => {
        const includesIgnoreCase = (field: any, searchValue: string) => {
            if (searchValue === "") return true;
            if (field === null || field === undefined) return false;

            const fieldStr =
                typeof field === "number"
                    ? field.toString()
                    : field.toLowerCase();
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
            filters.dataSource
        );
        const matchesJournal = includesIgnoreCase(
            item.Journal,
            filters.journal
        );
        const matchesYear = includesIgnoreCase(item.Year, filters.year);
        const matchesSampleSize = includesIgnoreCase(
            item.SampleSize,
            filters.sampleSize
        );
        const matchesPI = includesIgnoreCase(
            item.PrincipalInvestigator,
            filters.principalInvestigator
        );
        const matchesDepartment = includesIgnoreCase(
            item.PIDepartment,
            filters.pidDepartment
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

    const updateUrlWithState = (newState: {
        searchTerm?: string;
        page?: number;
        filters?: Partial<FilterValues>;
        sortField?: string | null;
        sortDirection?: "asc" | "desc" | null;
    }) => {
        const query: any = { ...router.query };

        // 更新搜索词
        if (newState.searchTerm !== undefined) {
            query.search = newState.searchTerm || null;
        }

        // 更新页码
        if (newState.page !== undefined) {
            query.page = newState.page.toString();
        }

        // 更新排序
        if (newState.sortField !== undefined) {
            query.sortField = newState.sortField || null;
        }

        // 更新排序方向
        if (newState.sortDirection !== undefined) {
            query.sortDirection = newState.sortDirection;
        }

        // 更新过滤器
        if (newState.filters) {
            // 将非空过滤器添加到查询参数
            Object.entries(newState.filters).forEach(([key, value]) => {
                if (value) {
                    query[`filter_${key}`] = value;
                } else {
                    delete query[`filter_${key}`];
                }
            });
        }

        // 移除所有 null 或 undefined 值
        Object.keys(query).forEach((key) => {
            if (query[key] === null || query[key] === undefined) {
                delete query[key];
            }
        });

        // 更新 URL 而不刷新页面
        router.push(
            {
                pathname: "/collection",
                query,
            },
            undefined,
            { shallow: true }
        );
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

    // Component-specific state
    const [currentPage, setCurrentPage] = useState<number>(Number(initialPage));
    const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
    const [selectedItems, setSelectedItems] = useState<number[]>([]);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
    const [isDeleting, setIsDeleting] = useState<boolean>(false);
    const [deleteError, setDeleteError] = useState<string | null>(null);

    const itemsPerPage = 10;

    // Get user session to check role
    const { data: session } = useSession();
    const isAdmin =
        session?.user?.roles.includes(Role.LibraryAdmin) ||
        session?.user?.roles.includes(Role.SystemAdmin) ||
        false;

    // Pagination calculations
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentData = filteredData.slice(
        startIndex,
        startIndex + itemsPerPage
    );

    // 处理搜索框变化
    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newSearchTerm = e.target.value;
        setSearchTerm(newSearchTerm);
        updateUrlWithState({ searchTerm: newSearchTerm, page: 1 });
    };

    // 处理页码变化
    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
            updateUrlWithState({ page });
        } else {
            setCurrentPage(1);
        }
    };

    const handlePageInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        if (/^[1-9]\d*$/.test(value)) {
            setCurrentPage(Number(value));
        } else {
            setCurrentPage(1);
        }
        if (Number(value) > totalPages) {
            setCurrentPage(totalPages);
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

    // Delete operation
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

    return (
        <div className="mx-auto bg-gray-50 min-h-screen py-8 px-8 sm:px-6 lg:px-8">
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-800 mb-2">
                    Library Collection
                </h1>
                <p className="text-gray-600">
                    Browse and search through our research database
                </p>
            </div>

            {/* Search Section */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
                <div className="mb-4">
                    <SearchBar
                        searchTerm={searchTerm}
                        onSearchChange={handleSearchChange}
                    />
                </div>

                <AdvancedFilters
                    filters={filters}
                    setFilters={(newFilters) => {
                        if (typeof newFilters === "function") {
                            const updatedFilters = newFilters(filters);
                            setFilters(updatedFilters);
                            updateUrlWithState({ filters: updatedFilters });
                        } else {
                            setFilters(newFilters);
                            updateUrlWithState({ filters: newFilters });
                        }
                    }}
                    showAdvanced={showAdvanced}
                    setShowAdvanced={setShowAdvanced}
                />
            </div>

            {/* Results Section */}
            <div className="bg-white rounded-xl shadow-md p-6">
                <div className="mb-4 flex justify-between items-center">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Results
                    </h2>
                    <div className="flex items-center">
                        <span className="text-gray-500 text-sm mr-4">
                            {filteredData.length}{" "}
                            {filteredData.length === 1 ? "entry" : "entries"}{" "}
                            found
                        </span>

                        {/* Delete Button for admins */}
                        {isAdmin && selectedItems.length > 0 && (
                            <button
                                onClick={() => setIsDeleteModalOpen(true)}
                                className="ml-2 bg-red-600 hover:bg-red-700 text-white py-1 px-3 rounded-md text-sm flex items-center"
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
                                Delete Selected ({selectedItems.length})
                            </button>
                        )}
                    </div>
                </div>

                {error && (
                    <div className="p-4 mb-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
                        Error: {error}
                    </div>
                )}

                {loading ? (
                    <div className="flex justify-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500"></div>
                    </div>
                ) : filteredData.length === 0 ? (
                    <NoResultsMessage
                        filters={filters}
                        removeFilter={removeFilter}
                        clearAllFilters={clearAllFilters}
                    />
                ) : (
                    <>
                        <ActiveFilters
                            filters={filters}
                            removeFilter={removeFilter}
                            clearAllFilters={clearAllFilters}
                        />

                        <ResearchTable
                            data={currentData}
                            selectedItems={selectedItems}
                            handleSelectItem={handleSelectItem}
                            handleSelectAllOnPage={handleSelectAllOnPage}
                            isAdmin={isAdmin}
                        />

                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            startIndex={startIndex}
                            itemsPerPage={itemsPerPage}
                            totalItems={filteredData.length}
                            handlePageChange={handlePageChange}
                            handlePageInputChange={handlePageInputChange}
                        />
                    </>
                )}
            </div>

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

export default WithAuth(LibraryCollection, [
    Role.LibraryAdmin,
    Role.SystemAdmin,
]);
