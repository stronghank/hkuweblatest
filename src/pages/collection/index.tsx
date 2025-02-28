import WithAuth from "@/components/WithAuth";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Role } from "../api/auth/[...nextauth]";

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
  const [data, setData] = useState<ResearchData[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 10;
  const [searchTerm, setSearchTerm] = useState<string>("");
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

  const filteredData = data.filter((item) => {
    return (
      (item.Title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.DataSource &&
          item.DataSource.toLowerCase().includes(searchTerm.toLowerCase())) ||
        item.Journal.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.Year && item.Year.toString().includes(searchTerm)) ||
        (item.SampleSize &&
          item.SampleSize.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (item.PrincipalInvestigator &&
          item.PrincipalInvestigator.toLowerCase().includes(
            searchTerm.toLowerCase()
          )) ||
        item.PIDepartment.toLowerCase().includes(searchTerm.toLowerCase()) ||
        searchTerm === "") &&
      (item.Title.toLowerCase().includes(filters.title.toLowerCase()) ||
        filters.title === "") &&
      ((item.DataSource &&
        item.DataSource.toLowerCase().includes(
          filters.dataSource.toLowerCase()
        )) ||
        filters.dataSource === "") &&
      (item.Journal.toLowerCase().includes(filters.journal.toLowerCase()) ||
        filters.journal === "") &&
      ((item.Year && item.Year.toString().includes(filters.year)) ||
        filters.year === "") &&
      ((item.SampleSize &&
        item.SampleSize.toLowerCase().includes(
          filters.sampleSize.toLowerCase()
        )) ||
        filters.sampleSize === "") &&
      ((item.PrincipalInvestigator &&
        item.PrincipalInvestigator.toLowerCase().includes(
          filters.principalInvestigator.toLowerCase()
        )) ||
        filters.principalInvestigator === "") &&
      (item.PIDepartment.toLowerCase().includes(
        filters.pidDepartment.toLowerCase()
      ) ||
        filters.pidDepartment === "")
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

  return (
    <div className="mx-auto bg-gray-50 min-h-screen p-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Library Collection</h1>
        <p className="text-gray-600">Browse and search through our research database</p>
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
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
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
            <span className="mr-2">{showAdvanced ? 'Hide' : 'Show'} Advanced Filters</span>
            <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 transform transition-transform ${showAdvanced ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 011.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        {/* Advanced Filters */}
        {showAdvanced && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-700 mb-3">Advanced Filters</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex flex-col">
                <label className="mb-1 text-sm text-gray-600">Title</label>
                <input
                  type="text"
                  placeholder="Filter by title"
                  value={filters.title}
                  onChange={(e) => setFilters({ ...filters, title: e.target.value })}
                  className="rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>
              <div className="flex flex-col">
                <label className="mb-1 text-sm text-gray-600">Journal</label>
                <input
                  type="text"
                  placeholder="Filter by journal"
                  value={filters.journal}
                  onChange={(e) => setFilters({ ...filters, journal: e.target.value })}
                  className="rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>
              <div className="flex flex-col">
                <label className="mb-1 text-sm text-gray-600">Year</label>
                <input
                  type="text"
                  placeholder="Filter by year"
                  value={filters.year}
                  onChange={(e) => setFilters({ ...filters, year: e.target.value })}
                  className="rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>
              <div className="flex flex-col">
                <label className="mb-1 text-sm text-gray-600">Data Source</label>
                <input
                  type="text"
                  placeholder="Filter by data source"
                  value={filters.dataSource}
                  onChange={(e) => setFilters({ ...filters, dataSource: e.target.value })}
                  className="rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>
              <div className="flex flex-col">
                <label className="mb-1 text-sm text-gray-600">Principal Investigator</label>
                <input
                  type="text"
                  placeholder="Filter by PI name"
                  value={filters.principalInvestigator}
                  onChange={(e) => setFilters({ ...filters, principalInvestigator: e.target.value })}
                  className="rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>
              <div className="flex flex-col">
                <label className="mb-1 text-sm text-gray-600">PI Department</label>
                <input
                  type="text"
                  placeholder="Filter by department"
                  value={filters.pidDepartment}
                  onChange={(e) => setFilters({ ...filters, pidDepartment: e.target.value })}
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
          <span className="text-gray-500 text-sm">
            {filteredData.length} {filteredData.length === 1 ? 'entry' : 'entries'} found
          </span>
        </div>

        {error && (
          <div className="p-4 mb-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
            Error: {error}
          </div>
        )}

        {filteredData.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="mt-4 text-lg text-gray-500">No results match your search criteria.</p>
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
                    <th className="p-3 font-semibold">Title</th>
                    <th className="p-3 font-semibold">Journal</th>
                    <th className="p-3 font-semibold">Year</th>
                    <th className="p-3 font-semibold">Principal Investigator</th>
                    <th className="p-3 font-semibold">PI Department</th>
                    <th className="p-3 font-semibold text-center">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {currentData.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition">
                      <td className="p-3 text-gray-800">
                        {item.Title.charAt(0).toUpperCase() + item.Title.slice(1).toLowerCase()}
                      </td>
                      <td className="p-3 text-gray-800">{item.Journal}</td>
                      <td className="p-3 text-gray-800">{item.Year}</td>
                      <td className="p-3 text-gray-800">{item.PrincipalInvestigator}</td>
                      <td className="p-3 text-gray-800">{item.PIDepartment}</td>
                      <td className="p-3 text-center">
                        <Link
                          href={`/collection/${item.Id}`}
                          className="inline-flex items-center justify-center p-2 text-teal-600 hover:text-teal-800 hover:bg-teal-50 rounded-full transition"
                          title="View details"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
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
                </span> of{" "}
                <span className="font-medium">{filteredData.length}</span> results
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handlePageChange(1)}
                  disabled={currentPage === 1}
                  className={`rounded-md p-2 ${currentPage === 1 ? "text-gray-400" : "text-gray-700 hover:bg-gray-100"}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M15.707 15.707a1 1 0 01-1.414 0l-5-5a1 1 0 010-1.414l5-5a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 010 1.414zm-6 0a1 1 0 01-1.414 0l-5-5a1 1 0 010-1.414l5-5a1 1 0 011.414 1.414L5.414 10l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                  </svg>
                </button>
                
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`rounded-md p-2 ${currentPage === 1 ? "text-gray-400" : "text-gray-700 hover:bg-gray-100"}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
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
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
                
                <button
                  onClick={() => handlePageChange(totalPages)}
                  disabled={currentPage === totalPages}
                  className={`rounded-md p-2 ${currentPage === totalPages ? "text-gray-400" : "text-gray-700 hover:bg-gray-100"}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 15.707a1 1 0 010-1.414L14.586 10l-4.293-4.293a1 1 0 111.414-1.414l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    <path fillRule="evenodd" d="M4.293 15.707a1 1 0 010-1.414L8.586 10 4.293 5.707a1 1 0 011.414-1.414l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default WithAuth(LibraryCollection, [Role.LibraryAdmin, Role.SystemAdmin]);
