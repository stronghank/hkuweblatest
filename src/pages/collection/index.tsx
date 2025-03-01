import WithAuth from "@/components/WithAuth";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Role } from "../api/auth/[...nextauth]";
import { capitalizeTitle } from "@/utils/utils";
import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useSearchParams } from "next/navigation";
import _ from "lodash";

interface ResearchData {
  Id: number;
  Title: string;
  Journal: string;
  DataSource: string;
  Year: number;
  SampleSize: string;
  PrincipalInvestigator: string;
  PIDepartment: string;
  DOI: string;
}

const LibraryCollection: React.FC = () => {
  const searchParams = useSearchParams();
  const [data, setData] = useState<ResearchData[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 10;
  const [searchTerm, setSearchTerm] = useState<string>(
    searchParams.get("search") || ""
  );
  const [filters, setFilters] = useState({
    title: "",
    dataSource: "",
    journal: "",
    year: "",
    sampleSize: "",
    principalInvestigator: "",
    pidDepartment: "",
  });
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
  // New state for selected items and deletion
  const [selectedItems, setSelectedItems] = useState<number[]>([]);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  // Get user session to check role
  const { data: session } = useSession();
  const isAdmin =
    session?.user?.roles.includes(Role.LibraryAdmin) ||
    session?.user?.roles.includes(Role.SystemAdmin);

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
        setError(err instanceof Error ? err.message : "An error occurred");
      }
    };
    fetchData();
  }, []);

  const hasActiveFilters = () => {
    return Object.values(filters).some((value) => value !== "");
  }

  const removeFilter = (key: keyof typeof filters) => {
    setFilters((prev) => ({ ...prev, [key]: "" }));
    setCurrentPage(1);
  }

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
      filters.dataSource
    );
    const matchesJournal = includesIgnoreCase(item.Journal, filters.journal);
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

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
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
    if (currentPage >= totalPages) {
      setCurrentPage(1);
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  // Handle checkbox selection
  const handleSelectItem = (id: number) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  // Select all visible items on current page
  const handleSelectAllOnPage = () => {
    const currentIds = currentData.map((item) => item.Id);

    if (currentIds.every((id) => selectedItems.includes(id))) {
      // If all are selected, deselect all
      setSelectedItems((prev) => prev.filter((id) => !currentIds.includes(id)));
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

  // Delete selected items
  const handleDeleteSelected = async () => {
    if (selectedItems.length === 0) return;

    setIsDeleting(true);
    setDeleteError(null);

    try {
      const subPath = process.env.NEXT_PUBLIC_SUB_PATH;
      const response = await fetch(`${subPath}/api/collection/batch-delete`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ids: selectedItems }),
      });

      if (!response.ok) {
        throw new Error("Failed to delete selected items");
      }

      // Remove deleted items from the data
      setData((prev) =>
        prev.filter((item) => !selectedItems.includes(item.Id))
      );
      setSelectedItems([]);
      setIsDeleteModalOpen(false);
    } catch (err) {
      setDeleteError(
        err instanceof Error ? err.message : "An error occurred during deletion"
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="mx-auto bg-gray-50 min-h-screen p-8">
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
          <div className="relative">
            <input
              type="text"
              placeholder="Search datasets by keyword, PI, or department..."
              className="w-full py-4 pl-12 pr-16 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent shadow-sm text-gray-700"
              value={searchTerm}
              onChange={handleSearchChange}
            />
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-teal-600 hover:bg-teal-700 text-white font-medium py-2 px-6 rounded-full transition duration-300 shadow-sm">
              Search
            </button>
          </div>
        </div>

        {/* Advanced Filter Toggle */}
        <div className="flex items-center justify-end">
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center text-teal-600 hover:text-teal-800 transition-colors"
          >
            <span className="mr-2">
              {showAdvanced ? "Hide" : "Show"} Advanced Filters
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={`h-5 w-5 transform transition-transform ${showAdvanced ? "rotate-180" : ""}`}
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 011.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>

        {/* Advanced Filters */}
        {showAdvanced && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-700 mb-3">
              Advanced Filters
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex flex-col">
                <label className="mb-1 text-sm text-gray-600">Title</label>
                <input
                  type="text"
                  placeholder="Filter by title"
                  value={filters.title}
                  onChange={(e) =>
                    setFilters({ ...filters, title: e.target.value })
                  }
                  className="rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>
              <div className="flex flex-col">
                <label className="mb-1 text-sm text-gray-600">Journal</label>
                <input
                  type="text"
                  placeholder="Filter by journal"
                  value={filters.journal}
                  onChange={(e) =>
                    setFilters({ ...filters, journal: e.target.value })
                  }
                  className="rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>
              <div className="flex flex-col">
                <label className="mb-1 text-sm text-gray-600">Year</label>
                <input
                  type="text"
                  placeholder="Filter by year"
                  value={filters.year}
                  onChange={(e) =>
                    setFilters({ ...filters, year: e.target.value })
                  }
                  className="rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>
              <div className="flex flex-col">
                <label className="mb-1 text-sm text-gray-600">
                  Data Source
                </label>
                <input
                  type="text"
                  placeholder="Filter by data source"
                  value={filters.dataSource}
                  onChange={(e) =>
                    setFilters({ ...filters, dataSource: e.target.value })
                  }
                  className="rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>
              <div className="flex flex-col">
                <label className="mb-1 text-sm text-gray-600">
                  Principal Investigator
                </label>
                <input
                  type="text"
                  placeholder="Filter by PI name"
                  value={filters.principalInvestigator}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      principalInvestigator: e.target.value,
                    })
                  }
                  className="rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>
              <div className="flex flex-col">
                <label className="mb-1 text-sm text-gray-600">
                  PI Department
                </label>
                <input
                  type="text"
                  placeholder="Filter by department"
                  value={filters.pidDepartment}
                  onChange={(e) =>
                    setFilters({ ...filters, pidDepartment: e.target.value })
                  }
                  className="rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results Section */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="mb-4 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">Results</h2>
          <div className="flex items-center">
            <span className="text-gray-500 text-sm mr-4">
              {filteredData.length}{" "}
              {filteredData.length === 1 ? "entry" : "entries"} found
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

        {filteredData.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="mt-4 text-lg text-gray-500">
              No results match your search criteria.
            </p>
            {
              hasActiveFilters() &&
                <div className="mt-4 flex flex-wrap gap-4 px-4">
                  {Object.entries(filters).map(([key, value]) => {
                    if (!value) return null;
                    return (
                      <div key={key} className="flex items-center bg-teal-50 border border-teal-200 rounded-full px-3 py-1 text-sm text-teal-800">
                        <span className="mr-1 font-medium capitalize">{key}:</span>
                        <span>{value}</span>
                        <button
                          onClick={() => removeFilter(key as keyof typeof filters)}
                          className="ml-2 text-teal-600 hover:text-teal-800"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </div>
                    );
                  })}
                </div>   
            }
            <button
              onClick={() => {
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
              }}
              className="mt-2 text-teal-600 hover:text-teal-800"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="min-w-full rounded-lg border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-left text-gray-700">
                    {isAdmin && (
                      <th className="p-3 w-12">
                        <input
                          type="checkbox"
                          checked={
                            currentData.length > 0 &&
                            currentData.every((item) =>
                              selectedItems.includes(item.Id)
                            )
                          }
                          onChange={handleSelectAllOnPage}
                          className="rounded text-teal-600 focus:ring-teal-500 h-4 w-4 cursor-pointer"
                        />
                      </th>
                    )}
                    <th className="p-3 font-semibold">Title</th>
                    <th className="p-3 font-semibold">Journal</th>
                    <th className="p-3 font-semibold">Year</th>
                    <th className="p-3 font-semibold">
                      Principal Investigator
                    </th>
                    <th className="p-3 font-semibold">PI Department</th>
                    <th className="p-3 font-semibold text-center">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {currentData.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition">
                      {isAdmin && (
                        <td className="p-3">
                          <input
                            type="checkbox"
                            checked={selectedItems.includes(item.Id)}
                            onChange={() => handleSelectItem(item.Id)}
                            className="rounded text-teal-600 focus:ring-teal-500 h-4 w-4 cursor-pointer"
                          />
                        </td>
                      )}
                      <td className="p-3 text-gray-800">
                        {capitalizeTitle(item.Title)}
                      </td>
                      <td className="p-3 text-gray-800">{item.Journal}</td>
                      <td className="p-3 text-gray-800">{item.Year}</td>
                      <td className="p-3 text-gray-800">
                        {item.PrincipalInvestigator}
                      </td>
                      <td className="p-3 text-gray-800">{item.PIDepartment}</td>
                      <td className="p-3 text-center">
                        <Link
                          href={`/collection/${item.Id}`}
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

            {/* Pagination */}
            <div className="mt-6 flex items-center justify-between">
              <div className="text-sm text-gray-600">
                Showing <span className="font-medium">{startIndex + 1}</span> to{" "}
                <span className="font-medium">
                  {Math.min(startIndex + itemsPerPage, filteredData.length)}
                </span>{" "}
                of <span className="font-medium">{filteredData.length}</span>{" "}
                results
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handlePageChange(1)}
                  disabled={currentPage === 1}
                  className={`rounded-md p-2 ${currentPage === 1 ? "text-gray-400" : "text-gray-700 hover:bg-gray-100"}`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M15.707 15.707a1 1 0 01-1.414 0l-5-5a1 1 0 010-1.414l5-5a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 010 1.414zm-6 0a1 1 0 01-1.414 0l-5-5a1 1 0 010-1.414l5-5a1 1 0 011.414 1.414L5.414 10l4.293 4.293a1 1 0 010 1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>

                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`rounded-md p-2 ${currentPage === 1 ? "text-gray-400" : "text-gray-700 hover:bg-gray-100"}`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>

                <div className="flex items-center">
                  <input
                    type="number"
                    value={currentPage}
                    onChange={handlePageInputChange}
                    className="w-12 h-8 rounded-md border border-gray-300 text-center focus:outline-none focus:ring-1 focus:ring-teal-500"
                    min="1"
                    max={totalPages}
                  />
                  <span className="mx-2 text-gray-600">of {totalPages}</span>
                </div>

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`rounded-md p-2 ${currentPage === totalPages ? "text-gray-400" : "text-gray-700 hover:bg-gray-100"}`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>

                <button
                  onClick={() => handlePageChange(totalPages)}
                  disabled={currentPage === totalPages}
                  className={`rounded-md p-2 ${currentPage === totalPages ? "text-gray-400" : "text-gray-700 hover:bg-gray-100"}`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10.293 15.707a1 1 0 010-1.414L14.586 10l-4.293-4.293a1 1 0 111.414-1.414l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0z"
                      clipRule="evenodd"
                    />
                    <path
                      fillRule="evenodd"
                      d="M4.293 15.707a1 1 0 010-1.414L8.586 10 4.293 5.707a1 1 0 011.414-1.414l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Confirm Deletion
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete {selectedItems.length} selected{" "}
              {selectedItems.length === 1 ? "item" : "items"}? This action
              cannot be undone.
            </p>

            {deleteError && (
              <div className="p-3 mb-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                {deleteError}
              </div>
            )}

            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setIsDeleteModalOpen(false)}
                className="px-4 py-2 text-gray-700 bg-gray-200 hover:bg-gray-300 rounded-md transition"
                disabled={isDeleting}
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteSelected}
                className="px-4 py-2 text-white bg-red-600 hover:bg-red-700 rounded-md transition flex items-center"
                disabled={isDeleting}
              >
                {isDeleting ? (
                  <>
                    <svg
                      className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Deleting...
                  </>
                ) : (
                  "Delete"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WithAuth(LibraryCollection, [
  Role.LibraryAdmin,
  Role.SystemAdmin,
]);
