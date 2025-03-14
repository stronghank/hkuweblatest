import { result } from "lodash";

interface eFetchParams {
    ids: string[];
    db?: string;
    retmode?: "xml" | "text";
    rettype?: string;
}

const eFetch = async (params: eFetchParams) => {
    if (!params || !params.ids || params.ids.length === 0) {
        console.error("Invalid params: ", params);
        return {};
    }

    const baseUrl = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi";
    const queryParams = new URLSearchParams();

    queryParams.append("id", params.ids.join(","));
    queryParams.append("db", params.db || "pubmed");
    queryParams.append("retmode", params.retmode || "text");
    queryParams.append("rettype", params.rettype || "abstract");

    const url = `${baseUrl}?${queryParams.toString()}`;
    const response = await fetch(url);
    const data = await response.text();

    const abstracts = data.split("\n\n\n") || [];

    let result: any = {};

    for (let i = 0; i < params.ids.length; i++) {
        let idx = params.ids[i] as string;
        result[idx] = abstracts[i] || "No abstract found";
    }

    console.log(result);

    return result;
};

export { eFetch };
