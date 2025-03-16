import WithAuth from "@/components/shared/WithAuth";
import { Role } from "../api/auth/[...nextauth]";
import "react-toastify/dist/ReactToastify.css";

import React, { useState } from "react";
import { ToastContainer } from "react-toastify";
import { PaperSummary, SearchForm, ViewState, FormData } from "@/types/source";
import SearchSection from "@/components/source/SearchSection";
import SearchResults from "@/components/source/SearchResults";
import FormSection from "@/components/source/FormSection";

const SourceManagement = () => {
    // Form Data
    const [data, setData] = useState<FormData>({
        index: "",
        journal: "",
        title: "",
        year: "",
        abstract: "",
        principalInvestigator: "",
        piDepartment: "",
        piRemarks: "",
        dataSource: "",
        population: "",
        sampleSize: "",
        remark: "",
        doi: "",
        authorName: "",
        authorEmail: "",
        authorsList: [],
    });

    // Search Form
    const [searchForm, setSearchForm] = useState<SearchForm>({
        title: "",
        journal: "",
        year: "",
    });
    const [searchResults, setSearchResults] = useState<PaperSummary[]>([]);
    const [currentView, setCurrentView] = useState<ViewState>("search");
    const [isLoadingPaper, setIsLoadingPaper] = useState(false);

    // switch view section
    const navigateTo = (view: ViewState) => {
        setCurrentView(view);
    };

    return (
        <div className="mx-auto bg-gray-50 min-h-screen py-8 px-6 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-800 mb-2">
                    Add Research Data
                </h1>
                <p className="text-gray-600">
                    Submit new research data to the database
                </p>
            </div>

            {/* Search Section */}
            {currentView === "search" && (
                <SearchSection
                    searchForm={searchForm}
                    setSearchForm={setSearchForm}
                    setSearchResults={setSearchResults}
                    onResultsReady={() => navigateTo("results")}
                />
            )}

            {/* Search Results */}
            {currentView === "results" && (
                <SearchResults
                    isLoadingPaper={isLoadingPaper}
                    setIsLoadingPaper={setIsLoadingPaper}
                    setData={setData}
                    searchResults={searchResults}
                    goBackToSearch={() => navigateTo("search")}
                    onPaperSelected={() => navigateTo("form")}
                />
            )}

            {/* Loading overlay for the whole page when loading a paper */}
            {isLoadingPaper && (
                <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-lg shadow-xl flex flex-col items-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500 mb-4"></div>
                        <h3 className="text-lg font-medium text-gray-800">
                            Loading Paper Details
                        </h3>
                        <p className="text-gray-600 mt-2">
                            Retrieving and analyzing the paper information...
                        </p>
                    </div>
                </div>
            )}

            {/* Main Form */}
            {currentView === "form" && (
                <FormSection
                    data={data}
                    setData={setData}
                    goBackToSearch={() => navigateTo("search")}
                />
            )}

            <ToastContainer />
        </div>
    );
};

export default WithAuth(SourceManagement, [
    Role.LibraryAdmin,
    Role.SystemAdmin,
]);
