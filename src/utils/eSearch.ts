interface eSearchParams {
    title: string;
    year?: number;
    db?: string;
    journal?: string;
    retmode?: string;
}

interface eSearchResponse {
    esearchresult: {
        count: string;
        retmax: string;
        retstart: string;
        querykey: string;
        webenv: string;
        idlist: string[];
    };
}

/**
 * call e-util esearch API to search for articles
 * @param params eSearchParams
 * @returns eSearchResponse
 *
 * @example
 * const params = {
 *      title: "COVID-19",
 *      year: 2021,
 *      db: "pubmed",
 *     journal: "Nature",
 *    retmode: "json",
 * };
 *
 * const response = await eSearch(params);
 * console.log(response);
 */
const eSearch = async (params: eSearchParams): Promise<eSearchResponse> => {
    console.log(`[eSearch] Searching for ${JSON.stringify(params)}`);
    try {
        const baseUrl =
            "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi";

        const queryParams = new URLSearchParams();

        let term = [];
        term.push(params.title + "[Title]");
        if (params.year) {
            term.push(params.year + "[Year]");
        }
        if (params.journal) {
            term.push(params.journal + "[Journal]");
        }
        queryParams.append("term", term.join(" AND "));
        queryParams.append("db", params.db || "pubmed");
        queryParams.append("retmode", params.retmode || "json");
        queryParams.append("usehistory", "y");

        const url = `${baseUrl}?${queryParams.toString()}`;

        const response = await fetch(url);

        if (!response.ok) {
            console.log(`[eSearch] HTTP Error: ${response.statusText}`);
            throw new Error("[eSearch] HTTP Error: ${response.statusText}");
        }

        return await response.json();
    } catch (error: any) {
        console.log(`[eSearch] Error: ${error.message}`);
        throw error;
    }
};

export { eSearch };
