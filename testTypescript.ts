// Test TypeScript implementation
import { processFuseSearchQuery } from "./src/utils/searchQueryProcessor";

console.log("Testing TypeScript implementation...\n");

const keys = ["title", "author"];

// Test basic functionality
const result1 = processFuseSearchQuery("=covid OR 'choi", keys);
console.log("Simple OR with modifiers:", JSON.stringify(result1, null, 2));

const result2 = processFuseSearchQuery(
    "^covid AND !choi OR ='exact term'",
    keys
);
console.log("Complex query:", JSON.stringify(result2, null, 2));

console.log("\nTypeScript implementation test completed!");
