import { pipeline } from "@/lib/models/llm";
import { NextApiRequest, NextApiResponse } from "next";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const session = await getServerSession(req, res, authOptions);

    if (!session) {
        return res.status(401).json({
            error: "Unauthorized: Please sign in to access this resource",
        });
    }

    const { user } = session;

    if (!user.isAdmin) {
        return res.status(403).json({
            error: "Forbidden: You do not have permission to access this resource",
        });
    }

    try {
        if (req.method === "POST") {
            const { text } = req.body;

            if (!text) {
                return res
                    .status(400)
                    .json({ error: "Missing required text parameter" });
            }

            const result = await pipeline.invoke({ text });

            // 可以记录用户活动，如果需要的话
            console.log(`User ${user.name} extracted information from text`);

            return res.status(200).json(result);
        } else {
            return res.status(405).json({ error: "Method not allowed" });
        }
    } catch (error) {
        console.error("Error processing extraction request:", error);
        return res
            .status(500)
            .json({ error: "An error occurred while processing your request" });
    }
}
