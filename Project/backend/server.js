import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./db.js";

dotenv.config();
connectDB();
const app = express();


app.use(express.json());
app.use(cors());


app.get("/", (req, res) => {
    res.send("Hello World");
})
const startServer = async () => {
    try {
        await connectDB();

        app.listen(3000, () => {
            console.log("Server is running on port 3000...");
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
    }
};

startServer();