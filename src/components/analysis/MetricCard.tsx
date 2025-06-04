interface MetricCardProps {
    title: string;
    value: string | number;
    subtitle: string;
    icon: React.ReactNode;
    colorClass: string;
}

const MetricCard: React.FC<MetricCardProps> = ({
    title,
    value,
    subtitle,
    icon,
    colorClass,
}) => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 group">
            <div className="flex items-center justify-between mb-4">
                <div
                    className={`w-12 h-12 bg-${colorClass}-100 rounded-lg flex items-center justify-center group-hover:bg-${colorClass}-200 transition-colors text-${colorClass}-600`}
                >
                    {icon}
                </div>
            </div>
            <h3 className="text-sm font-semibold text-gray-600 mb-2 uppercase tracking-wide">
                {title}
            </h3>
            <p className={`text-3xl font-bold text-${colorClass}-600 mb-1`}>
                {value}
            </p>
            <p className="text-xs text-gray-500">{subtitle}</p>
        </div>
    );
};

export default MetricCard;
