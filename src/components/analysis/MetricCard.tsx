import { designSystem } from "@/styles/designSystem";

interface MetricCardProps {
    title: string;
    value: string | number;
    subtitle: string;
    icon: React.ComponentType<{ size?: string; className?: string }>;
    colorClass: string;
    trend?: {
        value: number;
        isPositive: boolean;
    };
    loading?: boolean;
}

const MetricCard: React.FC<MetricCardProps> = ({
    title,
    value,
    subtitle,
    icon: Icon,
    colorClass,
    trend,
    loading = false,
}) => {
    if (loading) {
        return (
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 animate-pulse">
                <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-gray-200 rounded-xl"></div>
                    <div className="w-16 h-4 bg-gray-200 rounded"></div>
                </div>
                <div className="space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                    <div className="h-8 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                </div>
            </div>
        );
    }

    return (
        <div
            className={`
            bg-white rounded-2xl shadow-sm border border-gray-100 p-6
            hover:shadow-lg hover:border-gray-200 hover:-translate-y-1
            ${designSystem.transitions.slow}
            group cursor-pointer
        `}
        >
            {/* Header with Icon and Trend */}
            <div className="flex items-start justify-between mb-4">
                <div
                    className={`
                    w-12 h-12 rounded-xl flex items-center justify-center
                    bg-${colorClass}-50 text-${colorClass}-600
                    group-hover:bg-${colorClass}-100 group-hover:scale-110
                    ${designSystem.transitions.normal}
                `}
                >
                    <Icon size="xl" />
                </div>

                {/* {trend && (
                    <div
                        className={`
                        flex items-center px-2 py-1 rounded-full text-xs font-medium
                        ${
                            trend.isPositive
                                ? "bg-green-50 text-green-700"
                                : "bg-red-50 text-red-700"
                        }
                    `}
                    >
                        <span
                            className={`mr-1 ${trend.isPositive ? "↗" : "↘"}`}
                        >
                            {trend.isPositive ? "↗" : "↘"}
                        </span>
                        {Math.abs(trend.value)}%
                    </div>
                )} */}
            </div>

            {/* Content */}
            <div className="space-y-2">
                {/* Title */}
                <h3
                    className={`
                    ${designSystem.typography.text.sm} 
                    ${designSystem.typography.weight.semibold} 
                    text-gray-600 uppercase tracking-wider
                    group-hover:text-gray-700
                    ${designSystem.transitions.normal}
                `}
                >
                    {title}
                </h3>

                {/* Value */}
                <p
                    className={`
                    ${designSystem.typography.text["3xl"]} 
                    ${designSystem.typography.weight.bold} 
                    text-${colorClass}-600
                    ${designSystem.typography.leading.tight}
                    group-hover:text-${colorClass}-700
                    ${designSystem.transitions.normal}
                `}
                >
                    {value}
                </p>

                {/* Subtitle */}
                <p
                    className={`
                    ${designSystem.typography.text.sm} 
                    text-gray-500
                    ${designSystem.typography.leading.relaxed}
                    group-hover:text-gray-600
                    ${designSystem.transitions.normal}
                `}
                >
                    {subtitle}
                </p>
            </div>
        </div>
    );
};

export default MetricCard;
