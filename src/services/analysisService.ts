import prisma from "@/lib/prisma";
import { PageViewService } from "./pageViewService";
import { SearchQueryService } from "./searchQueryService";
import { AnalysisData } from "@/types/analysis";

export class AnalysisService {
    private pageViewService = new PageViewService();
    private searchQueryService = new SearchQueryService();

    /**
     * Fetch and process all analysis data
     */
    public async getAnalysisData(): Promise<AnalysisData> {
        try {
            // Fetch raw data from database
            const [pageViews, searchQueries] = await Promise.all([
                prisma.pageView.findMany({
                    select: {
                        timestamp: true,
                        path: true,
                        userId: true,
                        sessionId: true,
                        userAgent: true,
                    },
                }),
                prisma.searchQuery.findMany({
                    select: {
                        id: true,
                        timestamp: true,
                        query: true,
                        keywords: true,
                        userId: true,
                        resultsCount: true,
                        top5Results: true,
                        top5AvgScore: true,
                        bestScore: true,
                    },
                }),
            ]);

            // Process data using services
            const pageViewsResult =
                this.pageViewService.processPageViews(pageViews);
            const searchQueriesResult =
                this.searchQueryService.processSearchQueries(searchQueries);

            // Combine single metrics
            const singleMetrics = {
                ...pageViewsResult.metrics,
                ...searchQueriesResult.metrics,
            };

            // Return structured data
            return {
                pageViews: pageViewsResult.data,
                searchQueries: searchQueriesResult.data,
                singleMetrics,
            };
        } catch (error) {
            console.error("Error fetching analysis data:", error);
            throw new Error("Failed to fetch analysis data");
        }
    }
}
