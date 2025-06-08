import _ from "lodash";
import { formatDate } from "@/utils/dateUtils";
import { SearchQuery } from "generated/prisma";

export class SearchQueryService {
    /**
     * Calculate query trend data
     */
    private calculateQueryTrend = (searchQueries: SearchQuery[]) => {
        return _.map(
            _.countBy(searchQueries, (sq) => formatDate(sq.timestamp)),
            (queryCount, date) => ({ date, queryCount })
        );
    };

    /**
     * Calculate keyword distribution
     */
    private calculateKeywordDistribution = (searchQueries: SearchQuery[]) => {
        return _.map(
            _.countBy(_.flatMap(searchQueries, (sq) => sq.keywords || [])),
            (count, keyword) => ({ keyword, count })
        );
    };

    /**
     * Calculate hit rate data
     */
    private calculateHitRate = (searchQueries: SearchQuery[]) => {
        return {
            daily: _.map(
                _.groupBy(searchQueries, (sq) => formatDate(sq.timestamp)),
                (sqs, date) => ({
                    date,
                    hitRate: sqs.length
                        ? _.meanBy(sqs, (sq) => (sq.resultsCount > 0 ? 1 : 0))
                        : 0,
                })
            ),
        };
    };

    /**
     * Calculate result quality metrics
     */
    private calculateResultQuality = (searchQueries: SearchQuery[]) => {
        return {
            dailyAvgScore: _.map(
                _.groupBy(searchQueries, (sq) => formatDate(sq.timestamp)),
                (sqs, date) => ({
                    date,
                    avgScore: sqs.length
                        ? _.meanBy(sqs, (sq) =>
                              sq.top5AvgScore !== -1 ? sq.top5AvgScore : null
                          )
                        : 0,
                })
            ),
            dailyBestScore: _.map(
                _.groupBy(searchQueries, (sq) => formatDate(sq.timestamp)),
                (sqs, date) => ({
                    date,
                    bestScore: sqs.length
                        ? _.meanBy(sqs, (sq) =>
                              sq.bestScore !== -1 ? sq.bestScore : null
                          )
                        : 0,
                })
            ),
        };
    };

    /**
     * Calculate top results
     */
    private calculateTopResults = (searchQueries: SearchQuery[]) => {
        return _.map(
            _.countBy(_.flatMap(searchQueries, (sq) => sq.top5Results || [])),
            (count, resultId) => ({ resultId, count })
        );
    };

    /**
     * Process all search query data
     */
    public processSearchQueries = (searchQueries: SearchQuery[]) => {
        return {
            data: {
                queryTrend: this.calculateQueryTrend(searchQueries),
                keywordDistribution:
                    this.calculateKeywordDistribution(searchQueries),
                hitRate: this.calculateHitRate(searchQueries),
                resultQuality: this.calculateResultQuality(searchQueries),
                topResults: this.calculateTopResults(searchQueries),
            },
            metrics: {
                totalQueries: searchQueries.length,
                avgHitRate: searchQueries.length
                    ? _.meanBy(searchQueries, (sq) =>
                          sq.resultsCount > 0 ? 1 : 0
                      )
                    : 0,
                avgSearchScore: searchQueries.length
                    ? _.meanBy(searchQueries, (sq) =>
                          sq.top5AvgScore !== -1 ? sq.top5AvgScore : 0
                      )
                    : 0,
            },
        };
    };
}
