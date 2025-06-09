import { NextApiRequest, NextApiResponse } from "next";
import prisma from "@/lib/prisma";

// 机器人User-Agent关键字
const botPatterns = [
    "bot",
    "crawl",
    "spider",
    "slurp",
    "archiver",
    "scraper",
    "googlebot",
    "bingbot",
    "baiduspider",
    "yandex",
    "duckduckbot",
].map((pattern) => pattern.toLowerCase());

const isBot = (userAgent: string) => {
    if (!userAgent || userAgent === "unknown") return true;
    const ua = userAgent.toLowerCase();
    return botPatterns.some((pattern) => ua.includes(pattern));
};

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    if (req.method !== "POST") {
        return res.status(405).json({
            status: "error",
            message: "Method not allowed",
        });
    }

    const { path, userId, userAgent, sessionId } = req.body;

    if (!path || !userId || !userAgent || !sessionId) {
        return res.status(400).json({
            status: "error",
            message: "Missing required parameters",
        });
    }

    // 机器人过滤
    if (isBot(userAgent)) {
        return res.status(200).json({
            status: "success",
            message: "Bot detected, page view not recorded",
        });
    }

    try {
        await prisma.pageView.create({
            data: {
                path,
                userId,
                userAgent,
                sessionId,
            },
        });

        return res.status(201).json({
            status: "success",
            message: "Page view recorded successfully",
        });
    } catch (error) {
        console.error("Error creating page view:", error);
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
        });
    }
}
