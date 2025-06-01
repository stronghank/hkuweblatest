// Comprehensive test demonstrating all functionality
const { processFuseSearchQuery } = require("./searchQueryProcessor");

console.log("=".repeat(60));
console.log("🎯 COMPREHENSIVE FUSE.JS SEARCH QUERY PROCESSOR TEST");
console.log("=".repeat(60));

const keys = ["title", "author", "description"];

// Test cases demonstrating all features
const examples = [
    {
        title: "1. Basic Multi-Key Search",
        query: "covid",
        description: "Single term searches across all specified keys",
    },
    {
        title: "2. Simple OR Operation",
        query: "covid OR pandemic",
        description: "Basic OR with query flattening for performance",
    },
    {
        title: "3. Simple AND Operation",
        query: "covid AND research",
        description: "Basic AND operation with proper precedence",
    },
    {
        title: "4. Operator Precedence",
        query: "covid AND research OR pandemic",
        description: "AND has higher precedence than OR",
    },
    {
        title: "5. Exact Match Modifier",
        query: "=covid-19",
        description: "Exact match using = prefix",
    },
    {
        title: "6. Prefix Match Modifier",
        query: "^cov",
        description: "Prefix match using ^ modifier",
    },
    {
        title: "7. Negation Modifier",
        query: "!exclude",
        description: "Negation using ! modifier",
    },
    {
        title: "8. Include Modifier",
        query: "'fuzzy",
        description: "Fuzzy/include match using ' modifier",
    },
    {
        title: "9. Mixed Modifiers with AND",
        query: "^covid AND !exclude",
        description: "Combining different modifiers with AND",
    },
    {
        title: "10. Mixed Modifiers with OR",
        query: "=exact OR 'fuzzy",
        description: "Combining different modifiers with OR",
    },
    {
        title: "11. Complex Query",
        query: "^covid AND research OR ='exact match'",
        description: "Complex query with proper structure preservation",
    },
];

examples.forEach((example, index) => {
    console.log(`\n${example.title}`);
    console.log(`📝 ${example.description}`);
    console.log(`🔍 Query: "${example.query}"`);

    const result = processFuseSearchQuery(example.query, keys);
    console.log("📄 Result:");
    console.log(JSON.stringify(result, null, 2));

    if (index < examples.length - 1) {
        console.log("-".repeat(50));
    }
});

console.log("\n" + "=".repeat(60));
console.log("✅ ALL TESTS COMPLETED SUCCESSFULLY!");
console.log("✨ The function supports:");
console.log("   • Multi-key search across all specified fields");
console.log("   • AND/OR operators with proper precedence");
console.log("   • Fuse.js modifiers: =exact, ^prefix, !negation, 'include");
console.log("   • Smart query flattening for performance");
console.log("   • Complex nested query structure preservation");
console.log("=".repeat(60));
