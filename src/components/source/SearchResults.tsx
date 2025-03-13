import { eFetch } from "@/utils/eFetch";
import { toast } from "react-toastify";
import Button from "../Button";
import { useState } from "react";
import { FormData } from "@/types/source";

interface SearchResultsProps {
    searchResults: any[];
    isLoadingPaper: boolean;
    setIsLoadingPaper: (loading: boolean) => void;
    goBackToSearch: () => void;
    setData: React.Dispatch<React.SetStateAction<FormData>>;
    setShowSearchSection: (show: boolean) => void;
    setShowResultsSection: (show: boolean) => void;
    setShowFormSection: (show: boolean) => void;
}

const SearchResults = ({
    searchResults,
    isLoadingPaper,
    setIsLoadingPaper,
    goBackToSearch,
    setData,
    setShowSearchSection,
    setShowResultsSection,
    setShowFormSection,
}: SearchResultsProps) => {
    const [selectedPaperId, setSelectedPaperId] = useState<string | null>(null);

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
                        ? selectedPaper.authors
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

    return (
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
                    <Button onClick={goBackToSearch} disabled={isLoadingPaper}>
                        Back to Search
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default SearchResults;
