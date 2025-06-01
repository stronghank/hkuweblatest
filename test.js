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
        title: "Depression and anxiety in Hong Kong during COVID-19",
        author: "Edmond Choi",
    },
    {
        title: "Education attainment, intelligence and COVID-19: a mendelian randomization study",
        author: "CL Cheung",
    },
    {
        title: "Vulnerability and resilience in children during the COVID-19 pandemic",
        author: "Patsy Chau",
    },
];

const fuseOptions = {
    includeScore: true,
    keys: ["title", "author"],
    useExtendedSearch: true,
};

const fuse = new Fuse(data, fuseOptions);

function processFuseSearchQuery(query, keys) {
    // Helper to process a single term with modifiers
    function processTerm(term, key) {
        if (typeof term !== "string") return { [key]: term };

        let pattern = term;
        let isExact = false;
        let isPrefix = false;
        let isNegation = false;

        // Handle modifiers
        if (term.startsWith("'") && term.endsWith("'")) {
            isExact = true;
            pattern = term.slice(1, -1);
        } else if (term.startsWith("^")) {
            isPrefix = true;
            pattern = term.slice(1);
        } else if (term.startsWith("!")) {
            isNegation = true;
            pattern = term.slice(1);
        }

        // For exact match or negation, use $path and $val
        if (isExact || isNegation) {
            return {
                $path: key,
                $val: pattern,
                [isNegation ? "$not" : "$exact"]: true,
            };
        }

        // For prefix or fuzzy search
        return { [key]: isPrefix ? `^${pattern}` : pattern };
    } // Create a term that can match in any of the specified keys
    function createMultiKeyTerm(term) {
        return {
            $or: keys.map((key) => processTerm(term, key)),
        };
    }

    // Flatten nested $or and $and operations where possible
    function flattenQuery(query) {
        if (query.$or) {
            const flattenedOr = [];
            query.$or.forEach((item) => {
                if (item.$or) {
                    // Flatten nested $or
                    flattenedOr.push(...item.$or);
                } else {
                    flattenedOr.push(item);
                }
            });
            return { $or: flattenedOr };
        } else if (query.$and) {
            const flattenedAnd = [];
            query.$and.forEach((item) => {
                if (item.$and) {
                    // Flatten nested $and
                    flattenedAnd.push(...item.$and);
                } else {
                    flattenedAnd.push(item);
                }
            });
            return { $and: flattenedAnd };
        }
        return query;
    } // Parse string query with proper operator precedence (AND has higher precedence than OR)
    function parseStringQuery(queryString) {
        // First, split by OR (lowest precedence)
        const orParts = queryString.split(" OR ").map((part) => part.trim());

        if (orParts.length > 1) {
            // Handle OR operations
            const orQuery = {
                $or: orParts.map((part) => parseStringQuery(part)),
            };
            return flattenQuery(orQuery);
        }

        // Then, split by AND (higher precedence)
        const andParts = queryString.split(" AND ").map((part) => part.trim());

        if (andParts.length > 1) {
            // Handle AND operations
            const andQuery = {
                $and: andParts.map((part) => createMultiKeyTerm(part)),
            };
            return flattenQuery(andQuery);
        }

        // Single term - create multi-key search
        return createMultiKeyTerm(queryString);
    }

    // Process $or clause
    function processOrClause(orClause) {
        const orPatterns = orClause.map((item) => {
            const key = Object.keys(item)[0];
            const term = item[key];
            if (typeof term === "object" && (term.$and || term.$or)) {
                return processQuery(term);
            }
            return processTerm(term, key);
        });
        return { $or: orPatterns };
    }

    // Process $and clause
    function processAndClause(andClause) {
        const andPatterns = andClause.map((item) => {
            const key = Object.keys(item)[0];
            const term = item[key];
            if (typeof term === "object" && (term.$and || term.$or)) {
                return processQuery(term);
            }
            return processTerm(term, key);
        });
        return { $and: andPatterns };
    }

    // Main query processor
    function processQuery(query) {
        if (query.$or) {
            return processOrClause(query.$or);
        } else if (query.$and) {
            return processAndClause(query.$and);
        } else {
            const key = Object.keys(query)[0];
            return processTerm(query[key], key);
        }
    }

    // Handle string queries vs object queries
    if (typeof query === "string") {
        return parseStringQuery(query);
    }

    return processQuery(query);
}
// Test cases
console.log("=== Testing different search queries ===\n");

// Test 1: Simple OR query
console.log("Test 1: 'covid OR choi'");
const fuseQuery1 = processFuseSearchQuery("covid OR choi", fuseOptions.keys);
console.log(JSON.stringify(fuseQuery1, null, 2));

// Test 2: Simple AND query
console.log("\nTest 2: 'covid AND choi'");
const fuseQuery2 = processFuseSearchQuery("covid AND choi", fuseOptions.keys);
console.log(JSON.stringify(fuseQuery2, null, 2));

// Test 3: Complex query with AND and OR (AND has higher precedence)
console.log("\nTest 3: 'covid AND choi OR max'");
const fuseQuery3 = processFuseSearchQuery(
    "covid AND choi OR max",
    fuseOptions.keys
);
console.log(JSON.stringify(fuseQuery3, null, 2));

// Test 4: Another complex query
console.log("\nTest 4: 'depression OR anxiety AND hong kong'");
const fuseQuery4 = processFuseSearchQuery(
    "depression OR anxiety AND hong kong",
    fuseOptions.keys
);
console.log(JSON.stringify(fuseQuery4, null, 2));

// Test 5: Complex query with multiple AND and OR operations
console.log("\nTest 5: 'covid AND depression OR anxiety AND hong kong'");
const fuseQuery5 = processFuseSearchQuery(
    "covid AND depression OR anxiety AND hong kong",
    fuseOptions.keys
);
console.log(JSON.stringify(fuseQuery5, null, 2));

// Test 6: Single term
console.log("\nTest 6: 'covid'");
const fuseQuery6 = processFuseSearchQuery("covid", fuseOptions.keys);
console.log(JSON.stringify(fuseQuery6, null, 2));

// Test 7: Query with special modifiers
console.log("\nTest 7: With special modifiers");
const objectQuery = {
    $and: [
        { title: "'Hong Kong'" }, // Exact match
        { author: "^Ch" }, // Starts with "Ch"
        {
            $or: [
                { title: "!anxiety" }, // Does not contain "anxiety"
                { author: "covid" }, // Fuzzy match
            ],
        },
    ],
};
const fuseQuery7 = processFuseSearchQuery(objectQuery, fuseOptions.keys);
console.log(JSON.stringify(fuseQuery7, null, 2));

// Test the search results
console.log("\n=== Search Results ===\n");
console.log("Searching for 'covid OR choi':");
const results = fuse.search(fuseQuery1);
console.log(
    "Search results:",
    results.map((r) => ({
        score: r.score,
        title: r.item.title,
        author: r.item.author,
    }))
);
