import { forwardRef } from "react";
import TabButtons from "./TabButtons";

interface TabbedChartContainerProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
    tabs: Array<{
        key: string;
        label: string;
    }>;
    className?: string;
}

const TabbedChartContainer = forwardRef<
    HTMLDivElement,
    TabbedChartContainerProps
>(
    (
        {
            activeTab,
            onTabChange,
            tabs,
            className = "w-full flex-1 min-h-[320px] rounded-lg",
        },
        ref
    ) => {
        return (
            <div className="relative bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 p-6 flex flex-col">
                <TabButtons
                    activeTab={activeTab}
                    onTabChange={onTabChange}
                    tabs={tabs}
                    style="dot"
                />
                <div ref={ref} className={className}></div>
            </div>
        );
    }
);

TabbedChartContainer.displayName = "TabbedChartContainer";

export default TabbedChartContainer;
