import { NextApiRequest, NextApiResponse } from "next";
import sql, { config as MsSqlConfig, ConnectionPool } from "mssql";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  // Ensure environment variables are defined
  if (
    !process.env.MS_SQL_USER ||
    !process.env.MS_SQL_PASSWORD ||
    !process.env.MS_SQL_SERVER ||
    !process.env.MS_SQL_DATABASE
  ) {
    console.error("Missing MS SQL environment variables");
    return res
      .status(500)
      .json({ message: "Database connection configuration incomplete." });
  }

  const config: MsSqlConfig = {
    user: process.env.MS_SQL_USER,
    password: process.env.MS_SQL_PASSWORD,
    server: process.env.MS_SQL_SERVER,
    database: process.env.MS_SQL_DATABASE,
    options: {
      encrypt: true, // For Azure SQL or other SSL enabled servers
      trustServerCertificate: true, // Change to false for production if using proper certificate
    },
  };

  let pool: ConnectionPool | undefined;

  try {
    pool = await sql.connect(config);
    const result = await pool.request().query`
            SELECT Id, Name, ShortName, Link 
            FROM scholar 
            WHERE ShortName IS NOT NULL 
            ORDER BY Name
        `;

    return res.status(200).json(result.recordset);
  } catch (error) {
    console.error("Error fetching scholars:", error);
    return res.status(500).json({ message: "Internal server error" });
  } finally {
    if (pool) {
      try {
        await pool.close();
      } catch (e) {
        console.error("Error closing SQL connection pool:", e);
      }
    }
  }
}
