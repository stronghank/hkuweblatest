import { delay } from "@/utils/utils";

export interface eSearchParams {
    title: string;
    year?: string | number;
    db?: string;
    journal?: string;
    retmode?: string;
}

export interface eSearchResponse {
    count: string;
    retmax: string;
    retstart: string;
    querykey: string;
    webenv: string;
    idlist: string[];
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
const eSearch = async (
    params: eSearchParams,
    maxRetries: number = 3,
    initialbackoff: number = 2000
): Promise<eSearchResponse> => {
    console.log(`[eSearch] Searching for ${JSON.stringify(params)}`);

    let retries = 0;
    let backoffTime = initialbackoff;

    while (true) {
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
                if (response.status === 429 && retries < maxRetries) {
                    retries++;
                    console.log(
                        `[eSearch] Rate limited (429). Retry ${retries}/${maxRetries} after ${backoffTime}ms`
                    );
                    let waitTime = backoffTime;

                    const retryAfter = response.headers.get("Retry-After");
                    if (retryAfter) {
                        waitTime = parseInt(retryAfter, 10) * 1000;
                    }

                    await delay(Math.max(waitTime, 0));

                    if (!retryAfter) {
                        backoffTime = backoffTime * 2;
                        console.log(
                            `[eSearch] Rate limited (429). No Retry-After header. Using backoff: ${backoffTime}ms. Retry ${retries}/${maxRetries}`
                        );
                    } else {
                        console.log(
                            `[eSearch] Rate limited (429). Server requested wait of ${waitTime}ms. Retry ${retries}/${maxRetries}`
                        );
                    }
                    continue;
                }

                console.log(`[eSearch] HTTP Error: ${response.statusText}`);
                throw new Error("[eSearch] HTTP Error: ${response.statusText}");
            }

            let result = await response.json();
            result = result.esearchresult;
            return result;
        } catch (error: any) {
            if (retries < maxRetries) {
                retries++;
                console.log(
                    `[eSearch] Network error: ${error.message}. Retry ${retries}/${maxRetries} after ${backoffTime}ms`
                );
                await delay(backoffTime);
                // Exponential backoff with jitter
                backoffTime = backoffTime * 2 * (0.8 + 0.4 * Math.random());
                continue;
            }

            console.log(`[eSearch] Error: ${error.message}`);
            throw error;
        }
    }
};

export { eSearch };
