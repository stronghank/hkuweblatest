/**
 * Helper function to get date range (last 30 days)
 */
export const getDateRange = () => {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(endDate.getDate() - 30);
    return { startDate, endDate };
};

/**
 * Helper function to format date as YYYY-MM-DD
 */
export const formatDate = (date: Date): string => {
    if (!(date instanceof Date) || isNaN(date.getTime())) {
        throw new Error("Invalid date provided");
    }

    const parts = date.toISOString().split("T");
    if (!parts[0]) {
        throw new Error("Failed to format date");
    }

    return parts[0];
};

/**
 * Helper function to get week number (e.g., 2025-W22)
 */
export const getWeekNumber = (date: Date): string => {
    const d = new Date(date);
    const year = d.getFullYear();
    const startOfYear = new Date(year, 0, 1);
    const weekNumber = Math.ceil(
        ((d.getTime() - startOfYear.getTime()) / 86400000 +
            startOfYear.getDay() +
            1) /
            7
    );
    return `${year}-W${weekNumber.toString().padStart(2, "0")}`;
};

/**
 * Helper function to get month (e.g., 2025-06)
 */
export const getMonth = (date: Date): string => {
    const d = new Date(date);
    return `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, "0")}`;
};

/**
 * Helper function to extract page path without query parameters
 */
export const getPagePath = (path: string): string => {
    const pagePath = path.split("?")[0];

    if (!pagePath) {
        throw new Error("Failed to extract page path");
    }

    return pagePath;
};
