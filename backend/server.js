import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./src/config/db.js";
import userRoutes from "./src/routes/users.routes.js"
const app = express();
dotenv.config();
const PORT = process.env.PORT || 7005;
app.use(cors());
app.use(express.json());
app.use("/api/users",userRoutes)

app.listen(PORT,()=>{
    console.log(`Server running on ${PORT}`);
})
