interface PageHeaderProps {
    title: string;
    subtitle: string;
    className?: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({
    title,
    subtitle,
    className = "",
}) => {
    return (
        <div className={`${className} mb-8`}>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">{title}</h1>
            <p className="text-gray-600">{subtitle}</p>
        </div>
    );
};

export default PageHeader;
