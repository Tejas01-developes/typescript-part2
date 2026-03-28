import mysql from 'mysql2';
import * as dotenv from 'dotenv';
dotenv.config();
export const mysqlconnect = () => {
    try {
        const db = mysql.createPool({
            host: process.env.MYSQL_HOST,
            port: Number(process.env.MYSQL_PORT),
            database: process.env.MYSQL_DB,
            user: process.env.MYSQL_ROOT,
            password: process.env.MYSQL_PASS
        });
        console.log("mysql database connected");
    }
    catch (err) {
        console.log("mysql database not conected");
    }
};
//# sourceMappingURL=mysqlconnection.js.map