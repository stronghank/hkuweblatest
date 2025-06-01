import { extractKeywords } from "@/utils/utils";
import { useRouter } from "next/router";
import React from "react";

interface SearchBarProps {
    searchTerm: string;
    onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    className?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({
    searchTerm,
    onSearchChange,
    className,
}) => {
    const router = useRouter();

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            e.preventDefault();
            router.push(
                `/collection?search=${encodeURIComponent(searchTerm)}`,
                undefined,
                { shallow: true }
            );
        }
    };

    return (
        <div className={`relative ${className}`}>
            <input
                type="text"
                placeholder="Search datasets by keyword, PI, or department..."
                className="text-xs sm:text-sm md:text-base w-full py-4 px-6 pl-12 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent shadow-md pr-24 sm:pr-32"
                value={searchTerm}
                onChange={onSearchChange}
                onKeyDown={handleKeyDown}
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
            <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm md:text-md font-medium py-2 px-4 sm:px-6 rounded-full transition duration-300">
                Search
            </button>
        </div>
    );
};

export default SearchBar;
