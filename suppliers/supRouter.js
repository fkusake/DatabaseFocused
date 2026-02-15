import express from "express";
import Controller from "./supController.js";


const supRouter = express.Router();

const instance = new Controller();


supRouter.post("/",(req,res,next)=>{
    instance.addSup(req,res,next);
})

export default supRouter;