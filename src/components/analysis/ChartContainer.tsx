import { forwardRef } from "react";
import { designSystem } from "@/styles/designSystem";

interface ChartContainerProps {
    className?: string;
    height?: string;
    children?: React.ReactNode;
    title?: string;
    description?: string;
    loading?: boolean;
}

const ChartContainer = forwardRef<HTMLDivElement, ChartContainerProps>(
    (
        {
            className = "w-full h-80 rounded-xl",
            height,
            children,
            title,
            description,
            loading = false,
        },
        ref
    ) => {
        const finalClassName = height
            ? `w-full ${height} rounded-xl`
            : className;

        if (loading) {
            return (
                <div
                    className={`
                    bg-white rounded-2xl shadow-sm border border-gray-100 p-6
                    animate-pulse
                `}
                >
                    {title && (
                        <div className="mb-4 space-y-2">
                            <div className="h-5 bg-gray-200 rounded w-1/3"></div>
                            {description && (
                                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                            )}
                        </div>
                    )}
                    <div
                        className="bg-gray-100 rounded-xl"
                        style={{ height: "320px" }}
                    ></div>
                </div>
            );
        }

        return (
            <div
                className={`
                bg-white rounded-2xl shadow-sm border border-gray-100 p-6
                hover:shadow-lg hover:border-gray-200 hover:-translate-y-0.5
                ${designSystem.transitions.slow}
                group
            `}
            >
                {/* Chart Header */}
                {(title || description) && (
                    <div className="mb-6 pb-4 border-b border-gray-100">
                        {title && (
                            <h3
                                className={`
                                ${designSystem.typography.text.lg} 
                                ${designSystem.typography.weight.semibold} 
                                text-gray-900 mb-1
                                group-hover:text-gray-800
                                ${designSystem.transitions.normal}
                            `}
                            >
                                {title}
                            </h3>
                        )}
                        {description && (
                            <p
                                className={`
                                ${designSystem.typography.text.sm} 
                                text-gray-600
                                group-hover:text-gray-700
                                ${designSystem.transitions.normal}
                            `}
                            >
                                {description}
                            </p>
                        )}
                    </div>
                )}

                {/* Additional Content */}
                {children}

                {/* Chart Area */}
                <div
                    ref={ref}
                    className={`${finalClassName} bg-gray-50/30 group-hover:bg-gray-50/50 ${designSystem.transitions.normal}`}
                ></div>
            </div>
        );
    }
);

ChartContainer.displayName = "ChartContainer";

export default ChartContainer;
