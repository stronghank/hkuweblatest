export interface TrendData {
    date?: string;
    week?: string;
    month?: string;
    pageViews: number;
}

export interface ActiveUsersData {
    date?: string;
    week?: string;
    month?: string;
    uniqueUsers: number;
}

export interface PageDistributionData {
    path: string;
    pageViews: number;
}

export interface DeviceDistributionData {
    deviceType: string;
    pageViews: number;
}

export interface SessionDurationData {
    date: string;
    avgDurationSeconds: number;
}

export interface QueryTrendData {
    date: string;
    queryCount: number;
}

export interface KeywordDistributionData {
    keyword: string;
    count: number;
}

export interface HitRateData {
    date: string;
    hitRate: number;
}

export interface ScoreData {
    date: string;
    avgScore?: number;
    bestScore?: number;
}

export interface TopResultsData {
    resultId: string;
    count: number;
}

export interface AnalysisData {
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
