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
    style?: "minimal" | "underline" | "dot" | "compact";
}

const TabButtons: React.FC<TabButtonsProps> = ({
    activeTab,
    onTabChange,
    tabs,
    size = "sm",
    style = "underline",
}) => {
    const sizeClasses = {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base",
    };

    const spacingClasses = {
        sm: "px-2 py-1",
        md: "px-3 py-1.5",
        lg: "px-4 py-2",
    };

    // 极简风格 - 纯文字加下划线
    if (style === "underline") {
        return (
            <div className="absolute bottom-3 right-3 z-10">
                <div className="flex items-center space-x-3">
                    {tabs.map((tab, index) => (
                        <button
                            key={tab.key}
                            onClick={() => onTabChange(tab.key)}
                            className={`
                                ${sizeClasses[size]}
                                ${designSystem.typography.weight.medium}
                                ${designSystem.transitions.fast}
                                relative pb-1
                                ${
                                    activeTab === tab.key
                                        ? "text-gray-900"
                                        : "text-gray-500 hover:text-gray-700"
                                }
                            `}
                        >
                            {tab.label}

                            {/* 下划线指示器 */}
                            <div
                                className={`
                                absolute bottom-0 left-0 right-0 h-0.5 rounded-full
                                ${designSystem.transitions.fast}
                                ${
                                    activeTab === tab.key
                                        ? "bg-blue-500 opacity-100"
                                        : "bg-transparent opacity-0"
                                }
                            `}
                            />

                            {/* 悬停时的下划线 */}
                            {activeTab !== tab.key && (
                                <div
                                    className={`
                                    absolute bottom-0 left-0 right-0 h-0.5 rounded-full
                                    bg-gray-300 opacity-0 hover:opacity-50
                                    ${designSystem.transitions.fast}
                                `}
                                />
                            )}
                        </button>
                    ))}
                </div>
            </div>
        );
    }

    // 圆点风格 - 更加简洁
    if (style === "dot") {
        return (
            <div className="absolute bottom-3 right-3 z-10">
                <div className="flex items-center space-x-4">
                    {tabs.map((tab, index) => (
                        <button
                            key={tab.key}
                            onClick={() => onTabChange(tab.key)}
                            className={`
                                ${sizeClasses[size]}
                                ${designSystem.typography.weight.medium}
                                ${designSystem.transitions.fast}
                                relative flex items-center space-x-1.5
                                ${
                                    activeTab === tab.key
                                        ? "text-gray-900"
                                        : "text-gray-500 hover:text-gray-700"
                                }
                            `}
                        >
                            {/* 圆点指示器 */}
                            <div
                                className={`
                                w-1.5 h-1.5 rounded-full
                                ${designSystem.transitions.fast}
                                ${
                                    activeTab === tab.key
                                        ? "bg-blue-500"
                                        : "bg-gray-300 hover:bg-gray-400"
                                }
                            `}
                            />
                            <span>{tab.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        );
    }

    // 紧凑风格 - 带轻微背景
    if (style === "compact") {
        return (
            <div className="absolute bottom-2 right-2 z-10">
                <div className="flex bg-white/80 backdrop-blur-sm rounded-lg px-1 py-0.5 shadow-sm border border-gray-200/50">
                    {tabs.map((tab, index) => (
                        <button
                            key={tab.key}
                            onClick={() => onTabChange(tab.key)}
                            className={`
                                px-2 py-1 text-xs font-medium rounded-md
                                ${designSystem.transitions.fast}
                                ${
                                    activeTab === tab.key
                                        ? "text-blue-600 bg-blue-50"
                                        : "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
                                }
                            `}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>
        );
    }

    // 最简风格 - 纯文字
    return (
        <div className="absolute bottom-3 right-3 z-10">
            <div className="flex items-center space-x-3 text-xs">
                {tabs.map((tab, index) => (
                    <button
                        key={tab.key}
                        onClick={() => onTabChange(tab.key)}
                        className={`
                            ${designSystem.typography.weight.medium}
                            ${designSystem.transitions.fast}
                            ${
                                activeTab === tab.key
                                    ? "text-gray-900 opacity-100"
                                    : "text-gray-500 opacity-70 hover:opacity-90 hover:text-gray-700"
                            }
                        `}
                    >
                        {tab.label}
                        {index < tabs.length - 1 && (
                            <span className="ml-3 text-gray-300">|</span>
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default TabButtons;
