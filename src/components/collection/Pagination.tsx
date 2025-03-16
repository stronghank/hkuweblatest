import React from "react";

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    startIndex: number;
    itemsPerPage: number;
    totalItems: number;
    setCurrentPage: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
    currentPage,
    totalPages,
    startIndex,
    itemsPerPage,
    totalItems,
    setCurrentPage,
}) => {
    const handlePageChange = (e: React.MouseEvent, page: number) => {
        e.preventDefault();
        setCurrentPage(page);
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

    return (
        <div className="mt-6 flex items-center justify-between">
            <div className="text-sm text-gray-600">
                Showing <span className="font-medium">{startIndex + 1}</span> to{" "}
                <span className="font-medium">
                    {Math.min(startIndex + itemsPerPage, totalItems)}
                </span>{" "}
                of <span className="font-medium">{totalItems}</span> results
            </div>

            <div className="flex items-center space-x-2">
                <button
                    onClick={(e) => handlePageChange(e, 1)}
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
                    onClick={(e) => handlePageChange(e, currentPage - 1)}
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
                        type="text"
                        inputMode="numeric"
                        value={currentPage}
                        onChange={handlePageInputChange}
                        className="w-12 h-8 rounded-md border border-gray-300 text-center focus:outline-none focus:ring-1 focus:ring-teal-500"
                        min="1"
                        max={totalPages}
                    />
                    <span className="mx-2 text-gray-600">of {totalPages}</span>
                </div>

                <button
                    onClick={(e) => handlePageChange(e, currentPage + 1)}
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
                    onClick={(e) => handlePageChange(e, totalPages)}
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
    );
};

export default Pagination;
