import dotenv from "dotenv";
dotenv.config();
import express from "express";
import supRouter from "./suppliers/supRouter.js";
import invenRouter from "./inventory/invenRouter.js";
import db from "./db.js";

const server = express();


server.use(express.json());

server.use("/api/supplier",supRouter);
server.use("/api/inventory",invenRouter);

server.use((error,req,res,next)=>{
    if(error.statusCode){
        return res.status(error.statusCode).json(error.message);
    }
    return res.status(400).json("Something went wrong at the server");
})


server.listen(3000,()=>{
    db();
    console.log("Server is at 3000");
})