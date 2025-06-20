import nlp from "compromise";

// TypeScript 类型定义 (已统一为单一递归类型)
interface FuseQuery {
    $or?: FuseQuery[];
    $and?: FuseQuery[];
    $path?: string;
    $val?: string;
    $exact?: boolean;
    $not?: boolean;
    [key: string]: any;
}

type QueryInput = string | FuseQuery;

const word_map = new Map<string, string[]>(
    Object.entries({
        genetic: ["genetics", "genetic"],
        diabete: ["diabetes", "diabetic"],
        diabetes: ["diabetes", "diabetic"],
        genetics: ["genetics", "genetic"],
    })
);

/**
 * 处理搜索查询并转换为 Fuse.js 兼容的查询格式
 *
 * 功能特性：
 * 1. 支持 AND 和 OR 操作符，AND 优先级高于 OR
 * 2. 每个搜索词会在所有指定的 keys 中搜索
 * 3. 支持 Fuse.js 的特殊修饰符：
 *    - 'term  : 包含匹配（模糊搜索）
 *    - =term  : 精确匹配
 *    - ^term  : 前缀匹配
 *    - !term  : 否定匹配
 * 4. 自动扁平化嵌套的 $or 查询以提高性能
 *
 * @param query - 搜索查询字符串或对象
 * @param keys - 要搜索的字段名数组
 * @returns Fuse.js 兼容的查询对象
 *
 * @example
 * // 简单 OR 查询
 * processFuseSearchQuery("covid OR choi", ["title", "author"])
 * // 返回: { $or: [{ title: "covid" }, { author: "covid" }, { title: "choi" }, { author: "choi" }] }
 *
 * // 特殊修饰符示例
 * processFuseSearchQuery("^covid AND !choi", ["title", "author"])
 * // 前缀匹配covid且不包含choi
 *
 * // 精确匹配示例
 * processFuseSearchQuery('="scheme language"', ["title", "author"])
 * // 精确匹配"scheme language"字符串
 */
