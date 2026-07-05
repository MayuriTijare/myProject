import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import process from "process";

import connectDB from "./config/db.js";

dotenv.config({ path: "./.env" });

console.log("URL:", process.env.MONGO_URL);

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.listen(5000, () => {
  console.log("Server running");
});
