export interface eSummaryParams {
    ids: string[];
    db?: string;
}

export interface eSummaryResponse {
    uid: string;
    pubdate: string;
    source: string;
    authors: string[];
    principalInvestigator: string;
    title: string;
    volume: string;
    journal: string;
    doi?: string;
    hasAbstract: boolean;
}

const parseData = (data: any) => {
    let results: { [key: string]: eSummaryResponse } = {};
    for (let [key, result] of Object.entries(data.result)) {
        if (key === "uids") continue;
        const {
            uid,
            pubdate,
            source,
            authors,
            lastauthor,
            title,
            volume,
            fulljournalname: journal,
            articleids,
            attributes,
        } = result as any;

        let authorsList = authors.map((author: any) => {
            return author.name;
        });

        results[uid] = {
            uid,
            pubdate,
            source,
            authors: authorsList,
            principalInvestigator: lastauthor,
            title,
            volume,
            journal,
            doi: articleids.find((id: any) => id.idtype === "doi")?.value,
            hasAbstract: attributes.includes("Has Abstract"),
        };
    }

    return results;
};

const eSummary = async (params: eSummaryParams) => {
    console.log(`[eSummary] Fetching data for ${params.ids}`);

    if (params.ids.length === 0) {
        console.log("[eSummary] No IDs to fetch");
        throw new Error("[eSummary] No IDs to fetch");
    }

    try {
        const baseUrl =
            "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi";

        const queryParams = new URLSearchParams();

        const { ids, db = "pubmed" } = params;

        queryParams.append("id", ids.join(","));
        queryParams.append("db", db);
        queryParams.append("retmode", "json");

        const url = `${baseUrl}?${queryParams.toString()}`;
        const response = await fetch(url);

        if (!response.ok) {
            console.log(`[eSummary] HTTP Error: ${response.statusText}`);
            throw new Error("[eSummary] HTTP Error: ${response.statusText}");
        }

        let data;
        let results = {};

        data = await response.json();
        results = parseData(data);
        return results;
    } catch (error: any) {
        console.log(`[eSummary] Error: ${error.message}`);
        throw error;
    }
};

export { eSummary };