export function processFuseSearchQuery(
    query: QueryInput,
    keys: string[]
): FuseQuery {
    // Generate plural and singular forms of a term
    function generateWordForms(word: string): string[] {
        if (word_map.has(word)) {
            return word_map.get(word) || [];
        }

        const forms = new Set<string>();
        forms.add(word); // Original form

        try {
            const plural = nlp(word).nouns().toPlural().text();
            const singular = nlp(word).nouns().toSingular().text();

            if (plural && plural.trim() !== word && plural.trim() !== "") {
                forms.add(plural.trim());
            }
            if (
                singular &&
                singular.trim() !== word &&
                singular.trim() !== ""
            ) {
                forms.add(singular.trim());
            }
        } catch (error) {
            // If compromise.js fails, just use the original word
            console.warn(`Failed to process word forms for "${word}":`, error);
        }

        return Array.from(forms);
    }

    // Helper to process a single term with modifiers and generate all word forms
    function processTerm(term: string, key: string): FuseQuery[] {
        if (typeof term !== "string") return [{ [key]: term }];

        let pattern = term;
        let modifier = "";

        // Handle modifiers
        if (term.startsWith("~") && !term.startsWith("'=")) {
            // 模糊匹配 - term
            pattern = term.substring(1);
            modifier = "";
        } else if (term.startsWith("=")) {
            // 精确匹配 - =term
            pattern = term.substring(1);
            modifier = "=";
        } else if (term.startsWith("^")) {
            // 前缀匹配 - ^term
            pattern = term.substring(1);
            modifier = "^";
        } else if (term.startsWith("!")) {
            // 否定匹配 - !term
            pattern = term.substring(1);
            modifier = "!";
        } else {
            // 默认包含模式 - 'term
            pattern = term;
            modifier = "'";
        }

        // Generate all word forms for the base pattern
        const wordForms = generateWordForms(pattern);

        // Create query items for each word form
        return wordForms.map((form) => ({
            [key]: modifier + form,
        }));
    }

    // Create a term that can match in any of the specified keys
    function createMultiKeyTerm(term: string): FuseQuery {
        const allTerms: FuseQuery[] = [];

        keys.forEach((key) => {
            const termVariations = processTerm(term, key);
            allTerms.push(...termVariations);
        });

        return {
            $or: allTerms,
        };
    }

    // Flatten nested $or and $and operations where possible
    function flattenQuery(query: FuseQuery): FuseQuery {
        if (query.$or) {
            const flattenedOr: FuseQuery[] = [];
            query.$or.forEach((item: FuseQuery) => {
                if (item.$or) {
                    // Flatten nested $or
                    flattenedOr.push(...item.$or);
                } else {
                    flattenedOr.push(item);
                }
            });
            return { $or: flattenedOr };
        } else if (query.$and) {
            const flattenedAnd: FuseQuery[] = [];
            query.$and.forEach((item: FuseQuery) => {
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
    }

    // Parse quoted strings and operators
    function parseTokens(queryString: string): string[] {
        const tokens: string[] = [];
        let current = "";
        let inQuotes = false;
        let quoteChar = "";

        for (let i = 0; i < queryString.length; i++) {
            const char = queryString[i];

            if (!inQuotes && (char === '"' || char === "'")) {
                // Start of quoted string
                inQuotes = true;
                quoteChar = char;
                current += char;
            } else if (inQuotes && char === quoteChar) {
                // End of quoted string
                inQuotes = false;
                current += char;
                tokens.push(current.trim());
                current = "";
                quoteChar = "";
            } else if (!inQuotes && char === " ") {
                // Space outside quotes - potential token boundary
                if (current.trim()) {
                    tokens.push(current.trim());
                    current = "";
                }
            } else {
                current += char;
            }
        }

        // Add final token
        if (current.trim()) {
            tokens.push(current.trim());
        }

        return tokens;
    }

    // Parse string query with proper operator precedence and default AND logic
    function parseStringQuery(queryString: string): FuseQuery {
        // Parse tokens respecting quoted strings
        const tokens = parseTokens(queryString);

        // Process tokens to handle operators (case-insensitive)
        const processedTokens: string[] = [];
        let i = 0;

        while (i < tokens.length) {
            const token = tokens[i];
            if (!token) {
                i++;
                continue;
            }

            const upperToken = token.toUpperCase();

            if (upperToken === "AND" || upperToken === "OR") {
                // Convert to uppercase for consistent processing
                processedTokens.push(upperToken);
            } else {
                // Handle quoted strings - remove outer quotes for processing
                if (
                    (token.startsWith('"') && token.endsWith('"')) ||
                    (token.startsWith("'") && token.endsWith("'"))
                ) {
                    // This is a quoted string - treat as single term
                    processedTokens.push(token.slice(1, -1));
                } else {
                    processedTokens.push(token);
                }
            }
            i++;
        }

        // If no explicit operators, join with AND
        if (
            !processedTokens.some((token) => token === "AND" || token === "OR")
        ) {
            const joinedTokens = processedTokens.join(" AND ");
            return parseOperatorQuery(joinedTokens);
        }

        // Join back and process with operators
        const joinedQuery = processedTokens.join(" ");
        return parseOperatorQuery(joinedQuery);
    }

    // Parse query with operators (now expects normalized uppercase operators)
    function parseOperatorQuery(queryString: string): FuseQuery {
        // First, split by OR (lowest precedence)
        const orParts = queryString
            .split(" OR ")
            .map((part: string) => part.trim());

        if (orParts.length > 1) {
            // Handle OR operations
            const orQuery: FuseQuery = {
                $or: orParts.map((part: string) => parseOperatorQuery(part)),
            };

            // Check if all parts are simple multi-key terms (no AND/OR operations)
            const allSimpleTerms = orParts.every(
                (part) => !part.includes(" AND ") && !part.includes(" OR ")
            );

            if (allSimpleTerms) {
                // Flatten simple OR terms for better performance
                return flattenQuery(orQuery);
            } else {
                // Keep structure for complex queries
                return orQuery;
            }
        }

        // Then, split by AND (higher precedence)
        const andParts = queryString
            .split(" AND ")
            .map((part: string) => part.trim());

        if (andParts.length > 1) {
            // Handle AND operations
            const andQuery: FuseQuery = {
                $and: andParts.map((part: string) => createMultiKeyTerm(part)),
            };
            return flattenQuery(andQuery);
        }

        // Single term - create multi-key search
        return createMultiKeyTerm(queryString);
    }

    // Process $or clause - now handles word forms for all terms
    function processOrClause(orClause: FuseQuery[]): FuseQuery {
        const allOrTerms: FuseQuery[] = [];

        orClause.forEach((item: FuseQuery) => {
            if (item.$and || item.$or) {
                // Handle nested queries
                const nestedResult = processQuery(item);
                allOrTerms.push(nestedResult);
            } else {
                // Handle simple key-value pairs
                Object.keys(item).forEach((key) => {
                    const term = item[key];
                    if (typeof term === "string") {
                        const termVariations = processTerm(term, key);
                        allOrTerms.push(...termVariations);
                    } else {
                        allOrTerms.push({ [key]: term });
                    }
                });
            }
        });

        return { $or: allOrTerms };
    }

    // Process $and clause - now handles word forms for all terms
    function processAndClause(andClause: FuseQuery[]): FuseQuery {
        const andTerms: FuseQuery[] = [];

        andClause.forEach((item: FuseQuery) => {
            if (item.$and || item.$or) {
                // Handle nested queries
                const nestedResult = processQuery(item);
                andTerms.push(nestedResult);
            } else {
                // Handle simple key-value pairs
                // For AND operations, each term gets expanded to include all word forms
                // but we need to create separate OR groups for each original term
                const termOrGroups: FuseQuery[] = [];

                Object.keys(item).forEach((key) => {
                    const term = item[key];
                    if (typeof term === "string") {
                        const termVariations = processTerm(term, key);
                        termOrGroups.push(...termVariations);
                    } else {
                        termOrGroups.push({ [key]: term });
                    }
                });

                if (termOrGroups.length > 1) {
                    andTerms.push({ $or: termOrGroups });
                } else {
                    andTerms.push(...termOrGroups);
                }
            }
        });

        return { $and: andTerms };
    }

    // Main query processor
    function processQuery(query: FuseQuery): FuseQuery {
        if (query.$or) {
            return processOrClause(query.$or);
        } else if (query.$and) {
            return processAndClause(query.$and);
        } else {
            // Handle simple key-value query
            const allTerms: FuseQuery[] = [];
            Object.keys(query).forEach((key) => {
                const term = query[key];
                if (typeof term === "string") {
                    const termVariations = processTerm(term, key);
                    allTerms.push(...termVariations);
                } else {
                    allTerms.push({ [key]: term });
                }
            });

            if (allTerms.length > 1) {
                return { $or: allTerms };
            } else {
                return allTerms[0] || query;
            }
        }
    }

    // Handle string queries vs object queries
    if (typeof query === "string") {
        return parseStringQuery(query);
    }

    return processQuery(query);
}
