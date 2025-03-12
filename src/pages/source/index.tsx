import WithAuth from "@/components/WithAuth";
import { Role } from "../api/auth/[...nextauth]";
import "react-toastify/dist/ReactToastify.css";

import React, { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { useRouter } from "next/router";

import { eSearch } from "@/utils/eSearch";
import { eSummary } from "@/utils/eSummary";
import { eFetch } from "@/utils/eFetch";
import Button from "@/components/Button";

// Define the type for authors
interface Author {
    name: string;
    email: string;
}

// Define the type for the form data
interface FormData {
    index: string;
    journal: string;
    title: string;
    year: string;
    abstract: string;
    principalInvestigator: string;
    piDepartment: string;
    piRemarks: string;
    dataSource: string;
    population: string;
    sampleSize: string;
    remark: string;
    doi: string;
    authorName: string;
    authorEmail: string;
    authorsList: Author[];
}

// Define the type for search form
interface SearchForm {
    title: string;
    journal: string;
    year: string;
}

// Define the type for paper summary
interface PaperSummary {
    uid: string;
    title: string;
    pubdate: string;
    journal: string;
    authors: string[];
    doi: string;
    [key: string]: any;
}

interface Department {
    Id: number;
    Name: string;
    ShortName: string;
}

const SourceManagement = () => {
    const [departments, setDepartments] = useState<Department[]>([]);
    const router = useRouter();

    // New state variables for search functionality
    const [searchForm, setSearchForm] = useState<SearchForm>({
        title: "",
        journal: "",
        year: "",
    });
    const [isSearching, setIsSearching] = useState(false);
    const [searchResults, setSearchResults] = useState<PaperSummary[]>([]);
    const [selectedPaperId, setSelectedPaperId] = useState<string | null>(null);
    const [showSearchSection, setShowSearchSection] = useState(true);
    const [showResultsSection, setShowResultsSection] = useState(false);
    const [showFormSection, setShowFormSection] = useState(false);
    const [isLoadingPaper, setIsLoadingPaper] = useState(false);

    // 获取部门列表
    useEffect(() => {
        const fetchDepartments = async () => {
            try {
                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_SUB_PATH}/api/department`
                ); // Adjust the API endpoint as needed
                if (!response.ok) {
                    throw new Error("Network response was not ok");
                }
                const data: Department[] = await response.json();
                setDepartments(data);
            } catch (error) {
                console.error("Error fetching departments:", error);
            }
        };

        fetchDepartments();
    }, []);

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
                searchResult.esearchresult &&
                searchResult.esearchresult.idlist &&
                searchResult.esearchresult.idlist.length > 0
            ) {
                const ids = searchResult.esearchresult.idlist;
                const summaryResults = await eSummary({
                    ids: ids,
                });

                if (summaryResults) {
                    const papers = Object.values(summaryResults);
                    setSearchResults(papers as PaperSummary[]);
                    setShowResultsSection(true);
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

    // Handle paper selection
    const handleSelectPaper = async (paperId: string) => {
        setSelectedPaperId(paperId);
        setIsLoadingPaper(true); // Start loading

        try {
            // Get the paper details from eFetch
            const paperDetails = await eFetch({
                ids: [paperId],
            });

            // Find the paper in search results
            const selectedPaper = searchResults.find(
                (paper) => paper.uid === paperId
            );

            if (selectedPaper && paperDetails) {
                // Extract information from abstract if available
                let extractResult = null;
                if (paperDetails[paperId]) {
                    let abstract = paperDetails[paperId];

                    const response = await fetch(
                        `${process.env.NEXT_PUBLIC_SUB_PATH}/api/extract`,
                        {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                            },
                            body: JSON.stringify({
                                text: abstract,
                            }),
                        }
                    );

                    if (response.ok) {
                        extractResult = await response.json();
                        console.log("Extraction result:", extractResult);
                    } else {
                        console.error(
                            "Failed to extract information from abstract"
                        );
                    }
                }

                const { sampleSize, population, dataSource } =
                    extractResult || {};

                // Update form data with paper details
                setData((prevData) => ({
                    ...prevData,
                    title: selectedPaper.title || "",
                    journal: selectedPaper.journal || "",
                    year: selectedPaper.pubdate
                        ? selectedPaper.pubdate.substring(0, 4)
                        : "",
                    doi: selectedPaper.doi || "",
                    abstract: paperDetails[paperId] || "",
                    authorsList: selectedPaper.authors
                        ? selectedPaper.authors.map((author) => ({
                              name: author,
                              email: "",
                          }))
                        : [],
                    principalInvestigator: selectedPaper.principalInvestigator,
                    sampleSize: sampleSize || "",
                    population: population || "",
                    dataSource: dataSource || "",
                }));

                // Hide search and results sections, show form
                setShowSearchSection(false);
                setShowResultsSection(false);
                setShowFormSection(true);

                toast.success("Paper details loaded successfully.");
            }
        } catch (error) {
            console.error("Error fetching paper details:", error);
            toast.error("Error loading paper details. Please try again.");
        } finally {
            setIsLoadingPaper(false); // Stop loading regardless of outcome
        }
    };

    // Function to go back to search
    const goBackToSearch = () => {
        setShowSearchSection(true);
        setShowResultsSection(false);
        setShowFormSection(false);
    };

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        const { name, value } = e.target;
        setData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const [emailError, setEmailError] = useState("");

    function validateEmail(email: string) {
        const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return re.test(String(email).toLowerCase());
    }
    const addAuthor = () => {
        if (data.authorName) {
            // Validate email format
            if (data.authorEmail && !validateEmail(data.authorEmail)) {
                // Set the email error message
                setEmailError("Please enter a valid email address.");
                return;
            }

            // Clear email error message if email format is valid
            setEmailError("");
            setData((prevData) => ({
                ...prevData,
                authorsList: [
                    ...prevData.authorsList,
                    { name: data.authorName, email: data.authorEmail },
                ],
                authorName: "",
                authorEmail: "",
            }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_SUB_PATH}/api/collection`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        index: data.index,
                        journal: data.journal,
                        title: data.title,
                        year: parseInt(data.year, 10), // Ensure year is a number
                        abstract: data.abstract,
                        principalInvestigator: data.principalInvestigator,
                        piDepartment: data.piDepartment,
                        piRemarks: data.piRemarks,
                        dataSource: data.dataSource,
                        population: data.population,
                        sampleSize: data.sampleSize,
                        remark: data.remark,
                        doi: data.doi,
                        authors: data.authorsList,
                    }),
                }
            );

            if (response.ok) {
                const result = await response.json();
                console.log("Data saved successfully:", result);
                toast.success("Data saved successfully!"); // Show success message
                // Optionally reset the form or show a success message
                setData({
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
            } else {
                console.error(
                    "Failed to save data",
                    response.status,
                    response.statusText
                );
                toast.error("Failed to save data. Please try again."); // Show error message
            }
        } catch (error) {
            console.error("Error while saving data:", error);
        }
    };

    const removeAuthor = (index: number) => {
        const updatedAuthors = [...data.authorsList];
        updatedAuthors.splice(index, 1);
        setData((prev) => ({ ...prev, authorsList: updatedAuthors }));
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
            {showSearchSection && (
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
                                    Title{" "}
                                    <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="searchTitle"
                                    name="title"
                                    value={searchForm.title}
                                    onChange={handleSearchChange}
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
            )}

            {/* Search Results */}
            {showResultsSection && (
                <div className="bg-white shadow rounded-lg mb-8 overflow-hidden">
                    {/* Header */}
                    <div className="px-6 py-5 border-b border-gray-200">
                        <h2 className="text-lg font-medium text-gray-800">
                            Search Results
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Select a paper to use its data
                        </p>
                    </div>

                    {/* Result list */}
                    <div className="px-6 py-5">
                        {searchResults.length === 0 ? (
                            <p className="text-center text-gray-500">
                                No papers found.
                            </p>
                        ) : (
                            <div className="space-y-4">
                                {searchResults.map((paper) => (
                                    <div
                                        key={paper.uid}
                                        className={`border border-gray-200 rounded-md p-4 hover:bg-gray-50 transition-colors ${isLoadingPaper && selectedPaperId === paper.uid ? "opacity-75" : "cursor-pointer"}`}
                                        onClick={() =>
                                            !isLoadingPaper &&
                                            handleSelectPaper(paper.uid)
                                        }
                                    >
                                        <h3 className="text-md text-gray-800 font-medium">
                                            {paper.title}
                                        </h3>
                                        <p className="text-sm text-gray-800 mt-1">
                                            <span className="font-medium">
                                                Journal:
                                            </span>{" "}
                                            {paper.journal || "N/A"}
                                        </p>
                                        <p className="text-sm text-gray-800">
                                            <span className="font-medium">
                                                Published:
                                            </span>{" "}
                                            {paper.pubdate || "N/A"}
                                        </p>
                                        <p className="text-sm text-gray-800">
                                            <span className="font-medium">
                                                Authors:
                                            </span>{" "}
                                            {paper.authors
                                                ? paper.authors.join(", ")
                                                : "N/A"}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                        <div className="my-8 flex justify-center">
                            <Button
                                onClick={goBackToSearch}
                                disabled={isLoadingPaper}
                            >
                                Back to Search
                            </Button>
                        </div>
                    </div>
                </div>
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
            {showFormSection && (
                <form
                    onSubmit={handleSubmit}
                    className="bg-white shadow rounded-lg overflow-hidden"
                >
                    <div className="px-6 py-5 border-b border-gray-200 flex justify-between items-center">
                        <div>
                            <h2 className="text-lg font-medium text-gray-800">
                                Research Information
                            </h2>
                            <p className="mt-1 text-sm text-gray-500">
                                Fields marked with an asterisk (*) are required
                            </p>
                        </div>
                        {/* <Button onClick={goBackToSearch}>New Search</Button> */}
                        <button
                            type="button"
                            onClick={goBackToSearch}
                            className="inline-flex items-center justify-center px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-md font-medium shadow-sm transition-colors text-sm"
                        >
                            New Search
                        </button>
                    </div>

                    {/* Research Information Section */}
                    <div className="px-6 py-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Title */}
                            <div className="col-span-2">
                                <label
                                    htmlFor="title"
                                    className="block text-sm font-medium text-gray-700 mb-1"
                                >
                                    Title{" "}
                                    <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="title"
                                    name="title"
                                    value={data.title}
                                    onChange={handleChange}
                                    className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                                    required
                                />
                            </div>

                            {/* Principal Investigator */}
                            <div>
                                <label
                                    htmlFor="pi"
                                    className="block text-sm font-medium text-gray-700 mb-1"
                                >
                                    Principal Investigator (PI){" "}
                                    <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="pi"
                                    name="principalInvestigator"
                                    value={data.principalInvestigator}
                                    onChange={handleChange}
                                    className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                                    required
                                />
                            </div>

                            {/* PI Department */}
                            <div>
                                <label
                                    htmlFor="piDep"
                                    className="block text-sm font-medium text-gray-700 mb-1"
                                >
                                    PI Department{" "}
                                    <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <select
                                        id="piDep"
                                        name="piDepartment"
                                        value={data.piDepartment}
                                        onChange={handleChange}
                                        className="w-full appearance-none rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                                        required
                                    >
                                        <option value="">Please Select</option>
                                        {departments.map((department) => (
                                            <option
                                                key={department.Id}
                                                value={department.Name}
                                            >
                                                {department.Name}
                                            </option>
                                        ))}
                                    </select>
                                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
                                        <svg
                                            className="h-5 w-5"
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 20 20"
                                            fill="currentColor"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            {/* Year */}
                            <div>
                                <label
                                    htmlFor="year"
                                    className="block text-sm font-medium text-gray-700 mb-1"
                                >
                                    Year <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="year"
                                    name="year"
                                    value={data.year}
                                    onChange={handleChange}
                                    placeholder="YYYY"
                                    maxLength={4}
                                    pattern="\d{4}"
                                    title="Please enter a valid year (YYYY)"
                                    className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                                    required
                                />
                            </div>

                            {/* Journal */}
                            <div>
                                <label
                                    htmlFor="journal"
                                    className="block text-sm font-medium text-gray-700 mb-1"
                                >
                                    Journal{" "}
                                    <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="journal"
                                    name="journal"
                                    value={data.journal}
                                    onChange={handleChange}
                                    className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                                    required
                                />
                            </div>

                            {/* Data Source */}
                            <div>
                                <label
                                    htmlFor="dataSource"
                                    className="block text-sm font-medium text-gray-700 mb-1"
                                >
                                    Data Source
                                </label>
                                <input
                                    type="text"
                                    id="dataSource"
                                    name="dataSource"
                                    value={data.dataSource}
                                    onChange={handleChange}
                                    className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                                />
                            </div>

                            {/* Sample Size */}
                            <div>
                                <label
                                    htmlFor="sampleSize"
                                    className="block text-sm font-medium text-gray-700 mb-1"
                                >
                                    Sample Size
                                </label>
                                <input
                                    type="text"
                                    id="sampleSize"
                                    name="sampleSize"
                                    value={data.sampleSize}
                                    onChange={handleChange}
                                    className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                                />
                            </div>

                            {/* Population */}
                            <div>
                                <label
                                    htmlFor="population"
                                    className="block text-sm font-medium text-gray-700 mb-1"
                                >
                                    Population
                                </label>
                                <input
                                    type="text"
                                    id="population"
                                    name="population"
                                    value={data.population}
                                    onChange={handleChange}
                                    className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                                />
                            </div>

                            {/* Index */}
                            <div>
                                <label
                                    htmlFor="index"
                                    className="block text-sm font-medium text-gray-700 mb-1"
                                >
                                    Index
                                </label>
                                <input
                                    type="text"
                                    id="index"
                                    name="index"
                                    value={data.index}
                                    onChange={handleChange}
                                    className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                                />
                            </div>

                            {/* PI Remarks */}
                            <div>
                                <label
                                    htmlFor="piRemarks"
                                    className="block text-sm font-medium text-gray-700 mb-1"
                                >
                                    PI Remarks
                                </label>
                                <input
                                    type="text"
                                    id="piRemarks"
                                    name="piRemarks"
                                    value={data.piRemarks}
                                    onChange={handleChange}
                                    className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                                />
                            </div>

                            {/* DOI */}
                            <div>
                                <label
                                    htmlFor="doi"
                                    className="block text-sm font-medium text-gray-700 mb-1"
                                >
                                    DOI
                                </label>
                                <input
                                    type="text"
                                    id="doi"
                                    name="doi"
                                    value={data.doi}
                                    onChange={handleChange}
                                    className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                                />
                            </div>

                            {/* Feasibility of Sharing */}
                            <div>
                                <label
                                    htmlFor="remark"
                                    className="block text-sm font-medium text-gray-700 mb-1"
                                >
                                    Feasibility of Sharing
                                </label>
                                <input
                                    type="text"
                                    id="remark"
                                    name="remark"
                                    value={data.remark}
                                    onChange={handleChange}
                                    className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                                />
                            </div>

                            {/* Abstract */}
                            <div className="col-span-2">
                                <label
                                    htmlFor="abstract"
                                    className="block text-sm font-medium text-gray-700 mb-1"
                                >
                                    Abstract
                                </label>
                                <textarea
                                    id="abstract"
                                    name="abstract"
                                    value={data.abstract}
                                    onChange={handleChange}
                                    className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                                    rows={5}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Authors Section */}
                    <div className="px-6 py-5 border-t border-gray-200">
                        <h2 className="text-lg font-medium text-gray-800">
                            Authors
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Add authors to the research data
                        </p>
                        <div className="mt-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Author Name */}
                                <div>
                                    <label
                                        htmlFor="authorName"
                                        className="block text-sm font-medium text-gray-700 mb-1"
                                    >
                                        Author Name
                                    </label>
                                    <input
                                        type="text"
                                        id="authorName"
                                        name="authorName"
                                        value={data.authorName}
                                        onChange={handleChange}
                                        className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                                    />
                                </div>

                                {/* Author Email */}
                                <div>
                                    <label
                                        htmlFor="authorEmail"
                                        className="block text-sm font-medium text-gray-700 mb-1"
                                    >
                                        Author&apos;s Email Address
                                    </label>
                                    <input
                                        type="email"
                                        id="authorEmail"
                                        name="authorEmail"
                                        value={data.authorEmail}
                                        onChange={handleChange}
                                        pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
                                        title="Please enter a valid email address"
                                        className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                                    />
                                    {emailError && (
                                        <p className="text-sm text-red-500">
                                            {emailError}
                                        </p>
                                    )}
                                </div>
                            </div>
                            <div className="mt-4 flex justify-end">
                                <button
                                    type="button"
                                    onClick={addAuthor}
                                    className="inline-flex items-center justify-center px-5 py-2.5 bg-teal-600 hover:bg-teal-700 rounded-md text-white font-medium shadow-sm transition-colors"
                                >
                                    Add Author
                                </button>
                            </div>
                        </div>
                        <div className="mt-6">
                            {data.authorsList.length > 0 ? (
                                <ul className="space-y-4">
                                    {data.authorsList.map((author, index) => (
                                        <li
                                            key={index}
                                            className="flex items-center justify-between bg-gray-100 rounded-md px-4 py-3"
                                        >
                                            <div>
                                                <p className="text-gray-800 font-medium">
                                                    {author.name}
                                                </p>
                                                <p className="text-gray-500">
                                                    {author.email}
                                                </p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    removeAuthor(index)
                                                }
                                                className="inline-flex items-center justify-center px-3 py-1.5 bg-red-600 hover:bg-red-700 rounded-md text-white font-medium shadow-sm transition-colors"
                                            >
                                                Remove
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-gray-500">
                                    No authors added yet.
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className="px-6 py-5 border-t border-gray-200">
                        <div className="flex justify-center">
                            <button
                                type="submit"
                                className="inline-flex items-center justify-center px-12 py-3 bg-teal-600 hover:bg-teal-700 rounded-md text-white font-medium shadow-sm transition-colors"
                            >
                                Save
                            </button>
                        </div>
                    </div>
                </form>
            )}

            <ToastContainer />
        </div>
    );
};

export default WithAuth(SourceManagement, [
    Role.LibraryAdmin,
    Role.SystemAdmin,
]);
