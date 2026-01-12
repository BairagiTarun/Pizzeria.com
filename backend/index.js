import express from "express";
import dotenv from "dotenv";
import cors from 'cors'
dotenv.config();
import pizzeriaRoutes from "./routes/pizzeria.routes.js";
const PORT=process.env.PORT
const app=express();
app.use(cors())
app.use(express.json());
app.use("/api",pizzeriaRoutes);
app.get("/",(req,res)=>{res.send("Api Is working");});
app.listen(PORT,()=>{
    console.log(`Server is running ${PORT}`)
})