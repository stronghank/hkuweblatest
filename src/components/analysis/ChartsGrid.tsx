import ChartContainer from "./ChartContainer";
import TabbedChartContainer from "./TabbedChartContainer";

interface ChartsGridProps {
    trendTab: string;
    onTrendTabChange: (tab: string) => void;
    chartRefs: {
        trendChartRef: React.RefObject<HTMLDivElement>;
        activeUsersRef: React.RefObject<HTMLDivElement>;
        pageDistributionRef: React.RefObject<HTMLDivElement>;
        deviceDistributionRef: React.RefObject<HTMLDivElement>;
        sessionDurationRef: React.RefObject<HTMLDivElement>;
        queryTrendRef: React.RefObject<HTMLDivElement>;
        keywordDistributionRef: React.RefObject<HTMLDivElement>;
        hitRateRef: React.RefObject<HTMLDivElement>;
        resultQualityRef: React.RefObject<HTMLDivElement>;
        topResultsRef: React.RefObject<HTMLDivElement>;
    };
}

const ChartsGrid: React.FC<ChartsGridProps> = ({
    trendTab,
    onTrendTabChange,
    chartRefs,
}) => {
    const trendTabs = [
        { key: "daily", label: "Daily" },
        { key: "weekly", label: "Weekly" },
        { key: "monthly", label: "Monthly" },
    ];

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Trend Chart with Tabs */}
            <TabbedChartContainer
                ref={chartRefs.trendChartRef}
                activeTab={trendTab}
                onTabChange={onTrendTabChange}
                tabs={trendTabs}
            />

            {/* Active Users Chart */}
            <ChartContainer ref={chartRefs.activeUsersRef} />

            {/* Page Distribution Chart */}
            <ChartContainer ref={chartRefs.pageDistributionRef} />

            {/* Device Distribution Chart */}
            <ChartContainer ref={chartRefs.deviceDistributionRef} />

            {/* Session Duration Chart */}
            <ChartContainer ref={chartRefs.sessionDurationRef} />

            {/* Query Trend Chart */}
            <ChartContainer ref={chartRefs.queryTrendRef} />

            {/* Keyword Distribution Chart */}
            <ChartContainer ref={chartRefs.keywordDistributionRef} />

            {/* Hit Rate Chart */}
            <ChartContainer ref={chartRefs.hitRateRef} />

            {/* Result Quality Chart */}
            <ChartContainer ref={chartRefs.resultQualityRef} />

            {/* Top Results Chart */}
            <ChartContainer ref={chartRefs.topResultsRef} />
        </div>
    );
};

export default ChartsGrid;
