interface eSummaryParams {
    ids: string[];
    db?: string;
}

interface SearchResult {
    uid: string;
    pubdate: string;
    source: string;
    authors: { name: string; authtype: string; clusterid: string }[];
    lastauthor: string;
    title: string;
    volume: string;
    fulljournalname: string;
    elocationid: string;
    attributes: string[];
}

const parseData = (data: any) => {
    let results: any = {};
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
            elocationid: doi,
            attributes,
        } = result as SearchResult;

        let authorsList = authors.map((author) => {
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
            doi,
            hasAbstract: attributes.includes("Has Abstract"),
        };
    }

    return results;
};

const eSummary = async (params: eSummaryParams) => {
    // Use window.fetch in browser environment

    const baseUrl =
        "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi";

    const queryParams = new URLSearchParams();

    const { ids, db = "pubmed" } = params;

    queryParams.append("id", ids.join(","));
    queryParams.append("db", db);
    queryParams.append("retmode", "json");

    const url = `${baseUrl}?${queryParams.toString()}`;
    const response = await fetch(url);

    let data;
    let results = {};
    data = await response.json();
    console.log(data);

    results = parseData(data);

    console.log(results);

    return results;
};

export { eSummary };
