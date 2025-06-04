interface TabButtonsProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
    tabs: Array<{
        key: string;
        label: string;
    }>;
}

const TabButtons: React.FC<TabButtonsProps> = ({
    activeTab,
    onTabChange,
    tabs,
}) => {
    return (
        <div className="flex mb-6 bg-gray-50 rounded-lg p-1 flex-shrink-0">
            {tabs.map((tab) => (
                <button
                    key={tab.key}
                    onClick={() => onTabChange(tab.key)}
                    className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                        activeTab === tab.key
                            ? "bg-white text-blue-600 shadow-sm"
                            : "text-gray-600 hover:text-blue-600 hover:bg-white/50"
                    }`}
                >
                    {tab.label}
                </button>
            ))}
        </div>
    );
};

export default TabButtons;
