import { poolConnect, sql } from "@/lib/db/sql";
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    if (req.method === "GET") {
        const { id } = req.query;
        const client = await poolConnect;
        const result = await client.query(
            `SELECT * FROM collection WHERE id = ${id}`
        );
        res.status(200).json(result.recordset);
    } else if (req.method === "PUT") {
        try {
            const id = req.query.id;
            const {
                index,
                journal,
                title,
                year,
                abstract,
                principalInvestigator,
                piDepartment,
                piRemarks,
                dataSource,
                population,
                sampleSize,
                remark,
                doi,
                authors,
            } = req.body;

            // Validate input
            if (
                typeof id !== "number" ||
                typeof principalInvestigator !== "string" ||
                typeof piDepartment !== "string" ||
                typeof title !== "string" ||
                typeof year !== "number" ||
                typeof journal !== "string" ||
                typeof dataSource !== "string" ||
                typeof sampleSize !== "string" ||
                typeof doi !== "string"
            ) {
                return res.status(400).json({ message: "Invalid input" });
            }

            // Connect to the database
            const client = await poolConnect;
            const request = new sql.Request(client);

            request.input("id", sql.Int, id);
            request.input("index", sql.Int, index);
            request.input("journal", sql.VarChar, journal);
            request.input("title", sql.VarChar, title);
            request.input("year", sql.Int, year);
            request.input("abstract", sql.VarChar, abstract);
            request.input(
                "principalInvestigator",
                sql.VarChar,
                principalInvestigator
            );
            request.input("piDepartment", sql.VarChar, piDepartment);
            request.input("piRemarks", sql.VarChar, piRemarks);
            request.input("dataSource", sql.VarChar, dataSource);
            request.input("population", sql.VarChar, population);
            request.input("sampleSize", sql.VarChar, sampleSize);
            request.input("remark", sql.VarChar, remark);
            request.input("doi", sql.VarChar, doi);
            request.input("authors", sql.NVarChar, authors); // Using NVarChar for JSON string

            await request.query(`
        UPDATE collection
        SET
          "index" = @index,
          journal = @journal,
          title = @title,
          year = @year,
          abstract = @abstract,
          principalInvestigator = @principalInvestigator,
          piDepartment = @piDepartment,
          piRemarks = @piRemarks,
          dataSource = @dataSource,
          population = @population,
          sampleSize = @sampleSize,
          remark = @remark,   
          doi = @doi,
          authors = @authors
        WHERE id = @id
      `);

            return res.status(200).json({ message: "Research entry updated" });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: "Internal server error" });
        }
    } else {
        res.setHeader("Allow", ["PUT"]);
        return res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}
