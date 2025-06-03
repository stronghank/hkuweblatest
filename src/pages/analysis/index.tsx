import { UAParser } from "ua-parser-js";
import _ from "lodash";
import prisma from "@/lib/prisma";
import { useEffect, useRef } from "react";
import * as echarts from "echarts";

const AnalysisBoard = ({ data }) => {
    // Chart refs
    const dailyTrendRef = useRef(null);
    const weeklyTrendRef = useRef(null);
    const monthlyTrendRef = useRef(null);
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

        // 1. 日访问量趋势
        const dailyTrendChart = echarts.init(dailyTrendRef.current);
        dailyTrendChart.setOption({
            title: { text: "日访问量趋势" },
            tooltip: { trigger: "axis" },
            xAxis: {
                type: "category",
                data: data.pageViews.dailyTrend.map((item) => item.date),
            },
            yAxis: { type: "value" },
            series: [
                {
                    type: "line",
                    data: data.pageViews.dailyTrend.map(
                        (item) => item.pageViews
                    ),
                    smooth: true,
                },
            ],
        });

        // 2. 周访问量趋势
        const weeklyTrendChart = echarts.init(weeklyTrendRef.current);
        weeklyTrendChart.setOption({
            title: { text: "周访问量趋势" },
            tooltip: { trigger: "axis" },
            xAxis: {
                type: "category",
                data: data.pageViews.weeklyTrend.map((item) => item.week),
            },
            yAxis: { type: "value" },
            series: [
                {
                    type: "line",
                    data: data.pageViews.weeklyTrend.map(
                        (item) => item.pageViews
                    ),
                    smooth: true,
                },
            ],
        });

        // 3. 月访问量趋势
        const monthlyTrendChart = echarts.init(monthlyTrendRef.current);
        monthlyTrendChart.setOption({
            title: { text: "月访问量趋势" },
            tooltip: { trigger: "axis" },
            xAxis: {
                type: "category",
                data: data.pageViews.monthlyTrend.map((item) => item.month),
            },
            yAxis: { type: "value" },
            series: [
                {
                    type: "line",
                    data: data.pageViews.monthlyTrend.map(
                        (item) => item.pageViews
                    ),
                    smooth: true,
                },
            ],
        });

        // 4. 活跃用户数
        const activeUsersChart = echarts.init(activeUsersRef.current);
        activeUsersChart.setOption({
            title: { text: "活跃用户数趋势" },
            tooltip: { trigger: "axis" },
            legend: { data: ["日活跃", "周活跃", "月活跃"] },
            xAxis: {
                type: "category",
                data: data.pageViews.activeUsers.daily.map((item) => item.date),
            },
            yAxis: { type: "value" },
            series: [
                {
                    name: "日活跃",
                    type: "line",
                    data: data.pageViews.activeUsers.daily.map(
                        (item) => item.uniqueUsers
                    ),
                    smooth: true,
                },
            ],
        });

        // 5. 页面访问分布 (饼图)
        const pageDistributionChart = echarts.init(pageDistributionRef.current);
        pageDistributionChart.setOption({
            title: { text: "页面访问分布" },
            tooltip: {
                trigger: "item",
                formatter: "{a} <br/>{b}: {c} ({d}%)",
            },
            series: [
                {
                    name: "页面访问",
                    type: "pie",
                    radius: "50%",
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

        // 6. 设备类型分布
        const deviceDistributionChart = echarts.init(
            deviceDistributionRef.current
        );
        deviceDistributionChart.setOption({
            title: { text: "设备类型分布" },
            tooltip: {
                trigger: "item",
                formatter: "{a} <br/>{b}: {c} ({d}%)",
            },
            series: [
                {
                    name: "设备类型",
                    type: "pie",
                    radius: "50%",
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

        // 7. 会话时长
        const sessionDurationChart = echarts.init(sessionDurationRef.current);
        sessionDurationChart.setOption({
            title: { text: "平均会话时长" },
            tooltip: { trigger: "axis" },
            xAxis: {
                type: "category",
                data: data.pageViews.avgSessionDuration.daily.map(
                    (item) => item.date
                ),
            },
            yAxis: {
                type: "value",
                name: "时长(秒)",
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

        // 8. 搜索查询量趋势
        const queryTrendChart = echarts.init(queryTrendRef.current);
        queryTrendChart.setOption({
            title: { text: "搜索查询量趋势" },
            tooltip: { trigger: "axis" },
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

        // 9. 搜索关键词分布 (柱状图)
        const keywordDistributionChart = echarts.init(
            keywordDistributionRef.current
        );
        keywordDistributionChart.setOption({
            title: { text: "搜索关键词分布" },
            tooltip: { trigger: "axis" },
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

        // 10. 搜索命中率
        const hitRateChart = echarts.init(hitRateRef.current);
        hitRateChart.setOption({
            title: { text: "搜索命中率" },
            tooltip: { trigger: "axis" },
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

        // 11. 搜索结果质量
        const resultQualityChart = echarts.init(resultQualityRef.current);
        resultQualityChart.setOption({
            title: { text: "搜索结果质量" },
            tooltip: { trigger: "axis" },
            legend: { data: ["平均得分", "最佳得分"] },
            xAxis: {
                type: "category",
                data: data.searchQueries.resultQuality.dailyAvgScore.map(
                    (item) => item.date
                ),
            },
            yAxis: { type: "value" },
            series: [
                {
                    name: "平均得分",
                    type: "line",
                    data: data.searchQueries.resultQuality.dailyAvgScore.map(
                        (item) => item.avgScore
                    ),
                    smooth: true,
                },
                {
                    name: "最佳得分",
                    type: "line",
                    data: data.searchQueries.resultQuality.dailyBestScore.map(
                        (item) => item.bestScore
                    ),
                    smooth: true,
                },
            ],
        });

        // 12. 热门搜索结果
        const topResultsChart = echarts.init(topResultsRef.current);
        topResultsChart.setOption({
            title: { text: "热门搜索结果" },
            tooltip: { trigger: "axis" },
            xAxis: {
                type: "category",
                data: data.searchQueries.topResults.map(
                    (item) => item.resultId
                ),
                axisLabel: {
                    rotate: 45,
                },
            },
            yAxis: { type: "value" },
            series: [
                {
                    type: "bar",
                    data: data.searchQueries.topResults.map(
                        (item) => item.count
                    ),
                    itemStyle: {
                        color: "#91cc75",
                    },
                },
            ],
        });

        // 清理函数
        return () => {
            dailyTrendChart.dispose();
            weeklyTrendChart.dispose();
            monthlyTrendChart.dispose();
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
    }, [data]);

    return (
        <div style={{ padding: "20px" }}>
            <h1>网站分析仪表板</h1>

            {/* 单项指标概览 */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(5, 1fr)",
                    gap: "20px",
                    marginBottom: "30px",
                }}
            >
                <div
                    style={{
                        background: "#f5f5f5",
                        padding: "20px",
                        borderRadius: "8px",
                        textAlign: "center",
                    }}
                >
                    <h3>总访问量</h3>
                    <p
                        style={{
                            fontSize: "24px",
                            fontWeight: "bold",
                            color: "#1890ff",
                        }}
                    >
                        {data?.singleMetrics?.totalPageViews || 0}
                    </p>
                </div>
                <div
                    style={{
                        background: "#f5f5f5",
                        padding: "20px",
                        borderRadius: "8px",
                        textAlign: "center",
                    }}
                >
                    <h3>独立用户</h3>
                    <p
                        style={{
                            fontSize: "24px",
                            fontWeight: "bold",
                            color: "#52c41a",
                        }}
                    >
                        {data?.singleMetrics?.totalUniqueUsers || 0}
                    </p>
                </div>
                <div
                    style={{
                        background: "#f5f5f5",
                        padding: "20px",
                        borderRadius: "8px",
                        textAlign: "center",
                    }}
                >
                    <h3>总查询数</h3>
                    <p
                        style={{
                            fontSize: "24px",
                            fontWeight: "bold",
                            color: "#722ed1",
                        }}
                    >
                        {data?.singleMetrics?.totalQueries || 0}
                    </p>
                </div>
                <div
                    style={{
                        background: "#f5f5f5",
                        padding: "20px",
                        borderRadius: "8px",
                        textAlign: "center",
                    }}
                >
                    <h3>平均命中率</h3>
                    <p
                        style={{
                            fontSize: "24px",
                            fontWeight: "bold",
                            color: "#fa8c16",
                        }}
                    >
                        {((data?.singleMetrics?.avgHitRate || 0) * 100).toFixed(
                            1
                        )}
                        %
                    </p>
                </div>
                <div
                    style={{
                        background: "#f5f5f5",
                        padding: "20px",
                        borderRadius: "8px",
                        textAlign: "center",
                    }}
                >
                    <h3>平均搜索得分</h3>
                    <p
                        style={{
                            fontSize: "24px",
                            fontWeight: "bold",
                            color: "#eb2f96",
                        }}
                    >
                        {(data?.singleMetrics?.avgSearchScore || 0).toFixed(3)}
                    </p>
                </div>
            </div>

            {/* 图表网格 */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, 1fr)",
                    gap: "20px",
                }}
            >
                {/* 网站访问量相关指标 */}
                <div
                    ref={dailyTrendRef}
                    style={{ width: "100%", height: "400px" }}
                ></div>
                <div
                    ref={weeklyTrendRef}
                    style={{ width: "100%", height: "400px" }}
                ></div>
                <div
                    ref={monthlyTrendRef}
                    style={{ width: "100%", height: "400px" }}
                ></div>
                <div
                    ref={activeUsersRef}
                    style={{ width: "100%", height: "400px" }}
                ></div>
                <div
                    ref={pageDistributionRef}
                    style={{ width: "100%", height: "400px" }}
                ></div>
                <div
                    ref={deviceDistributionRef}
                    style={{ width: "100%", height: "400px" }}
                ></div>
                <div
                    ref={sessionDurationRef}
                    style={{ width: "100%", height: "400px" }}
                ></div>

                {/* 搜索性能相关指标 */}
                <div
                    ref={queryTrendRef}
                    style={{ width: "100%", height: "400px" }}
                ></div>
                <div
                    ref={keywordDistributionRef}
                    style={{ width: "100%", height: "400px" }}
                ></div>
                <div
                    ref={hitRateRef}
                    style={{ width: "100%", height: "400px" }}
                ></div>
                <div
                    ref={resultQualityRef}
                    style={{ width: "100%", height: "400px" }}
                ></div>
                <div
                    ref={topResultsRef}
                    style={{ width: "100%", height: "400px" }}
                ></div>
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
const formatDate = (date: Date) => date.toISOString().split("T")[0];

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

export async function getServerSideProps() {
    const { startDate, endDate } = getDateRange();

    // Fetch PageView data
    const pageViews = await prisma.pageView.findMany({
        where: {
            timestamp: {
                gte: startDate,
                lte: endDate,
            },
        },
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
        where: {
            timestamp: {
                gte: startDate,
                lte: endDate,
            },
        },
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
    const parser = new UAParser();

    const pageViewsData = {
        dailyTrend: _.map(
            _.countBy(pageViews, (pv) => formatDate(pv.timestamp)),
            (pageViews, date) => ({ date, pageViews })
        ),
        weeklyTrend: _.map(
            _.countBy(pageViews, (pv) => getWeekNumber(pv.timestamp)),
            (pageViews, week) => ({ week, pageViews })
        ),
        monthlyTrend: _.map(
            _.countBy(pageViews, (pv) => getMonth(pv.timestamp)),
            (pageViews, month) => ({ month, pageViews })
        ),
        activeUsers: {
            daily: _.map(
                _.groupBy(pageViews, (pv) => formatDate(pv.timestamp)),
                (pvs, date) => ({
                    date,
                    uniqueUsers: _.uniqBy(pvs, "userId").length,
                })
            ),
            weekly: _.map(
                _.groupBy(pageViews, (pv) => getWeekNumber(pv.timestamp)),
                (pvs, week) => ({
                    week,
                    uniqueUsers: _.uniqBy(pvs, "userId").length,
                })
            ),
            monthly: _.map(
                _.groupBy(pageViews, (pv) => getMonth(pv.timestamp)),
                (pvs, month) => ({
                    month,
                    uniqueUsers: _.uniqBy(pvs, "userId").length,
                })
            ),
        },
        pageDistribution: _.map(
            _.countBy(pageViews, "path"),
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
                        return (_.max(timestamps) - _.min(timestamps)) / 1000;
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
                    avgScore: sqs.length ? _.meanBy(sqs, "top5AvgScore") : 0,
                })
            ),
            dailyBestScore: _.map(
                _.groupBy(searchQueries, (sq) => formatDate(sq.timestamp)),
                (sqs, date) => ({
                    date,
                    bestScore: sqs.length ? _.meanBy(sqs, "bestScore") : 0,
                })
            ),
        },
        topResults: _.map(
            _.countBy(
                _.flatMap(searchQueries, (sq) =>
                    (sq.top5Results || []).map((r) => r.id)
                )
            ),
            (count, resultId) => ({ resultId, count })
        ),
    };

    // Single Metrics
    const singleMetrics = {
        totalPageViews: pageViews.length,
        totalUniqueUsers: _.uniqBy(pageViews, "userId").length,
        totalQueries: searchQueries.length,
        avgHitRate: searchQueries.length
            ? _.meanBy(searchQueries, (sq) => (sq.resultsCount > 0 ? 1 : 0))
            : 0,
        avgSearchScore: searchQueries.length
            ? _.meanBy(searchQueries, "top5AvgScore")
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
