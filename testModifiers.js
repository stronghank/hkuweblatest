// Test file for Fuse.js modifier support
const { processFuseSearchQuery } = require("./searchQueryProcessor");

console.log("Testing Fuse.js modifier support...\n");

const keys = ["title", "author"];

// Test cases for special modifiers
const testCases = [
    {
        description: "Exact match modifier (=term)",
        query: "=covid",
        expected: {
            $or: [{ title: "=covid" }, { author: "=covid" }],
        },
    },
    {
        description: "Prefix match modifier (^term)",
        query: "^covid",
        expected: {
            $or: [{ title: "^covid" }, { author: "^covid" }],
        },
    },
    {
        description: "Negation modifier (!term)",
        query: "!covid",
        expected: {
            $or: [{ title: "!covid" }, { author: "!covid" }],
        },
    },
    {
        description: "Include modifier ('term)",
        query: "'covid",
        expected: {
            $or: [{ title: "'covid" }, { author: "'covid" }],
        },
    },
    {
        description: "Mixed modifiers with AND",
        query: "^covid AND !choi",
        expected: {
            $and: [
                {
                    $or: [{ title: "^covid" }, { author: "^covid" }],
                },
                {
                    $or: [{ title: "!choi" }, { author: "!choi" }],
                },
            ],
        },
    },
    {
        description: "Mixed modifiers with OR",
        query: "=covid OR 'choi",
        expected: {
            $or: [
                { title: "=covid" },
                { author: "=covid" },
                { title: "'choi" },
                { author: "'choi" },
            ],
        },
    },
    {
        description: "Complex query with multiple modifiers",
        query: "^covid AND !choi OR ='exact term'",
        expected: {
            $or: [
                {
                    $and: [
                        {
                            $or: [{ title: "^covid" }, { author: "^covid" }],
                        },
                        {
                            $or: [{ title: "!choi" }, { author: "!choi" }],
                        },
                    ],
                },
                {
                    $or: [
                        { title: "='exact term'" },
                        { author: "='exact term'" },
                    ],
                },
            ],
        },
    },
];

// Helper function to compare objects deeply
function deepEqual(obj1, obj2) {
    return JSON.stringify(obj1) === JSON.stringify(obj2);
}

// Run tests
testCases.forEach((testCase, index) => {
    console.log(`Test ${index + 1}: ${testCase.description}`);
    console.log(`Query: "${testCase.query}"`);

    const result = processFuseSearchQuery(testCase.query, keys);
    console.log("Result:", JSON.stringify(result, null, 2));

    const passed = deepEqual(result, testCase.expected);
    console.log(`Status: ${passed ? "✅ PASSED" : "❌ FAILED"}`);

    if (!passed) {
        console.log("Expected:", JSON.stringify(testCase.expected, null, 2));
    }

    console.log("---\n");
});

console.log("Testing complete!");
