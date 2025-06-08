import _ from "lodash";
import { UAParser } from "ua-parser-js";
import {
    formatDate,
    getWeekNumber,
    getMonth,
    getPagePath,
} from "@/utils/dateUtils";

interface PageViewRaw {
    timestamp: Date;
    path: string;
    userId: string;
    sessionId: string;
    userAgent: string;
}

export class PageViewService {
    private parser = new UAParser();

    /**
     * Calculate visits with session-based logic
     */
    private calculateVisits = (
        pageViews: PageViewRaw[],
        groupingFn: (pv: PageViewRaw) => string
    ) => {
        const groupedData = _.groupBy(pageViews, groupingFn);
        return _.map(groupedData, (pvs, key) => {
            // Group by sessionId within each time period, then count unique sessions per day
            const sessionsByDate = _.groupBy(
                pvs,
                (pv) => `${pv.sessionId}-${formatDate(pv.timestamp)}`
            );
            const visitCount = Object.keys(sessionsByDate).length;

            // Return appropriate structure based on grouping function
            if (groupingFn.toString().includes("formatDate")) {
                return { date: key, pageViews: visitCount };
            } else if (groupingFn.toString().includes("getWeekNumber")) {
                return { week: key, pageViews: visitCount };
            } else {
                return { month: key, pageViews: visitCount };
            }
        });
    };

    /**
     * Calculate active users data
     */
    private calculateActiveUsers = (pageViews: PageViewRaw[]) => {
        return {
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
        };
    };

    /**
     * Calculate page distribution
     */
    private calculatePageDistribution = (pageViews: PageViewRaw[]) => {
        return _.map(
            _.countBy(pageViews, (pv) => getPagePath(pv.path)),
            (pageViews, path) => ({ path, pageViews })
        );
    };

    /**
     * Calculate device distribution
     */
    private calculateDeviceDistribution = (pageViews: PageViewRaw[]) => {
        return _.map(
            _.countBy(pageViews, (pv) => {
                this.parser.setUA(pv.userAgent);
                return this.parser.getDevice().type || "Desktop";
            }),
            (pageViews, deviceType) => ({ deviceType, pageViews })
        );
    };

    /**
     * Calculate average session duration
     */
    private calculateSessionDuration = (pageViews: PageViewRaw[]) => {
        return {
            daily: _.map(
                _.groupBy(pageViews, (pv) => formatDate(pv.timestamp)),
                (pvs, date) => {
                    const sessions = _.groupBy(pvs, "sessionId");
                    const durations = _.map(sessions, (session) => {
                        const timestamps = _.map(session, "timestamp");
                        const maxTimestamp = _.max(timestamps)?.getTime() || 0;
                        const minTimestamp = _.min(timestamps)?.getTime() || 0;
                        return (maxTimestamp - minTimestamp) / 1000;
                    });
                    return {
                        date,
                        avgDurationSeconds: durations.length
                            ? _.mean(durations)
                            : 0,
                    };
                }
            ),
        };
    };

    /**
     * Process all page view data
     */
    public processPageViews = (pageViews: PageViewRaw[]) => {
        // Calculate total visits using session-based logic
        const totalVisits = _.uniq(
            _.map(
                pageViews,
                (pv) => `${pv.sessionId}-${formatDate(pv.timestamp)}`
            )
        ).length;

        return {
            data: {
                dailyVisits: this.calculateVisits(pageViews, (pv) =>
                    formatDate(pv.timestamp)
                ),
                weeklyVisits: this.calculateVisits(pageViews, (pv) =>
                    getWeekNumber(pv.timestamp)
                ),
                monthlyVisits: this.calculateVisits(pageViews, (pv) =>
                    getMonth(pv.timestamp)
                ),
                activeUsers: this.calculateActiveUsers(pageViews),
                pageDistribution: this.calculatePageDistribution(pageViews),
                deviceDistribution: this.calculateDeviceDistribution(pageViews),
                avgSessionDuration: this.calculateSessionDuration(pageViews),
            },
            metrics: {
                totalVisits,
                totalUniqueUsers: _.uniqBy(pageViews, "userId").length,
            },
        };
    };
}
