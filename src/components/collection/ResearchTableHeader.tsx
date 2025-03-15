import ColumnSelector from "./ColumnSelector";
import { ColumnConfig, ResearchData } from "@/types/collection";
import { useSession } from "next-auth/react";
import { Role } from "@/pages/api/auth/[...nextauth]";

interface ResearchTableHeaderProps {
    filteredDataLength: number;
    columns: ColumnConfig[];
    handleColumnChange: (updatedColumns: ColumnConfig[]) => void;
    selectedItems: number[];
    setIsDeleteModalOpen: (isOpen: boolean) => void;
}

const ResearchTableHeader: React.FC<ResearchTableHeaderProps> = ({
    filteredDataLength,
    columns,
    handleColumnChange,
    selectedItems,
    setIsDeleteModalOpen,
}) => {
    const { data: session } = useSession();

    const isAdminUser =
        session?.user.roles.includes(Role.LibraryAdmin) &&
        session?.user.roles.includes(Role.SystemAdmin);

    return (
        <div className="mb-4 flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">Results</h2>
            <div className="flex items-center">
                <span className="text-gray-500 text-sm mr-4">
                    {filteredDataLength}{" "}
                    {filteredDataLength === 1 ? "entry" : "entries"} found
                </span>

                {/* Column Selector */}
                <ColumnSelector
                    columns={columns}
                    onColumnChange={handleColumnChange}
                />

                {/* Delete Button for admins */}
                {isAdminUser && selectedItems.length > 0 && (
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
    );
};

export default ResearchTableHeader;
