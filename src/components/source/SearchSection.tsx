import { PaperSummary, SearchForm, ViewState } from "@/types/source";
import { eSearch } from "@/utils/eSearch";
import { eSummary } from "@/utils/eSummary";
import { useState } from "react";
import { toast } from "react-toastify";

interface SearchSectionProps {
    searchForm: SearchForm;
    setSearchForm: React.Dispatch<React.SetStateAction<SearchForm>>;
    setSearchResults: (results: PaperSummary[]) => void;
    onResultsReady: () => void;
}

const SearchSection = ({
    searchForm,
    setSearchForm,
    setSearchResults,
    onResultsReady,
}: SearchSectionProps) => {
    const [isSearching, setIsSearching] = useState(false);

    // Handle search form changes
    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setSearchForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Handle search submission
    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSearching(true);
        setSearchResults([]);

        try {
            // Convert year to number if available
            const searchParams = {
                title: searchForm.title,
                journal: searchForm.journal,
                year: searchForm.year ? parseInt(searchForm.year) : undefined,
            };

            const searchResult = await eSearch(searchParams);

            if (
                searchResult &&
                searchResult.idlist &&
                searchResult.idlist.length > 0
            ) {
                const ids = searchResult.idlist;
                const summaryResults = await eSummary({
                    ids: ids,
                });

                if (summaryResults) {
                    const papers = Object.values(summaryResults);
                    setSearchResults(papers as PaperSummary[]);
                    onResultsReady();
                } else {
                    toast.warn(
                        "No detailed information found for the search results."
                    );
                }
            } else {
                toast.warn("No papers found matching your search criteria.");
            }
        } catch (error) {
            console.error("Error during search:", error);
            toast.error("Error searching for papers. Please try again.");
        } finally {
            setIsSearching(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            e.preventDefault(); // Prevent form submission on Enter key
            handleSearch(e); // Call the search function
        }
    };

    return (
        <div className="bg-white shadow mb-8 rounded-lg overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-200">
                <h2 className="text-lg font-medium text-gray-800">
                    Search for Papers
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    Enter basic information to find papers
                </p>
            </div>
            {/* Search for papers form */}
            <form onSubmit={handleSearch} className="px-6 py-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Title */}
                    <div className="md:col-span-2">
                        <label
                            htmlFor="searchTitle"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Title <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="searchTitle"
                            name="title"
                            value={searchForm.title}
                            onChange={handleSearchChange}
                            onKeyDown={handleKeyDown}
                            className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                            placeholder="Enter paper title"
                            required
                        />
                    </div>

                    {/* Journal */}
                    <div>
                        <label
                            htmlFor="searchJournal"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Journal
                        </label>
                        <input
                            type="text"
                            id="searchJournal"
                            name="journal"
                            value={searchForm.journal}
                            onChange={handleSearchChange}
                            onKeyDown={handleKeyDown}
                            className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                            placeholder="Journal name"
                        />
                    </div>

                    {/* Year */}
                    <div>
                        <label
                            htmlFor="searchYear"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Year
                        </label>
                        <input
                            type="text"
                            id="searchYear"
                            name="year"
                            value={searchForm.year}
                            onChange={handleSearchChange}
                            onKeyDown={handleKeyDown}
                            className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                            placeholder="YYYY"
                            pattern="\d{4}"
                            title="Please enter a valid year (YYYY)"
                        />
                    </div>
                </div>

                <div className="my-6 flex justify-center">
                    <button
                        type="submit"
                        disabled={isSearching}
                        className="inline-flex items-center justify-center px-8 py-3 bg-teal-600 hover:bg-teal-700 rounded-md text-white font-medium shadow-sm transition-colors disabled:bg-teal-400"
                    >
                        {isSearching ? (
                            <span>Searching...</span>
                        ) : (
                            <span>Search Papers</span>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default SearchSection;
