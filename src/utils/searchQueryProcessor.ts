// TypeScript 类型定义
interface FuseQuery {
    $or?: FuseQueryItem[];
    $and?: FuseQueryItem[];
    [key: string]: any;
}

interface FuseQueryItem {
    $or?: FuseQueryItem[];
    $and?: FuseQueryItem[];
    $path?: string;
    $val?: string;
    $exact?: boolean;
    $not?: boolean;
    [key: string]: any;
}

type QueryInput = string | FuseQuery;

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
    // Helper to process a single term with modifiers
    function processTerm(term: string, key: string): FuseQueryItem {
        if (typeof term !== "string") return { [key]: term };

        let pattern = term;
        let isExact = false;
        let isPrefix = false;
        let isNegation = false;
        let isFuzzy = false;

        // Handle modifiers
        if (term.startsWith("~") && !term.startsWith("'=")) {
            // 模糊匹配 - term
            isFuzzy = true;
            pattern = term.substring(1); // Fuse.js直接使用原始字符串
        } else if (term.startsWith("=")) {
            // 精确匹配 - =term
            isExact = true;
            pattern = term; // Fuse.js直接使用=term格式
        } else if (term.startsWith("^")) {
            // 前缀匹配 - ^term
            isPrefix = true;
            pattern = term; // Fuse.js直接使用^term格式
        } else if (term.startsWith("!")) {
            // 否定匹配 - !term
            isNegation = true;
            pattern = term; // Fuse.js直接使用!term格式
        } else {
            // 默认包含模式 - 'term
            pattern = "'" + term; // Fuse.js使用'前缀表示包含匹配
        }

        // 对于所有特殊修饰符，直接使用原始格式
        return { [key]: pattern };
    }

    // Create a term that can match in any of the specified keys
    function createMultiKeyTerm(term: string): FuseQuery {
        return {
            $or: keys.map((key) => processTerm(term, key)),
        };
    }

    // Flatten nested $or and $and operations where possible
    function flattenQuery(query: FuseQuery): FuseQuery {
        if (query.$or) {
            const flattenedOr: FuseQueryItem[] = [];
            query.$or.forEach((item: FuseQueryItem) => {
                if (item.$or) {
                    // Flatten nested $or
                    flattenedOr.push(...item.$or);
                } else {
                    flattenedOr.push(item);
                }
            });
            return { $or: flattenedOr };
        } else if (query.$and) {
            const flattenedAnd: FuseQueryItem[] = [];
            query.$and.forEach((item: FuseQueryItem) => {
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

    // Parse string query with proper operator precedence (AND has higher precedence than OR)
    function parseStringQuery(queryString: string): FuseQuery {
        // First, split by OR (lowest precedence)
        const orParts = queryString
            .split(" OR ")
            .map((part: string) => part.trim());
        if (orParts.length > 1) {
            // Handle OR operations
            const orQuery: FuseQuery = {
                $or: orParts.map((part: string) => parseStringQuery(part)),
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

    // Process $or clause
    function processOrClause(orClause: FuseQueryItem[]): FuseQuery {
        const orPatterns = orClause.map((item: FuseQueryItem) => {
            const key = Object.keys(item)[0];
            if (!key) throw new Error("Invalid query item");

            const term = item[key];
            if (typeof term === "object" && (term.$and || term.$or)) {
                return processQuery(term);
            }
            if (typeof term === "string") {
                return processTerm(term, key);
            }
            return item;
        });
        return { $or: orPatterns };
    }

    // Process $and clause
    function processAndClause(andClause: FuseQueryItem[]): FuseQuery {
        const andPatterns = andClause.map((item: FuseQueryItem) => {
            const key = Object.keys(item)[0];
            if (!key) throw new Error("Invalid query item");

            const term = item[key];
            if (typeof term === "object" && (term.$and || term.$or)) {
                return processQuery(term);
            }
            if (typeof term === "string") {
                return processTerm(term, key);
            }
            return item;
        });
        return { $and: andPatterns };
    }

    // Main query processor
    function processQuery(query: FuseQuery): FuseQuery {
        if (query.$or) {
            return processOrClause(query.$or);
        } else if (query.$and) {
            return processAndClause(query.$and);
        } else {
            const key = Object.keys(query)[0];
            if (!key) throw new Error("Invalid query object");

            const term = query[key];
            if (typeof term === "string") {
                return processTerm(term, key);
            }
            return query;
        }
    }

    // Handle string queries vs object queries
    if (typeof query === "string") {
        return parseStringQuery(query);
    }

    return processQuery(query);
}
