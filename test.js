import Fuse from "fuse.js";

const process = (term) => {
    console.log("Processing term:", term);

    if (!term.includes("AND") && !term.includes("OR")) {
        return term;
    }

    if (term.includes("OR")) {
        const index = term.indexOf("OR");
        const leftPart = term.slice(0, index).trim();
        const rightPart = term.slice(index + 2).trim();
        return `(${process(leftPart)}) OR (${process(rightPart)})`;
    } else if (term.includes("AND")) {
        const index = term.indexOf("AND");
        const leftPart = term.slice(0, index).trim();
        const rightPart = term.slice(index + 3).trim();
        return `(${process(leftPart)}) AND (${process(rightPart)})`;
    }
};

const data = [
    {
        title: "Old Man's War",
        author: "John Scalzi",
    },
    {
        title: "The Lock Artist",
        author: "Steve",
    },
    {
        title: "Artist for Life",
        author: "Michelangelo",
    },
];

const processedTerm = process("((Artist) (Old)) AND Steve");

const fuseOptions = {
    includeScore: true,
    keys: ["title", "author"],
    useExtendedSearch: true,
};

const fuse = new Fuse(data, fuseOptions);

const result = fuse.search("(Steve | Michelangelo) (Artist)");

console.log(result);
