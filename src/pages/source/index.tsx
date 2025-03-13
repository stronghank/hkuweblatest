import WithAuth from "@/components/WithAuth";
import { Role } from "../api/auth/[...nextauth]";
import "react-toastify/dist/ReactToastify.css";

import React, { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";

import Button from "@/components/Button";
import { Department } from "@/types/department";
import { PaperSummary } from "@/types/source";
import SearchSection from "@/components/source/SearchSection";
import SearchResults from "@/components/source/SearchResults";
import { FormData } from "@/types/source";

const SourceManagement = () => {
    const [departments, setDepartments] = useState<Department[]>([]);
    const [searchResults, setSearchResults] = useState<PaperSummary[]>([]);
    const [showSearchSection, setShowSearchSection] = useState(true);
    const [showResultsSection, setShowResultsSection] = useState(false);
    const [showFormSection, setShowFormSection] = useState(false);
    const [isLoadingPaper, setIsLoadingPaper] = useState(false);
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

    // Function to go back to search
    const goBackToSearch = () => {
        setShowSearchSection(true);
        setShowResultsSection(false);
        setShowFormSection(false);
    };

    const handleFormChange = (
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

    const addAuthor = (e: React.MouseEvent) => {
        e.preventDefault();

        if (data.authorName) {
            setData((prevData) => ({
                ...prevData,
                authorsList: [...prevData.authorsList, data.authorName],
                authorName: "",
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
                <SearchSection
                    setSearchResults={setSearchResults}
                    setShowResultsSection={setShowResultsSection}
                />
            )}

            {/* Search Results */}
            {showResultsSection && (
                <SearchResults
                    isLoadingPaper={isLoadingPaper}
                    setIsLoadingPaper={setIsLoadingPaper}
                    setData={setData}
                    searchResults={searchResults}
                    goBackToSearch={goBackToSearch}
                    setShowFormSection={setShowFormSection}
                    setShowResultsSection={setShowResultsSection}
                    setShowSearchSection={setShowSearchSection}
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
                                    onChange={handleFormChange}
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
                                    onChange={handleFormChange}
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
                                        onChange={handleFormChange}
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
                                    onChange={handleFormChange}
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
                                    onChange={handleFormChange}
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
                                    onChange={handleFormChange}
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
                                    onChange={handleFormChange}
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
                                    onChange={handleFormChange}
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
                                    onChange={handleFormChange}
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
                                    onChange={handleFormChange}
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
                                    onChange={handleFormChange}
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
                                    onChange={handleFormChange}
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
                                    onChange={handleFormChange}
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
                            <div className="">
                                <label
                                    htmlFor="authorName"
                                    className="block text-sm font-medium text-gray-700 mb-1"
                                >
                                    Author Name
                                </label>
                                {/* Author Name */}
                                <div className="flex items-center gap-6">
                                    <input
                                        type="text"
                                        id="authorName"
                                        name="authorName"
                                        value={data.authorName}
                                        onChange={handleFormChange}
                                        className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                                    />

                                    <Button
                                        onClick={addAuthor}
                                        className="shrink-0"
                                    >
                                        Add Author
                                    </Button>
                                </div>
                            </div>
                        </div>
                        <div className="mt-6">
                            {data.authorsList.length > 0 ? (
                                <ul className="space-y-4">
                                    {data.authorsList.map((author, index) => (
                                        <li
                                            key={index}
                                            className="flex items-center justify-between shadow-md rounded-md px-4 py-3"
                                        >
                                            <div>
                                                <p className="text-gray-800 font-medium">
                                                    {author}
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
