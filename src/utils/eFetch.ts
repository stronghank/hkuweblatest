interface eFetchParams {
    ids: string[];
    db?: string;
}

type eFetchResponse = { [key: string]: string };

// TODO 未来可以考虑rettype "MEDLINE" | "GenPept" | "fasta" 目前就考虑 "abstract"

const eFetch = async (params: eFetchParams): Promise<eFetchResponse> => {
    console.log(`[eFetch] Fetching data for ${JSON.stringify(params)}`);

    if (!params || !params.ids || params.ids.length === 0) {
        console.log("Invalid params: ", params);
        throw new Error(`Invalid params ${JSON.stringify(params)}`);
    }

    const result: Record<string, string> = {};
    const baseUrl = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi";
    const queryParams = new URLSearchParams();

    try {
        queryParams.append("id", params.ids.join(","));
        queryParams.append("db", params.db || "pubmed");
        queryParams.append("retmode", "text");
        queryParams.append("rettype", "abstract");

        const url = `${baseUrl}?${queryParams.toString()}`;
        const response = await fetch(url);

        if (!response.ok) {
            console.log(`[eFetch] HTTP Error: ${response.statusText}`);
            throw new Error(`[eFetch] HTTP Error: ${response.statusText}`);
        }

        const data = await response.text();
        const abstracts = data.split("\n\n\n") || [];

        for (let i = 0; i < params.ids.length; i++) {
            let idx = String(params.ids[i]);
            result[idx] = abstracts[i] || "";
        }
        return result;
    } catch (error: any) {
        console.log(`[eFetch] Error: ${error.message}`);
        throw error;
    }
};

export { eFetch };
