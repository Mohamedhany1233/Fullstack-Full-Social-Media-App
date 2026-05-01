import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/db.js";
import { inngest, functions } from "./inngest/index.js";
import { serve } from "inngest/express";
import User from "./models/User.js";

const app = express();

await connectDB();

app.use(express.json());
app.use(cors());
app.use("/api/inngest", serve({ client: inngest, functions }));

app.get("/", (req, res) => res.send("Server Is Running"));

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => console.log(`Server Is Running At ${PORT}`));
