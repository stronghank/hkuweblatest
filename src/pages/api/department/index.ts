import { NextApiRequest, NextApiResponse } from "next";
import { poolConnect } from "@/lib/db/sql";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method === "GET") {
    try {
      const client = await poolConnect;
      const result = await client.query("SELECT * FROM department");
      return res.status(200).json(result.recordset);
    } catch (error) {
      console.error("Error fetching departments:", error);
      return res.status(500).json({ error: "Failed to fetch departments" });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
