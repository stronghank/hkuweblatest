import { Role } from "@/pages/api/auth/[...nextauth]";
import { ResearchData } from "@/types/collection";
import { User } from "next-auth";

export function capitalizeTitle(title: string) {
    return title.charAt(0).toUpperCase() + title.slice(1).toLowerCase();
}

export function isAdminUser(user: User | null) {
    if (!user) return false;
    return (
        user.roles.includes(Role.LibraryAdmin) ||
        user.roles.includes(Role.SystemAdmin)
    );
}

export function hasActiveFilters(filters: Record<string, string>): boolean {
    return Object.values(filters).some((value) => value !== "");
}

export function delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

export function extractKeywords(query: string): string[] {
    // 移除多余的空格并规范化
    query = query.trim().replace(/\s+/g, " ");

    // 用于存储最终的关键词
    const keywords: string[] = [];

    // 先提取双引号内的内容
    const quotedMatches = query.match(/"([^"]+)"/g);
    if (quotedMatches) {
        quotedMatches.forEach((match) => {
            // 移除双引号并添加到关键词列表
            keywords.push(match.slice(1, -1));
        });
        // 从查询中移除已处理的双引号内容
        query = query.replace(/"[^"]+"/g, "");
    }

    // 移除所有逻辑词和特殊符号
    query = query.replace(/[!'=^]/g, " "); // 移除特殊符号
    query = query.replace(/\bAND\b|\bOR\b/gi, " "); // 移除逻辑运算符

    // 提取剩余的普通单词
    const words = query.match(/\b[a-zA-Z][a-zA-Z0-9]*\b/g);
    if (words) {
        keywords.push(...words);
    }

    // 过滤掉空字符串并返回
    return keywords.filter((keyword) => keyword.trim().length > 0);
}
