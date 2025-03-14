interface eSearchParams {
    title: string;
    year?: number;
    db?: string;
    journal?: string;
    retmode?: string;
}

const eSearch = async (params: eSearchParams) => {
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
    const data = await response.json();
    console.log(data);

    return data;
};

export { eSearch };
