import { forwardRef } from "react";

interface ChartContainerProps {
    className?: string;
    height?: string;
    children?: React.ReactNode;
}

const ChartContainer = forwardRef<HTMLDivElement, ChartContainerProps>(
    ({ className = "w-full h-80 rounded-lg", height, children }, ref) => {
        const finalClassName = height
            ? `w-full ${height} rounded-lg`
            : className;

        return (
            <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 p-6">
                {children}
                <div ref={ref} className={finalClassName}></div>
            </div>
        );
    }
);

ChartContainer.displayName = "ChartContainer";

export default ChartContainer;
