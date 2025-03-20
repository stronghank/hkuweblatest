import xml2js from "xml2js";
const parser = new xml2js.Parser({ explicitCharkey: true });

interface eFetchParams {
    ids: string[];
    db?: string;
}

type eFetchResponse = { [key: string]: string };

function parseData(data: any) {
    let results: eFetchResponse = {};

    let articles = data["PubmedArticleSet"]["PubmedArticle"];
    for (let article of articles) {
        let data = article["MedlineCitation"][0];
        let id = data["PMID"][0]["_"];
        let abstract = data["Article"][0]["Abstract"];
        let abstractContent = abstract[0]["AbstractText"][0]["_"];
        results[id] = abstractContent;
    }

    return results;
}

// TODO 未来可以考虑rettype "MEDLINE" | "GenPept" | "fasta" 目前就考虑 "abstract"

const eFetch = async (params: eFetchParams): Promise<eFetchResponse> => {
    console.log(`[eFetch] Fetching data for ${JSON.stringify(params)}`);

    if (!params || !params.ids || params.ids.length === 0) {
        console.log("Invalid params: ", params);
        throw new Error(`Invalid params ${JSON.stringify(params)}`);
    }

    const baseUrl = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi";
    const queryParams = new URLSearchParams();

    try {
        queryParams.append("id", params.ids.join(","));
        queryParams.append("db", params.db || "pubmed");
        queryParams.append("retmode", "xml");
        queryParams.append("rettype", "abstract");

        const url = `${baseUrl}?${queryParams.toString()}`;
        const response = await fetch(url);

        if (!response.ok) {
            console.log(`[eFetch] HTTP Error: ${response.statusText}`);
            throw new Error(`[eFetch] HTTP Error: ${response.statusText}`);
        }

        const xmlData = await response.text();
        let jsonData = await parser.parseStringPromise(xmlData);

        let results = parseData(jsonData);
        return results;
    } catch (error: any) {
        console.log(`[eFetch] Error: ${error.message}`);
        throw error;
    }
};

export { eFetch };
