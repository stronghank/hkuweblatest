import prisma from "@/lib/prisma";
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method Not Allowed" });
    }

    const {
        query,
        keywords,
        userId,
        resultsCount,
        top5AvgScore,
        top5Results,
        bestScore,
    } = req.body;

    if (!query || !userId) {
        return res.status(400).json({ error: "Invalid query parameter" });
    }

    try {
        await prisma.searchQuery.create({
            data: {
                query,
                keywords,
                userId,
                resultsCount,
                top5AvgScore,
                top5Results,
                bestScore,
            },
        });

        return res.status(200).json({
            status: "success",
            message: "Search query saved successfully",
        });
    } catch (error) {
        console.error("Error saving search query:", error);
        return res.status(500).json({
            status: "error",
            message: "Internal Server Error",
        });
    }
}
