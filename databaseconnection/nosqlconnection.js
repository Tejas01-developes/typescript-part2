import { MongoClient } from "mongodb";
import dotenv from 'dotenv';
dotenv.config();
const nosqldb = new MongoClient(process.env.NOSQL_LINK);
let db;
export const atlasconnect = async () => {
    try {
        await nosqldb.connect();
        db = nosqldb.db(process.env.NOSQL_DB);
        return console.log("mongo db connected");
    }
    catch (err) {
        console.log("db connection failed");
    }
};
export { db };
//# sourceMappingURL=nosqlconnection.js.map