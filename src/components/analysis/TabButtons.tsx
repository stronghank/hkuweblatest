import { designSystem } from "@/styles/designSystem";

interface TabButtonsProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
    tabs: Array<{
        key: string;
        label: string;
        count?: number;
    }>;
    size?: "sm" | "md" | "lg";
}

const TabButtons: React.FC<TabButtonsProps> = ({
    activeTab,
    onTabChange,
    tabs,
    size = "md",
}) => {
    const sizeClasses = {
        sm: "px-3 py-1.5 text-xs",
        md: "px-4 py-2 text-sm",
        lg: "px-6 py-3 text-base",
    };

    return (
        <div className="mb-6 flex-shrink-0">
            <div
                className={`
                inline-flex bg-gray-100 rounded-xl p-1 
                shadow-inner border border-gray-200/50
            `}
            >
                {tabs.map((tab, index) => (
                    <button
                        key={tab.key}
                        onClick={() => onTabChange(tab.key)}
                        className={`
                            ${sizeClasses[size]}
                            ${designSystem.typography.weight.medium}
                            rounded-lg relative
                            ${designSystem.transitions.normal}
                            flex items-center space-x-2
                            ${
                                activeTab === tab.key
                                    ? `
                                    bg-white text-blue-600 shadow-sm
                                    ring-1 ring-blue-200 ring-opacity-50
                                    transform scale-105
                                `
                                    : `
                                    text-gray-600 hover:text-blue-600 
                                    hover:bg-white/60 hover:scale-102
                                `
                            }
                        `}
                    >
                        <span>{tab.label}</span>
                        {tab.count !== undefined && (
                            <span
                                className={`
                                inline-flex items-center justify-center
                                min-w-[1.25rem] h-5 px-1.5 rounded-full text-xs font-medium
                                ${
                                    activeTab === tab.key
                                        ? "bg-blue-100 text-blue-700"
                                        : "bg-gray-200 text-gray-600"
                                }
                            `}
                            >
                                {tab.count}
                            </span>
                        )}

                        {/* Active indicator */}
                        {activeTab === tab.key && (
                            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-600 rounded-full"></div>
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default TabButtons;
