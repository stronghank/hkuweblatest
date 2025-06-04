import MetricCard from "./MetricCard";
import { EyeIcon, UsersIcon, SearchIcon, ChartIcon, StarIcon } from "./icons";
import { AnalysisData } from "@/types/analysis";

interface MetricsSectionProps {
    data: AnalysisData;
}

const MetricsSection: React.FC<MetricsSectionProps> = ({ data }) => {
    const metrics = [
        {
            title: "Total Visits",
            value: data?.singleMetrics?.totalVisits?.toLocaleString() || 0,
            subtitle: "Session-based visits",
            icon: <EyeIcon />,
            colorClass: "blue",
        },
        {
            title: "Unique Users",
            value: data?.singleMetrics?.totalUniqueUsers?.toLocaleString() || 0,
            subtitle: "Individual visitors",
            icon: <UsersIcon />,
            colorClass: "green",
        },
        {
            title: "Total Queries",
            value: data?.singleMetrics?.totalQueries?.toLocaleString() || 0,
            subtitle: "Search requests",
            icon: <SearchIcon />,
            colorClass: "purple",
        },
        {
            title: "Average Hit Rate",
            value: `${((data?.singleMetrics?.avgHitRate || 0) * 100).toFixed(1)}%`,
            subtitle: "Search success rate",
            icon: <ChartIcon />,
            colorClass: "orange",
        },
        {
            title: "Search Quality",
            value: (data?.singleMetrics?.avgSearchScore || 0).toFixed(3),
            subtitle: "Average score",
            icon: <StarIcon />,
            colorClass: "pink",
        },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
            {metrics.map((metric, index) => (
                <MetricCard
                    key={index}
                    title={metric.title}
                    value={metric.value}
                    subtitle={metric.subtitle}
                    icon={metric.icon}
                    colorClass={metric.colorClass}
                />
            ))}
        </div>
    );
};

export default MetricsSection;
