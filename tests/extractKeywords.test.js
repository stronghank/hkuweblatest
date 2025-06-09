function extractKeywords(query) {
    // 移除多余的空格并规范化
    query = query.trim().replace(/\s+/g, " ");

    // 用于存储最终的关键词
    const keywords = [];

    // 处理没有特殊符号且不包含逻辑运算符的单一查询
    if (
        !query.includes("AND") &&
        !query.includes("OR") &&
        !query.includes('"') &&
        !query.includes("'") &&
        !query.includes("=") &&
        !query.includes("!") &&
        !query.includes("^")
    ) {
        return [query];
    }

    // 定义正则表达式来匹配不同的模式：
    // 1. 双引号内容
    // 2. 单引号内容
    // 3. 等号后跟着的双引号内容（特殊处理）
    // 4. 感叹号内容
    // 5. 普通单词
    const regex =
        /"([^"]+)"|'([^']+)'|="([^"]+)"|!([^ ]+)|(?:^|[^a-zA-Z])([a-zA-Z][^ ]*)/g;

    let match;
    // 使用正则表达式逐个匹配
    while ((match = regex.exec(query)) !== null) {
        // 匹配双引号包裹的完整匹配
        if (match[1]) {
            keywords.push(match[1]);
        }
        // 匹配单引号包裹的包含表达
        else if (match[2]) {
            keywords.push(match[2]);
        }
        // 匹配等号后的双引号内容（特殊处理）
        else if (match[3]) {
            keywords.push(match[3]);
        }
        // 匹配否定表达
        else if (match[4]) {
            keywords.push(match[4]);
        }
        // 匹配普通单词
        else if (match[5]) {
            keywords.push(match[5]);
        }
    }

    // 过滤掉逻辑运算符 AND, OR
    return keywords.filter(
        (keyword) => !["AND", "OR"].includes(keyword.toUpperCase())
    );
}

test("test1", () => {
    expect(extractKeywords("language compete")).toEqual(["language compete"]);
});

test("test2", () => {
    expect(extractKeywords("covid AND choi")).toEqual(["covid", "choi"]);
});

test("test3", () => {
    expect(extractKeywords("covid OR choi")).toEqual(["covid", "choi"]);
});

test("test4", () => {
    expect(extractKeywords("covid OR choi AND language")).toEqual([
        "covid",
        "choi",
        "language",
    ]);
});

test("test5", () => {
    expect(extractKeywords("covid OR choi AND language OR compete")).toEqual([
        "covid",
        "choi",
        "language",
        "compete",
    ]);
});

test("test6", () => {
    expect(
        extractKeywords('covid OR \'choi AND !language AND ="language compete"')
    ).toEqual(["covid", "choi", "language", "language compete"]);
});

test("test7", () => {
    expect(
        extractKeywords('covid OR ^choi AND !language AND ="language compete"')
    ).toEqual(["covid", "choi", "language", "language compete"]);
});
