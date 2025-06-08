import { useEffect, useRef } from "react";
import * as echarts from "echarts";
import { AnalysisData, TrendData } from "@/types/analysis";
import {
    createTrendChartConfig,
    createActiveUsersConfig,
    createPageDistributionConfig,
    createDeviceDistributionConfig,
    createSessionDurationConfig,
    createQueryTrendConfig,
    createKeywordDistributionConfig,
    createHitRateConfig,
    createResultQualityConfig,
    createTopResultsConfig,
} from "@/utils/chartConfigs";

export const useCharts = (data: AnalysisData, trendTab: string) => {
    // Chart refs
    const refs = {
        trendChartRef: useRef(null),
        activeUsersRef: useRef(null),
        pageDistributionRef: useRef(null),
        deviceDistributionRef: useRef(null),
        sessionDurationRef: useRef(null),
        queryTrendRef: useRef(null),
        keywordDistributionRef: useRef(null),
        hitRateRef: useRef(null),
        resultQualityRef: useRef(null),
        topResultsRef: useRef(null),
    };

    useEffect(() => {
        if (!data) return;

        // Initialize all charts
        const charts = {
            trendChart: echarts.init(refs.trendChartRef.current),
            activeUsersChart: echarts.init(refs.activeUsersRef.current),
            pageDistributionChart: echarts.init(
                refs.pageDistributionRef.current
            ),
            deviceDistributionChart: echarts.init(
                refs.deviceDistributionRef.current
            ),
            sessionDurationChart: echarts.init(refs.sessionDurationRef.current),
            queryTrendChart: echarts.init(refs.queryTrendRef.current),
            keywordDistributionChart: echarts.init(
                refs.keywordDistributionRef.current
            ),
            hitRateChart: echarts.init(refs.hitRateRef.current),
            resultQualityChart: echarts.init(refs.resultQualityRef.current),
            topResultsChart: echarts.init(refs.topResultsRef.current),
        };

        // Configure trend chart based on tab
        let chartData: TrendData[], chartTitle: string;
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

        // Set chart options
        charts.trendChart.setOption(
            createTrendChartConfig(chartData, chartTitle)
        );
        charts.activeUsersChart.setOption(createActiveUsersConfig(data));
        charts.pageDistributionChart.setOption(
            createPageDistributionConfig(data)
        );
        charts.deviceDistributionChart.setOption(
            createDeviceDistributionConfig(data)
        );
        charts.sessionDurationChart.setOption(
            createSessionDurationConfig(data)
        );
        charts.queryTrendChart.setOption(createQueryTrendConfig(data));
        charts.keywordDistributionChart.setOption(
            createKeywordDistributionConfig(data)
        );
        charts.hitRateChart.setOption(createHitRateConfig(data));
        charts.resultQualityChart.setOption(createResultQualityConfig(data));
        charts.topResultsChart.setOption(createTopResultsConfig(data));

        // Cleanup function
        return () => {
            Object.values(charts).forEach((chart) => chart.dispose());
        };
    }, [data, trendTab]);

    return refs;
};
