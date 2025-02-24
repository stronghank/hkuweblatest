// /* eslint-disable import/no-anonymous-default-export */
// /* eslint-disable import/no-extraneous-dependencies */
// /* eslint-disable global-require */
// /* eslint-disable consistent-return */
// import { ConnectionPool, Request } from 'mssql';

// interface Config {
//   user: string | undefined;
//   password: string | undefined;
//   server: string | undefined;
//   database: string | undefined;
//   options: {
//     encrypt: boolean;
//     trustServerCertificate: boolean;
//   };
// }

// const config: Config = {
//   user: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   server: process.env.DB_SERVER,
//   database: process.env.DB_DATABASE,
//   options: {
//     encrypt: false, // TODO 本地所以 false
//     trustServerCertificate: true,
//   }
// };


// export default async (req:any, res:any) => {
//   let pool;
//   try {
//     pool = new ConnectionPool({
//       user: 'sa',
//       password: 'root',
//       server: 'localhost\\SQLEXPRESS',
//       database: 'hkuwebcatalog',
//       options: {
//         encrypt: false,
//         trustServerCertificate: true
//       }
//     });
//     await pool.connect();
//     // console.log(req.body);
//     console.log("successfully connected")
//     const result = await pool.query`SELECT * FROM collection`;
//     return res.status(200).json(result.recordset);
//   } catch (err: any) {
//     console.log(err.message);
//     return res.status(500).send(err.message);
//   } finally {
//     if (pool) {
//       await pool.close();
//     }
//   }
// };