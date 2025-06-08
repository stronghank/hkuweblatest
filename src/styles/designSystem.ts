export const designSystem = {
    // 间距系统 (基于 4px 网格)
    spacing: {
        xs: "0.25rem", // 4px
        sm: "0.5rem", // 8px
        md: "0.75rem", // 12px
        lg: "1rem", // 16px
        xl: "1.25rem", // 20px
        "2xl": "1.5rem", // 24px
        "3xl": "2rem", // 32px
        "4xl": "2.5rem", // 40px
        "5xl": "3rem", // 48px
        "6xl": "4rem", // 64px
    },

    // 字体系统
    typography: {
        // 字体大小
        text: {
            xs: "text-xs", // 12px
            sm: "text-sm", // 14px
            base: "text-base", // 16px
            lg: "text-lg", // 18px
            xl: "text-xl", // 20px
            "2xl": "text-2xl", // 24px
            "3xl": "text-3xl", // 30px
            "4xl": "text-4xl", // 36px
        },
        // 字重
        weight: {
            normal: "font-normal", // 400
            medium: "font-medium", // 500
            semibold: "font-semibold", // 600
            bold: "font-bold", // 700
        },
        // 行高
        leading: {
            tight: "leading-tight", // 1.25
            normal: "leading-normal", // 1.5
            relaxed: "leading-relaxed", // 1.625
        },
    },

    // 阴影系统
    shadows: {
        sm: "shadow-sm",
        md: "shadow-md",
        lg: "shadow-lg",
        xl: "shadow-xl",
        inner: "shadow-inner",
    },

    // 圆角系统
    borderRadius: {
        sm: "rounded-sm", // 2px
        md: "rounded-md", // 6px
        lg: "rounded-lg", // 8px
        xl: "rounded-xl", // 12px
        "2xl": "rounded-2xl", // 16px
        full: "rounded-full",
    },

    // 颜色系统
    colors: {
        primary: {
            50: "bg-blue-50",
            100: "bg-blue-100",
            500: "bg-blue-500",
            600: "bg-blue-600",
            700: "bg-blue-700",
        },
        gray: {
            50: "bg-gray-50",
            100: "bg-gray-100",
            200: "bg-gray-200",
            300: "bg-gray-300",
            400: "bg-gray-400",
            500: "bg-gray-500",
            600: "bg-gray-600",
            700: "bg-gray-700",
            800: "bg-gray-800",
            900: "bg-gray-900",
        },
    },

    // 图标尺寸系统
    iconSizes: {
        xs: "w-3 h-3", // 12px
        sm: "w-4 h-4", // 16px
        md: "w-5 h-5", // 20px
        lg: "w-6 h-6", // 24px
        xl: "w-8 h-8", // 32px
        "2xl": "w-10 h-10", // 40px
        "3xl": "w-12 h-12", // 48px
    },

    // 过渡动画
    transitions: {
        fast: "transition-all duration-150 ease-in-out",
        normal: "transition-all duration-200 ease-in-out",
        slow: "transition-all duration-300 ease-in-out",
    },
} as const;

// 工具函数
export const getSpacing = (size: keyof typeof designSystem.spacing) =>
    designSystem.spacing[size];
export const getTextClass = (size: keyof typeof designSystem.typography.text) =>
    designSystem.typography.text[size];
export const getIconSize = (size: keyof typeof designSystem.iconSizes) =>
    designSystem.iconSizes[size];
