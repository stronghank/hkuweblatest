import WithAuth from "@/components/shared/WithAuth";
import { useEffect, useState } from "react";
import { Role } from "../api/auth/[...nextauth]";
import { useSearchParams } from "next/navigation";
import { ColumnConfig } from "@/types/collection";
import SearchBar from "@/components/collection/SearchBar";
import AdvancedFilters from "@/components/collection/AdvancedFilters";
import ResearchTable from "@/components/collection/ResearchTable";
import { useRouter } from "next/router";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import PageHeader from "@/components/shared/PageHeader";
import { useDebounce } from "@/hooks/useDebounce";

const LibraryCollection: React.FC = () => {
    // default columns
    const defaultColumns: ColumnConfig[] = [
        { field: "Title", label: "Title", visible: true },
        { field: "Journal", label: "Journal", visible: false },
        { field: "SampleSize", label: "Sample Size", visible: true },
        { field: "Population", label: "Population", visible: true },
        { field: "Year", label: "Year", visible: true },
        {
            field: "PrincipalInvestigator",
            label: "Principal Investigator",
            visible: true,
        },
        { field: "PIDepartment", label: "PI Department", visible: false },
        { field: "DataSource", label: "Data Source", visible: false },
    ];

    const [columns, setColumns] = useLocalStorage<ColumnConfig[]>(
        "library-collection-columns",
        defaultColumns
    );

    const [urlState, setUrlState] = useState({
        searchTerm: "",
        filters: {},
        page: 1,
    });

    const router = useRouter();
    const visibleColumns = columns.filter((col) => col.visible === true);
    const searchParams = useSearchParams();
    const [searchTerm, setSearchTerm] = useState<string>(
        searchParams.get("search") || ""
    );

    const debouncedSearchTerm = useDebounce(searchTerm, 500);

    // Initializing filters from URL
    const createInitialFilters = () => {
        const initialFilters: Record<string, string> = {};

        visibleColumns.forEach((column) => {
            const fieldName = column.field;
            initialFilters[fieldName] =
                searchParams.get(`filter_${fieldName}`) || "";
        });

        return initialFilters;
    };

    const [filters, setFilters] = useState(createInitialFilters());

    useEffect(() => {
        setFilters((prev) => {
            const newFilters: Record<string, string> = {};

            visibleColumns.forEach((column) => {
                const fieldName = column.field;
                newFilters[fieldName] = prev[fieldName] || "";
            });

            return newFilters;
        });
    }, []);

    const onFilterChange = (name: string, value: string) => {
        setFilters((prev) => ({ ...prev, [name]: value }));
        setUrlState((prev) => ({
            ...prev,
            filters: { ...prev.filters, [name]: value },
        }));
    };

    // Updating URL with new state
    const updateUrlWithState = (newState: {
        searchTerm?: string;
        page?: number;
        filters?: Record<string, string>;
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

    // handle searchbar change
    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newSearchTerm = e.target.value;
        setSearchTerm(newSearchTerm);
    };

    // listen to change of debouncedSearchTerm and update URL
    useEffect(() => {
        setUrlState((prev) => ({ ...prev, searchTerm: debouncedSearchTerm }));
    }, [debouncedSearchTerm]);

    // listen to change of urlState and update URL
    useEffect(() => {
        updateUrlWithState(urlState);
    }, [urlState]);

    const handleColumnChange = (updatedColumns: ColumnConfig[]) => {
        setColumns(updatedColumns);
    };

    return (
        <div className="mx-auto bg-gray-50 min-h-screen py-8 px-8 sm:px-6 lg:px-8">
            {/* Page Header */}
            <PageHeader
                title="Library Collection"
                subtitle="Browse and search through our research database"
            />

            {/* Search Section */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
                <SearchBar
                    searchTerm={searchTerm}
                    onSearchChange={handleSearchChange}
                    className="mb-4"
                />

                <AdvancedFilters
                    columns={visibleColumns} // 传递可见列
                    // columns={columns} // 传递所有列
                    filters={filters}
                    onFilterChange={onFilterChange}
                />
            </div>

            {/* Results Section */}
            <ResearchTable
                searchTerm={debouncedSearchTerm}
                columns={columns}
                setColumns={setColumns}
                setSearchTerm={setSearchTerm}
                filters={filters}
                onFilterChange={onFilterChange}
                handleColumnChange={handleColumnChange}
            />
        </div>
    );
};

export default WithAuth(LibraryCollection, [
    Role.LibraryAdmin,
    Role.SystemAdmin,
]);
