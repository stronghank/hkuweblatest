// 直接引入函数定义进行测试
function processFuseSearchQuery(query, keys) {
    // Helper to process a single term with modifiers
    function processTerm(term, key) {
        if (typeof term !== "string") return { [key]: term };

        let pattern = term;

        // Handle modifiers - Fuse.js直接使用原始格式
        // 包含匹配（模糊搜索）- 'term
        // 精确匹配 - =term
        // 前缀匹配 - ^term
        // 否定匹配 - !term
        return { [key]: pattern };
    }

    // Create a term that can match in any of the specified keys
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
    }

    // Parse string query with proper operator precedence (AND has higher precedence than OR)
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
    function processAndClause(andClause) {
        const andPatterns = andClause.map((item) => {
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
    function processQuery(query) {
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

// 测试数据
const keys = ["title", "author"];

console.log("=== 测试Fuse.js特殊修饰符支持 ===\n");

// 测试1: 精确匹配
console.log('测试1: 精确匹配 - ="scheme language"');
const query1 = processFuseSearchQuery('="scheme language"', keys);
console.log(JSON.stringify(query1, null, 2));
console.log();

// 测试2: 前缀匹配
console.log("测试2: 前缀匹配 - ^covid AND choi");
const query2 = processFuseSearchQuery("^covid AND choi", keys);
console.log(JSON.stringify(query2, null, 2));
console.log();

// 测试3: 否定匹配
console.log("测试3: 否定匹配 - covid AND !choi");
const query3 = processFuseSearchQuery("covid AND !choi", keys);
console.log(JSON.stringify(query3, null, 2));
console.log();

// 测试4: 包含匹配（模糊搜索）
console.log("测试4: 包含匹配 - 'anxiety");
const query4 = processFuseSearchQuery("'anxiety", keys);
console.log(JSON.stringify(query4, null, 2));
console.log();

// 测试5: 混合修饰符
console.log("测试5: 混合修饰符 - ^covid OR !depression AND =exact");
const query5 = processFuseSearchQuery("^covid OR !depression AND =exact", keys);
console.log(JSON.stringify(query5, null, 2));
console.log();

// 测试6: 普通搜索（无修饰符）
console.log("测试6: 普通搜索 - covid OR choi");
const query6 = processFuseSearchQuery("covid OR choi", keys);
console.log(JSON.stringify(query6, null, 2));
console.log();

// 测试7: 复杂查询
console.log('测试7: 复杂查询 - ^covid AND !anxiety OR ="Hong Kong"');
const query7 = processFuseSearchQuery(
    '^covid AND !anxiety OR ="Hong Kong"',
    keys
);
console.log(JSON.stringify(query7, null, 2));
