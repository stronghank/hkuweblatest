import { UAParser } from "ua-parser-js";
import _ from "lodash";
import prisma from "@/lib/prisma";
import { useEffect, useRef, useState } from "react";
import * as echarts from "echarts";
import PageHeader from "@/components/shared/PageHeader";

// TypeScript interfaces
interface TrendData {
    date?: string;
    week?: string;
    month?: string;
    pageViews: number;
}

interface ActiveUsersData {
    date?: string;
    week?: string;
    month?: string;
    uniqueUsers: number;
}

interface PageDistributionData {
    path: string;
    pageViews: number;
}

interface DeviceDistributionData {
    deviceType: string;
    pageViews: number;
}

interface SessionDurationData {
    date: string;
    avgDurationSeconds: number;
}

interface QueryTrendData {
    date: string;
    queryCount: number;
}

interface KeywordDistributionData {
    keyword: string;
    count: number;
}

interface HitRateData {
    date: string;
    hitRate: number;
}

interface ScoreData {
    date: string;
    avgScore?: number;
    bestScore?: number;
}

interface TopResultsData {
    resultId: string;
    count: number;
}

interface AnalysisData {
    pageViews: {
        dailyVisits: TrendData[];
        weeklyVisits: TrendData[];
        monthlyVisits: TrendData[];
        activeUsers: {
            daily: ActiveUsersData[];
            weekly: ActiveUsersData[];
            monthly: ActiveUsersData[];
        };
        pageDistribution: PageDistributionData[];
        deviceDistribution: DeviceDistributionData[];
        avgSessionDuration: {
            daily: SessionDurationData[];
        };
    };
    searchQueries: {
        queryTrend: QueryTrendData[];
        keywordDistribution: KeywordDistributionData[];
        hitRate: {
            daily: HitRateData[];
        };
        resultQuality: {
            dailyAvgScore: ScoreData[];
            dailyBestScore: ScoreData[];
        };
        topResults: TopResultsData[];
    };
    singleMetrics: {
        totalVisits: number;
        totalUniqueUsers: number;
        totalQueries: number;
        avgHitRate: number;
        avgSearchScore: number;
    };
}

