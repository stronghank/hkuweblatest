import { ColumnConfig } from "@/types/collection";

interface RangeFilterProps {
    fieldName: string;
    column: ColumnConfig;
    minValue: string;
    maxValue: string;
    handleRangeChange: (
        fieldName: string,
        minValue: string,
        maxValue: string
    ) => void;
}

const RangeFilter: React.FC<RangeFilterProps> = ({
    fieldName,
    column,
    minValue,
    maxValue,
    handleRangeChange,
}) => {
    return (
        <div key={fieldName} className="mb-2">
            <label
                htmlFor={`filter-${fieldName}`}
                className="block text-sm font-medium text-gray-700 mb-1"
            >
                {column.label} Range
            </label>
            <div className="flex items-center space-x-2">
                <input
                    id={`filter-${fieldName}-min`}
                    name={`${fieldName}-min`}
                    type="number"
                    value={minValue}
                    onChange={(e) =>
                        handleRangeChange(fieldName, e.target.value, maxValue)
                    }
                    placeholder={`Min`}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                />
                <span className="text-gray-500">-</span>
                <input
                    id={`filter-${fieldName}-max`}
                    name={`${fieldName}-max`}
                    type="number"
                    value={maxValue}
                    onChange={(e) =>
                        handleRangeChange(fieldName, minValue, e.target.value)
                    }
                    placeholder={`Max`}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                />
            </div>
        </div>
    );
};

export default RangeFilter;
