import { NextApiRequest, NextApiResponse } from "next";
import { poolConnect } from "@/lib/db/sql";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    if (req.method !== "DELETE") {
        return res.status(405).json({ message: "Method not allowed" });
    }

    try {
        const { ids } = req.body;

        if (!ids || !Array.isArray(ids) || ids.length === 0) {
            return res
                .status(400)
                .json({ message: "Invalid request: ids array is required" });
        }

        const client = await poolConnect;
        const query = `DELETE FROM collection WHERE id IN (${ids.map((id) => `'${id}'`).join(",")})`;
        await client.query(query);

        res.status(200).json({ message: "Records deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error });
    }
}
