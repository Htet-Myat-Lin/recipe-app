import dotenv from "dotenv";
dotenv.config();
import app from "./app";
import {connectDb} from "./config/db";

connectDb().then(() => console.log("Database Connected!"));
app.listen(process.env.PORT, () => {
    console.log("Server is running on port " + process.env.PORT);
})