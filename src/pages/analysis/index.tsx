import { UAParser } from "ua-parser-js";
import _ from "lodash";
import prisma from "@/lib/prisma";
import { useEffect, useRef, useState } from "react";
import * as echarts from "echarts";
import PageHeader from "@/components/shared/PageHeader";
import { AnalysisData } from "@/types/analysis";
import MetricsSection from "@/components/analysis/MetricsSection";
import { useCharts } from "@/hooks/useCharts";

const AnalysisBoard = ({ data }: { data: AnalysisData }) => {
    console.log(data);

    // Tab state for trend charts
    const [trendTab, setTrendTab] = useState("daily");

    const chartRefs = useCharts(data, trendTab);

    return (
        <div className="mx-auto bg-gray-50 min-h-screen py-8 px-4 sm:px-6 lg:px-8">
            <PageHeader
                title="Analysis Dashboard"
                subtitle="Tracking and analysis user behavior"
            />

            <MetricsSection data={data} />

            {/* Enhanced Chart Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Trend Chart with Tabs */}
                <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 p-6 flex flex-col">
                    {/* Tab Buttons */}
                    <div className="flex mb-6 bg-gray-50 rounded-lg p-1 flex-shrink-0">
                        <button
                            onClick={() => setTrendTab("daily")}
                            className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                                trendTab === "daily"
                                    ? "bg-white text-blue-600 shadow-sm"
                                    : "text-gray-600 hover:text-blue-600 hover:bg-white/50"
                            }`}
                        >
                            Daily
                        </button>
                        <button
                            onClick={() => setTrendTab("weekly")}
                            className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                                trendTab === "weekly"
                                    ? "bg-white text-blue-600 shadow-sm"
                                    : "text-gray-600 hover:text-blue-600 hover:bg-white/50"
                            }`}
                        >
                            Weekly
                        </button>
                        <button
                            onClick={() => setTrendTab("monthly")}
                            className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                                trendTab === "monthly"
                                    ? "bg-white text-blue-600 shadow-sm"
                                    : "text-gray-600 hover:text-blue-600 hover:bg-white/50"
                            }`}
                        >
                            Monthly
                        </button>
                    </div>
                    {/* Chart Container */}
                    <div
                        ref={chartRefs.trendChartRef}
                        className="w-full flex-1 min-h-[320px] rounded-lg"
                    ></div>
                </div>

                {/* All other charts with enhanced card styling */}
                <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 p-6">
                    <div
                        ref={chartRefs.activeUsersRef}
                        className="w-full h-80 rounded-lg"
                    ></div>
                </div>
                <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 p-6">
                    <div
                        ref={chartRefs.pageDistributionRef}
                        className="w-full h-80 rounded-lg"
                    ></div>
                </div>
                <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 p-6">
                    <div
                        ref={chartRefs.deviceDistributionRef}
                        className="w-full h-80 rounded-lg"
                    ></div>
                </div>
                <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 p-6">
                    <div
                        ref={chartRefs.sessionDurationRef}
                        className="w-full h-80 rounded-lg"
                    ></div>
                </div>
                <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 p-6">
                    <div
                        ref={chartRefs.queryTrendRef}
                        className="w-full h-80 rounded-lg"
                    ></div>
                </div>
                <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 p-6">
                    <div
                        ref={chartRefs.keywordDistributionRef}
                        className="w-full h-80 rounded-lg"
                    ></div>
                </div>
                <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 p-6">
                    <div
                        ref={chartRefs.hitRateRef}
                        className="w-full h-80 rounded-lg"
                    ></div>
                </div>
                <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 p-6">
                    <div
                        ref={chartRefs.resultQualityRef}
                        className="w-full h-80 rounded-lg"
                    ></div>
                </div>
                <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 p-6">
                    <div
                        ref={chartRefs.topResultsRef}
                        className="w-full h-80 rounded-lg"
                    ></div>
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
