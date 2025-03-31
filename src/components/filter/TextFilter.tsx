import { ColumnConfig } from "@/types/collection";

interface TextFilterProps {
    column: ColumnConfig;
    fieldName: string;
    filters: Record<string, string>;
    onFilterChange: (fieldName: string, value: string) => void;
}

const TextFilter: React.FC<TextFilterProps> = ({
    column,
    fieldName,
    filters,
    onFilterChange,
}) => {
    return (
        <div key={column.field} className="mb-2">
            <label
                htmlFor={`filter-${fieldName}`}
                className="block text-sm font-medium text-gray-700 mb-1"
            >
                {column.label}
            </label>
            <input
                id={`filter-${fieldName}`}
                name={fieldName}
                type="text"
                value={filters[column.field] || ""}
                onChange={(e) => {
                    onFilterChange(column.field, e.target.value);
                }}
                placeholder={`Filter by ${column.label.toLowerCase()}`}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
            />
        </div>
    );
};

export default TextFilter;
