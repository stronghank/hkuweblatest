import _ from "lodash";
import { useState } from "react";
import PageHeader from "@/components/shared/PageHeader";
import { AnalysisData } from "@/types/analysis";
import MetricsSection from "@/components/analysis/MetricsSection";
import { useCharts } from "@/hooks/useCharts";
import ChartsGrid from "@/components/analysis/ChartsGrid";
import { AnalysisService } from "@/services/analysisService";
import { GetServerSideProps } from "next";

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

            <ChartsGrid
                trendTab={trendTab}
                onTrendTabChange={setTrendTab}
                chartRefs={chartRefs}
            />
        </div>
    );
};

export const getServerSideProps: GetServerSideProps = async () => {
    try {
        const analysisService = new AnalysisService();
        const data = await analysisService.getAnalysisData();

        return {
            props: {
                data,
            },
        };
    } catch (error) {
        console.error("Error in getServerSideProps:", error);

        // Return empty data structure on error
        return {
            props: {
                data: {
                    pageViews: {
                        dailyVisits: [],
                        weeklyVisits: [],
                        monthlyVisits: [],
                        activeUsers: { daily: [], weekly: [], monthly: [] },
                        pageDistribution: [],
                        deviceDistribution: [],
                        avgSessionDuration: { daily: [] },
                    },
                    searchQueries: {
                        queryTrend: [],
                        keywordDistribution: [],
                        hitRate: { daily: [] },
                        resultQuality: {
                            dailyAvgScore: [],
                            dailyBestScore: [],
                        },
                        topResults: [],
                    },
                    singleMetrics: {
                        totalVisits: 0,
                        totalUniqueUsers: 0,
                        totalQueries: 0,
                        avgHitRate: 0,
                        avgSearchScore: 0,
                    },
                },
            },
        };
    }
};

export default AnalysisBoard;