const AnalysisBoard = ({ data }: { data: AnalysisData }) => {
    console.log(data);

    // Tab state for trend charts
    const [trendTab, setTrendTab] = useState("daily");

    // Chart refs
    const trendChartRef = useRef(null);
    const activeUsersRef = useRef(null);
    const pageDistributionRef = useRef(null);
    const deviceDistributionRef = useRef(null);
    const sessionDurationRef = useRef(null);
    const queryTrendRef = useRef(null);
    const keywordDistributionRef = useRef(null);
    const hitRateRef = useRef(null);
    const resultQualityRef = useRef(null);
    const topResultsRef = useRef(null);

    useEffect(() => {
        if (!data) return;

        // Trend Chart (Daily/Weekly/Monthly based on tab)
        const trendChart = echarts.init(trendChartRef.current);

        let chartData, chartTitle;
        switch (trendTab) {
            case "daily":
                chartData = data.pageViews.dailyVisits;
                chartTitle = "Daily Page Views Trend";
                break;
            case "weekly":
                chartData = data.pageViews.weeklyVisits;
                chartTitle = "Weekly Page Views Trend";
                break;
            case "monthly":
                chartData = data.pageViews.monthlyVisits;
                chartTitle = "Monthly Page Views Trend";
                break;
            default:
                chartData = data.pageViews.dailyVisits;
                chartTitle = "Daily Page Views Trend";
        }

        trendChart.setOption({
            title: {
                text: chartTitle,
                top: 10,
                left: "center",
            },
            tooltip: { trigger: "axis" },
            grid: {
                top: 50,
                left: 50,
                right: 50,
                bottom: 50,
                containLabel: true,
            },
            xAxis: {
                type: "category",
                data: chartData.map(
                    (item) => item.date || item.week || item.month
                ),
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

        // Active Users Chart
        const activeUsersChart = echarts.init(activeUsersRef.current);
        activeUsersChart.setOption({
            title: {
                text: "Active Users Trend",
                top: 10,
                left: "center",
            },
            tooltip: { trigger: "axis" },
            legend: {
                data: ["Daily Active", "Weekly Active", "Monthly Active"],
                top: 40,
            },
            grid: {
                top: 80,
                left: 50,
                right: 50,
                bottom: 50,
                containLabel: true,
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

        // Page Distribution Chart
        const pageDistributionChart = echarts.init(pageDistributionRef.current);
        pageDistributionChart.setOption({
            title: {
                text: "Page Access Distribution",
                top: 10,
                left: "center",
            },
            tooltip: {
                trigger: "item",
                formatter: "{a} <br/>{b}: {c} ({d}%)",
            },
            grid: {
                top: 50,
                left: 50,
                right: 50,
                bottom: 50,
                containLabel: true,
            },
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

        // Device Distribution Chart
        const deviceDistributionChart = echarts.init(
            deviceDistributionRef.current
        );
        deviceDistributionChart.setOption({
            title: {
                text: "Device Type Distribution",
                top: 10,
                left: "center",
            },
            tooltip: {
                trigger: "item",
                formatter: "{a} <br/>{b}: {c} ({d}%)",
            },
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

        // Session Duration Chart
        const sessionDurationChart = echarts.init(sessionDurationRef.current);
        sessionDurationChart.setOption({
            title: {
                text: "Average Session Duration",
                top: 10,
                left: "center",
            },
            tooltip: { trigger: "axis" },
            grid: {
                top: 50,
                left: 50,
                right: 50,
                bottom: 50,
                containLabel: true,
            },
            xAxis: {
                type: "category",
                data: data.pageViews.avgSessionDuration.daily.map(
                    (item) => item.date
                ),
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

        // Query Trend Chart
        const queryTrendChart = echarts.init(queryTrendRef.current);
        queryTrendChart.setOption({
            title: {
                text: "Search Query Trend",
                top: 10,
                left: "center",
            },
            tooltip: { trigger: "axis" },
            grid: {
                top: 50,
                left: 50,
                right: 50,
                bottom: 50,
                containLabel: true,
            },
            xAxis: {
                type: "category",
                data: data.searchQueries.queryTrend.map((item) => item.date),
            },
            yAxis: { type: "value" },
            series: [
                {
                    type: "line",
                    data: data.searchQueries.queryTrend.map(
                        (item) => item.queryCount
                    ),
                    smooth: true,
                },
            ],
        });

        // Keyword Distribution Chart
        const keywordDistributionChart = echarts.init(
            keywordDistributionRef.current
        );
        keywordDistributionChart.setOption({
            title: {
                text: "Search Keywords Distribution",
                top: 10,
                left: "center",
            },
            tooltip: { trigger: "axis" },
            grid: {
                top: 50,
                left: 50,
                right: 50,
                bottom: 80,
                containLabel: true,
            },
            xAxis: {
                type: "category",
                data: data.searchQueries.keywordDistribution.map(
                    (item) => item.keyword
                ),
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
        });

        // Hit Rate Chart
        const hitRateChart = echarts.init(hitRateRef.current);
        hitRateChart.setOption({
            title: {
                text: "Search Hit Rate",
                top: 10,
                left: "center",
            },
            tooltip: { trigger: "axis" },
            grid: {
                top: 50,
                left: 50,
                right: 50,
                bottom: 50,
                containLabel: true,
            },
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
                    data: data.searchQueries.hitRate.daily.map(
                        (item) => item.hitRate
                    ),
                    smooth: true,
                },
            ],
        });

        // Result Quality Chart
        const resultQualityChart = echarts.init(resultQualityRef.current);
        resultQualityChart.setOption({
            title: {
                text: "Search Result Quality",
                top: 10,
                left: "center",
            },
            tooltip: { trigger: "axis" },
            legend: {
                data: ["Average Score", "Best Score"],
                top: 40,
                left: "center",
            },
            grid: {
                top: 80,
                left: 50,
                right: 50,
                bottom: 50,
                containLabel: true,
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

        // Top Results Chart - Sort by count and take top 10
        const topResultsChart = echarts.init(topResultsRef.current);
        const sortedTopResults = data.searchQueries.topResults
            .sort((a, b) => b.count - a.count)
            .slice(0, 10);

        topResultsChart.setOption({
            title: {
                text: "Top 10 Popular Search Results",
                top: 10,
                left: "center",
            },
            tooltip: { trigger: "axis" },
            grid: {
                top: 50,
                left: 50,
                right: 50,
                bottom: 80,
                containLabel: true,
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
        });

        // Cleanup function
        return () => {
            trendChart.dispose();
            activeUsersChart.dispose();
            pageDistributionChart.dispose();
            deviceDistributionChart.dispose();
            sessionDurationChart.dispose();
            queryTrendChart.dispose();
            keywordDistributionChart.dispose();
            hitRateChart.dispose();
            resultQualityChart.dispose();
            topResultsChart.dispose();
        };
    }, [data, trendTab]);

    return (
        <div className="mx-auto bg-gray-50 min-h-screen py-8 px-4 sm:px-6 lg:px-8">
            <PageHeader
                title="Analysis Dashboard"
                subtitle="Tracking and analysis user behavior"
            />

            {/* Single Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-8">
                <div className="bg-white p-5 rounded-lg shadow-sm text-center">
                    <h3 className="text-sm font-medium text-gray-600 mb-2">
                        Total Visits
                    </h3>{" "}
                    <p className="text-2xl font-bold text-blue-600">
                        {data?.singleMetrics?.totalVisits || 0}
                    </p>
                </div>
                <div className="bg-white p-5 rounded-lg shadow-sm text-center">
                    <h3 className="text-sm font-medium text-gray-600 mb-2">
                        Unique Users
                    </h3>
                    <p className="text-2xl font-bold text-green-600">
                        {data?.singleMetrics?.totalUniqueUsers || 0}
                    </p>
                </div>
                <div className="bg-white p-5 rounded-lg shadow-sm text-center">
                    <h3 className="text-sm font-medium text-gray-600 mb-2">
                        Total Queries
                    </h3>
                    <p className="text-2xl font-bold text-purple-600">
                        {data?.singleMetrics?.totalQueries || 0}
                    </p>
                </div>
                <div className="bg-white p-5 rounded-lg shadow-sm text-center">
                    <h3 className="text-sm font-medium text-gray-600 mb-2">
                        Average Hit Rate
                    </h3>
                    <p className="text-2xl font-bold text-orange-600">
                        {((data?.singleMetrics?.avgHitRate || 0) * 100).toFixed(
                            1
                        )}
                        %
                    </p>
                </div>
                <div className="bg-white p-5 rounded-lg shadow-sm text-center">
                    <h3 className="text-sm font-medium text-gray-600 mb-2">
                        Average Search Score
                    </h3>
                    <p className="text-2xl font-bold text-pink-600">
                        {(data?.singleMetrics?.avgSearchScore || 0).toFixed(3)}
                    </p>
                </div>
            </div>

            {/* Chart Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* Trend Chart with Tabs */}
                <div className="bg-white rounded-lg shadow-sm p-4 flex flex-col">
                    {/* Tab Buttons */}
                    <div className="flex mb-4 border-b border-gray-200 flex-shrink-0">
                        <button
                            onClick={() => setTrendTab("daily")}
                            className={`px-4 py-2 mr-2 rounded-t-md transition-colors ${
                                trendTab === "daily"
                                    ? "bg-blue-600 text-white"
                                    : "text-gray-600 hover:text-blue-600"
                            }`}
                        >
                            Daily
                        </button>
                        <button
                            onClick={() => setTrendTab("weekly")}
                            className={`px-4 py-2 mr-2 rounded-t-md transition-colors ${
                                trendTab === "weekly"
                                    ? "bg-blue-600 text-white"
                                    : "text-gray-600 hover:text-blue-600"
                            }`}
                        >
                            Weekly
                        </button>
                        <button
                            onClick={() => setTrendTab("monthly")}
                            className={`px-4 py-2 rounded-t-md transition-colors ${
                                trendTab === "monthly"
                                    ? "bg-blue-600 text-white"
                                    : "text-gray-600 hover:text-blue-600"
                            }`}
                        >
                            Monthly
                        </button>
                    </div>
                    {/* Chart Container */}
                    <div
                        ref={trendChartRef}
                        className="w-full flex-1 min-h-[280px]"
                    ></div>
                </div>

                {/* All other charts with consistent white card styling */}
                <div className="bg-white rounded-lg shadow-sm p-4">
                    <div ref={activeUsersRef} className="w-full h-80"></div>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-4">
                    <div
                        ref={pageDistributionRef}
                        className="w-full h-80"
                    ></div>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-4">
                    <div
                        ref={deviceDistributionRef}
                        className="w-full h-80"
                    ></div>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-4">
                    <div ref={sessionDurationRef} className="w-full h-80"></div>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-4">
                    <div ref={queryTrendRef} className="w-full h-80"></div>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-4">
                    <div
                        ref={keywordDistributionRef}
                        className="w-full h-80"
                    ></div>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-4">
                    <div ref={hitRateRef} className="w-full h-80"></div>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-4">
                    <div ref={resultQualityRef} className="w-full h-80"></div>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-4">
                    <div ref={topResultsRef} className="w-full h-80"></div>
                </div>
            </div>
        </div>
    );
};

// Helper function to get date range (last 30 days)
const getDateRange = () => {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(endDate.getDate() - 30);
    return { startDate, endDate };
};

// Helper function to format date as YYYY-MM-DD
const formatDate = (date: Date): string => {
    if (!(date instanceof Date) || isNaN(date.getTime())) {
        throw new Error("Invalid date provided");
    }

    const parts = date.toISOString().split("T");
    if (!parts[0]) {
        throw new Error("Failed to format date");
    }

    return parts[0];
};

// Helper function to get week number (e.g., 2025-W22)
const getWeekNumber = (date: Date) => {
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

// Helper function to get month (e.g., 2025-06)
const getMonth = (date: Date) => {
    const d = new Date(date);
    return `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, "0")}`;
};

const getPagePath = (path: string) => {
    return path.split("?")[0]; // Remove query parameters
};

export async function getServerSideProps() {
    // Fetch PageView data
    const pageViews = await prisma.pageView.findMany({
        select: {
            timestamp: true,
            path: true,
            userId: true,
            sessionId: true,
            userAgent: true,
        },
    });

    // Fetch SearchQuery data
    const searchQueries = await prisma.searchQuery.findMany({
        select: {
            timestamp: true,
            query: true,
            keywords: true,
            userId: true,
            resultsCount: true,
            top5Results: true,
            top5AvgScore: true,
            bestScore: true,
        },
    });

    // Process PageView data with Lodash
    const parser = new UAParser(); // Updated visit calculation: sessionId + date = 1 visit
    const calculateVisits = (groupingFn: (pv: any) => string) => {
        const groupedData = _.groupBy(pageViews, groupingFn);
        return _.map(groupedData, (pvs, key) => {
            // Group by sessionId within each time period, then count unique sessions per day
            const sessionsByDate = _.groupBy(
                pvs,
                (pv) => `${pv.sessionId}-${formatDate(pv.timestamp)}`
            );
            const visitCount = Object.keys(sessionsByDate).length;

            if (groupingFn === ((pv: any) => formatDate(pv.timestamp))) {
                return { date: key, pageViews: visitCount };
            } else if (
                groupingFn === ((pv: any) => getWeekNumber(pv.timestamp))
            ) {
                return { week: key, pageViews: visitCount };
            } else {
                return { month: key, pageViews: visitCount };
            }
        });
    };

    // Calculate total visits using session-based logic
    const totalVisits = _.uniq(
        _.map(pageViews, (pv) => `${pv.sessionId}-${formatDate(pv.timestamp)}`)
    ).length;

    const pageViewsData = {
        dailyVisits: calculateVisits((pv) => formatDate(pv.timestamp)),
        weeklyVisits: calculateVisits((pv) => getWeekNumber(pv.timestamp)),
        monthlyVisits: calculateVisits((pv) => getMonth(pv.timestamp)),
        activeUsers: {
            daily: _.map(
                _.groupBy(pageViews, (pv) => formatDate(pv.timestamp)),
                (pvs, date) => ({
                    date: date || "",
                    uniqueUsers: _.uniqBy(pvs, "userId").length,
                })
            ),
            weekly: _.map(
                _.groupBy(pageViews, (pv) => getWeekNumber(pv.timestamp)),
                (pvs, week) => ({
                    week: week || "",
                    uniqueUsers: _.uniqBy(pvs, "userId").length,
                })
            ),
            monthly: _.map(
                _.groupBy(pageViews, (pv) => getMonth(pv.timestamp)),
                (pvs, month) => ({
                    month: month || "",
                    uniqueUsers: _.uniqBy(pvs, "userId").length,
                })
            ),
        },
        pageDistribution: _.map(
            _.countBy(pageViews, (pv) => getPagePath(pv.path)),
            (pageViews, path) => ({ path, pageViews })
        ),
        deviceDistribution: _.map(
            _.countBy(pageViews, (pv) => {
                parser.setUA(pv.userAgent);
                return parser.getDevice().type || "Desktop";
            }),
            (pageViews, deviceType) => ({ deviceType, pageViews })
        ),
        avgSessionDuration: {
            daily: _.map(
                _.groupBy(pageViews, (pv) => formatDate(pv.timestamp)),
                (pvs, date) => {
                    const sessions = _.groupBy(pvs, "sessionId");
                    const durations = _.map(sessions, (session) => {
                        const timestamps = _.map(session, "timestamp");
                        const max_timestamp = _.max(timestamps)?.getTime() || 0;
                        const min_timestamp = _.min(timestamps)?.getTime() || 0;
                        return (max_timestamp - min_timestamp) / 1000;
                    });
                    return {
                        date,
                        avgDurationSeconds: durations.length
                            ? _.mean(durations)
                            : 0,
                    };
                }
            ),
        },
    };

    // Process SearchQuery data with Lodash
    const searchQueriesData = {
        queryTrend: _.map(
            _.countBy(searchQueries, (sq) => formatDate(sq.timestamp)),
            (queryCount, date) => ({ date, queryCount })
        ),
        keywordDistribution: _.map(
            _.countBy(_.flatMap(searchQueries, (sq) => sq.keywords || [])),
            (count, keyword) => ({ keyword, count })
        ),
        hitRate: {
            daily: _.map(
                _.groupBy(searchQueries, (sq) => formatDate(sq.timestamp)),
                (sqs, date) => ({
                    date,
                    hitRate: sqs.length
                        ? _.meanBy(sqs, (sq) => (sq.resultsCount > 0 ? 1 : 0))
                        : 0,
                })
            ),
        },
        resultQuality: {
            dailyAvgScore: _.map(
                _.groupBy(searchQueries, (sq) => formatDate(sq.timestamp)),
                (sqs, date) => ({
                    date,
                    avgScore: sqs.length
                        ? _.meanBy(sqs, (sq) =>
                              sq.top5AvgScore != -1 ? sq.top5AvgScore : null
                          )
                        : 0,
                })
            ),
            dailyBestScore: _.map(
                _.groupBy(searchQueries, (sq) => formatDate(sq.timestamp)),
                (sqs, date) => ({
                    date,
                    bestScore: sqs.length
                        ? _.meanBy(sqs, (sqs) =>
                              sqs.bestScore != -1 ? sqs.bestScore : null
                          )
                        : 0,
                })
            ),
        },
        topResults: _.map(
            _.countBy(_.flatMap(searchQueries, (sq) => sq.top5Results || [])),
            (count, resultId) => ({ resultId, count })
        ),
    }; // Single Metrics - Updated with new visit calculation
    const singleMetrics = {
        totalVisits: totalVisits, // Use session-based visit count
        totalUniqueUsers: _.uniqBy(pageViews, "userId").length,
        totalQueries: searchQueries.length,
        avgHitRate: searchQueries.length
            ? _.meanBy(searchQueries, (sq) => (sq.resultsCount > 0 ? 1 : 0))
            : 0,
        avgSearchScore: searchQueries.length
            ? _.meanBy(searchQueries, (sq) =>
                  sq.top5AvgScore != -1 ? sq.top5AvgScore : 0
              )
            : 0,
    };

    // Combine data
    const data = {
        pageViews: pageViewsData,
        searchQueries: searchQueriesData,
        singleMetrics,
    };

    return {
        props: {
            data,
        },
    };
}

export default AnalysisBoard;
