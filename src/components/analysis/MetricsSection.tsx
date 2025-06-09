import MetricCard from "./MetricCard";
import { EyeIcon, UsersIcon, SearchIcon, ChartIcon, StarIcon } from "./icons";
import { AnalysisData } from "@/types/analysis";
import { designSystem } from "@/styles/designSystem";

interface MetricsSectionProps {
    data: AnalysisData;
    loading?: boolean;
}

const MetricsSection: React.FC<MetricsSectionProps> = ({
    data,
    loading = false,
}) => {
    const metrics = [
        {
            title: "Total Visits",
            value: data?.singleMetrics?.totalVisits?.toLocaleString() || 0,
            subtitle: "Unique session visits",
            icon: EyeIcon,
            colorClass: "blue",
        },
        {
            title: "Active Users",
            value: data?.singleMetrics?.totalUniqueUsers?.toLocaleString() || 0,
            subtitle: "Individual users",
            icon: UsersIcon,
            colorClass: "emerald",
        },
        {
            title: "Search Queries",
            value: data?.singleMetrics?.totalQueries?.toLocaleString() || 0,
            subtitle: "Total search requests",
            icon: SearchIcon,
            colorClass: "purple",
        },
        {
            title: "Success Rate",
            value: `${((data?.singleMetrics?.avgHitRate || 0) * 100).toFixed(1)}%`,
            subtitle: "Search hit rate",
            icon: ChartIcon,
            colorClass: "amber",
        },
        {
            title: "Quality Score",
            value: (data?.singleMetrics?.avgSearchScore || 0).toFixed(2),
            subtitle: "Average relevance",
            icon: StarIcon,
            colorClass: "rose",
        },
    ];

    return (
        <section className="mb-8">
            {/* Section Header */}
            <div className="mb-6">
                <h2
                    className={`
                    ${designSystem.typography.text.xl} 
                    ${designSystem.typography.weight.bold} 
                    text-gray-900 mb-2
                `}
                >
                    Key Metrics
                </h2>
                <p
                    className={`
                    ${designSystem.typography.text.sm} 
                    text-gray-600
                `}
                >
                    Overview of your platform&apos;s performance and user
                    engagement
                </p>
            </div>

            {/* Metrics Grid */}
            <div
                className={`
                grid gap-6
                grid-cols-1 
                sm:grid-cols-2 
                lg:grid-cols-5
                xl:grid-cols-5
                2xl:grid-cols-5
            `}
            >
                {metrics.map((metric, index) => (
                    <MetricCard
                        key={index}
                        title={metric.title}
                        value={metric.value}
                        subtitle={metric.subtitle}
                        icon={metric.icon}
                        colorClass={metric.colorClass}
                        loading={loading}
                    />
                ))}
            </div>
        </section>
    );
};

export default MetricsSection;
