import { ColumnConfig } from "@/types/collection";
import { useRef, useState, useEffect } from "react";

interface MultiselectFilterProps {
    fieldName: string;
    column: ColumnConfig;
    selectedValues: string[];
    handleMultiselectChange: (
        field: string,
        value: string,
        isChecked: boolean
    ) => void;
    clearSelection: (field: string) => void;
}

const MultiselectFilter: React.FC<MultiselectFilterProps> = ({
    fieldName,
    column,
    selectedValues,
    handleMultiselectChange,
    clearSelection,
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const hasSelection = selectedValues.length > 0;

    // Handle click outside to close dropdown
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    // Display text for the selected items
    const displayText = hasSelection
        ? selectedValues.length === 1
            ? selectedValues[0]
            : `${selectedValues.length} items selected`
        : `Select ${column.label}`;

    return (
        <div key={fieldName} className="mb-2 relative" ref={dropdownRef}>
            <label
                htmlFor={`filter-${fieldName}`}
                className="block text-sm font-medium text-gray-700 mb-1"
            >
                {column.label}
            </label>

            {/* Dropdown trigger */}
            <div
                className="flex items-center justify-between w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-700 cursor-pointer focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-colors"
                onClick={() => setIsOpen(!isOpen)}
                tabIndex={0}
                role="button"
                aria-haspopup="listbox"
                aria-expanded={isOpen}
            >
                <div className="flex-1 truncate">{displayText}</div>
                <div className="flex items-center">
                    {hasSelection && (
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                clearSelection(fieldName);
                            }}
                            className="mr-1 text-gray-400 hover:text-gray-600"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                                className="w-4 h-4"
                            >
                                <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
                            </svg>
                        </button>
                    )}
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className={`w-5 h-5 transition-transform duration-200 ${isOpen ? "transform rotate-180" : ""}`}
                    >
                        <path
                            fillRule="evenodd"
                            d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                            clipRule="evenodd"
                        />
                    </svg>
                </div>
            </div>

            {/* Dropdown panel */}
            {isOpen && (
                <div className="absolute z-10 mt-1 w-full bg-white rounded-md shadow-lg border border-gray-200">
                    {/* Search input (optional) */}
                    {/* <div className="p-2 border-b border-gray-200">
                        <input
                            type="text"
                            placeholder="Search..."
                            className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
                        />
                    </div> */}

                    {/* Options list */}
                    <div className="max-h-60 overflow-y-auto p-1">
                        {column.options?.length ? (
                            column.options.map((option) => (
                                <div
                                    key={option}
                                    className="flex items-center py-1.5 px-3 hover:bg-gray-100 cursor-pointer"
                                    onClick={() =>
                                        handleMultiselectChange(
                                            fieldName,
                                            option,
                                            !selectedValues.includes(option)
                                        )
                                    }
                                >
                                    <div className="flex items-center h-5">
                                        <input
                                            id={`${fieldName}-${option}`}
                                            type="checkbox"
                                            checked={selectedValues.includes(
                                                option
                                            )}
                                            onChange={(e) =>
                                                handleMultiselectChange(
                                                    fieldName,
                                                    option,
                                                    e.target.checked
                                                )
                                            }
                                            className="h-4 w-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
                                            onClick={(e) => e.stopPropagation()}
                                        />
                                    </div>
                                    <label
                                        htmlFor={`${fieldName}-${option}`}
                                        className="ml-2 block text-sm text-gray-700"
                                    >
                                        {option}
                                    </label>
                                </div>
                            ))
                        ) : (
                            <div className="py-2 px-3 text-sm text-gray-500">
                                No options available
                            </div>
                        )}
                    </div>

                    {/* Footer with selected count and actions */}
                    {hasSelection && (
                        <div className="p-2 bg-gray-50 border-t border-gray-200 text-xs text-gray-500 flex justify-between items-center">
                            <span>{selectedValues.length} selected</span>
                            <button
                                type="button"
                                onClick={() => clearSelection(fieldName)}
                                className="text-teal-600 hover:text-teal-800"
                            >
                                Clear all
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default MultiselectFilter;
