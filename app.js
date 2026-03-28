import express from 'express';
import { mysqlconnect } from './databaseconnection/mysqlconnection.js';
import { atlasconnect } from './databaseconnection/nosqlconnection.js';
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
mysqlconnect();
atlasconnect();
app.listen(3000, () => {
    console.log("server running on the port 3000");
});
//# sourceMappingURL=app.js.map