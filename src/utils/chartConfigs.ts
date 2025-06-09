import { AnalysisData, TrendData } from "@/types/analysis";

// 通用配置基础
const baseConfig = {
    grid: {
        top: 50,
        left: 50,
        right: 50,
        bottom: 50,
        containLabel: true,
    },
    tooltip: { trigger: "axis" },
};

const basePieConfig = {
    tooltip: {
        trigger: "item",
        formatter: "{a} <br/>{b}: {c} ({d}%)",
    },
};

// 趋势图表配置
export const createTrendChartConfig = (
    chartData: TrendData[],
    chartTitle: string
) => ({
    title: {
        text: chartTitle,
        top: 10,
        left: "center",
    },
    ...baseConfig,
    xAxis: {
        type: "category",
        data: chartData.map((item) => item.date || item.week || item.month),
    },
    yAxis: { type: "value" },
    series: [
        {
            type: "line",
            data: chartData.map((item) => item.pageViews),
            smooth: true,
        },
    ],
});

// 活跃用户图表配置
export const createActiveUsersConfig = (data: AnalysisData) => ({
    title: {
        text: "Active Users Trend",
        top: 10,
        left: "center",
    },
    ...baseConfig,
    legend: {
        data: ["Daily Active", "Weekly Active", "Monthly Active"],
        top: 40,
    },
    grid: {
        ...baseConfig.grid,
        top: 80,
    },
    xAxis: {
        type: "category",
        data: data.pageViews.activeUsers.daily.map((item) => item.date),
    },
    yAxis: { type: "value" },
    series: [
        {
            name: "Daily Active",
            type: "line",
            data: data.pageViews.activeUsers.daily.map(
                (item) => item.uniqueUsers
            ),
            smooth: true,
        },
    ],
});

// 页面分布饼图配置
export const createPageDistributionConfig = (data: AnalysisData) => ({
    title: {
        text: "Page Access Distribution",
        top: 10,
        left: "center",
    },
    ...basePieConfig,
    grid: baseConfig.grid,
    series: [
        {
            name: "Page Access",
            type: "pie",
            radius: "50%",
            center: ["50%", "60%"],
            data: data.pageViews.pageDistribution.map((item) => ({
                name: item.path,
                value: item.pageViews,
            })),
            emphasis: {
                itemStyle: {
                    shadowBlur: 10,
                    shadowOffsetX: 0,
                    shadowColor: "rgba(0, 0, 0, 0.5)",
                },
            },
        },
    ],
});

// 设备分布饼图配置
export const createDeviceDistributionConfig = (data: AnalysisData) => ({
    title: {
        text: "Device Type Distribution",
        top: 10,
        left: "center",
    },
    ...basePieConfig,
    series: [
        {
            name: "Device Type",
            type: "pie",
            radius: "50%",
            center: ["50%", "60%"],
            data: data.pageViews.deviceDistribution.map((item) => ({
                name: item.deviceType,
                value: item.pageViews,
            })),
            emphasis: {
                itemStyle: {
                    shadowBlur: 10,
                    shadowOffsetX: 0,
                    shadowColor: "rgba(0, 0, 0, 0.5)",
                },
            },
        },
    ],
});

// 会话时长图表配置
export const createSessionDurationConfig = (data: AnalysisData) => ({
    title: {
        text: "Average Session Duration",
        top: 10,
        left: "center",
    },
    ...baseConfig,
    xAxis: {
        type: "category",
        data: data.pageViews.avgSessionDuration.daily.map((item) => item.date),
    },
    yAxis: {
        type: "value",
        name: "Duration (seconds)",
    },
    series: [
        {
            type: "line",
            data: data.pageViews.avgSessionDuration.daily.map(
                (item) => item.avgDurationSeconds
            ),
            smooth: true,
        },
    ],
});

// 查询趋势图表配置
export const createQueryTrendConfig = (data: AnalysisData) => ({
    title: {
        text: "Search Query Trend",
        top: 10,
        left: "center",
    },
    ...baseConfig,
    xAxis: {
        type: "category",
        data: data.searchQueries.queryTrend.map((item) => item.date),
    },
    yAxis: { type: "value" },
    series: [
        {
            type: "line",
            data: data.searchQueries.queryTrend.map((item) => item.queryCount),
            smooth: true,
        },
    ],
});

// 关键词分布图表配置
export const createKeywordDistributionConfig = (data: AnalysisData) => {
    const sortedKeywordDistribution = data.searchQueries.keywordDistribution
        .sort((a, b) => b.count - a.count)
        .slice(0, 10);

    return {
        title: {
            text: "Search Keywords Distribution",
            top: 10,
            left: "center",
        },
        ...baseConfig,
        grid: {
            ...baseConfig.grid,
            bottom: 80,
        },
        xAxis: {
            type: "category",
            data: sortedKeywordDistribution.map((item) => item.keyword),
            axisLabel: {
                rotate: 45,
            },
        },
        yAxis: { type: "value" },
        series: [
            {
                type: "bar",
                data: data.searchQueries.keywordDistribution.map(
                    (item) => item.count
                ),
                itemStyle: {
                    color: "#5470c6",
                },
            },
        ],
    };
};

// 命中率图表配置
export const createHitRateConfig = (data: AnalysisData) => ({
    title: {
        text: "Search Hit Rate",
        top: 10,
        left: "center",
    },
    ...baseConfig,
    xAxis: {
        type: "category",
        data: data.searchQueries.hitRate.daily.map((item) => item.date),
    },
    yAxis: {
        type: "value",
        min: 0,
        max: 1,
        axisLabel: {
            formatter: "{value}",
        },
    },
    series: [
        {
            type: "line",
            data: data.searchQueries.hitRate.daily.map((item) => item.hitRate),
            smooth: true,
        },
    ],
});

// 结果质量图表配置
export const createResultQualityConfig = (data: AnalysisData) => ({
    title: {
        text: "Search Result Quality",
        top: 10,
        left: "center",
    },
    ...baseConfig,
    legend: {
        data: ["Average Score", "Best Score"],
        top: 40,
        left: "center",
    },
    grid: {
        ...baseConfig.grid,
        top: 80,
    },
    xAxis: {
        type: "category",
        data: data.searchQueries.resultQuality.dailyAvgScore.map(
            (item) => item.date
        ),
    },
    yAxis: { type: "value" },
    series: [
        {
            name: "Average Score",
            type: "line",
            data: data.searchQueries.resultQuality.dailyAvgScore.map(
                (item) => item.avgScore
            ),
            smooth: true,
        },
        {
            name: "Best Score",
            type: "line",
            data: data.searchQueries.resultQuality.dailyBestScore.map(
                (item) => item.bestScore
            ),
            smooth: true,
        },
    ],
});

// 热门结果图表配置
export const createTopResultsConfig = (data: AnalysisData) => {
    const sortedTopResults = data.searchQueries.topResults
        .sort((a, b) => b.count - a.count)
        .slice(0, 10);

    return {
        title: {
            text: "Top 10 Popular Search Results",
            top: 10,
            left: "center",
        },
        ...baseConfig,
        grid: {
            ...baseConfig.grid,
            bottom: 80,
        },
        xAxis: {
            type: "category",
            data: sortedTopResults.map((item) => item.resultId),
            axisLabel: {
                rotate: 45,
            },
        },
        yAxis: { type: "value" },
        series: [
            {
                type: "bar",
                data: sortedTopResults.map((item) => item.count),
                itemStyle: {
                    color: "#91cc75",
                },
            },
        ],
    };
};
