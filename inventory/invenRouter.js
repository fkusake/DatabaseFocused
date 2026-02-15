import express from "express";
import InvenController from "./invenController.js";


const invenRouter = express.Router();

const instance = new InvenController();

invenRouter.get("/",(req,res,next)=>{
    instance.getInven(req,res,next);
})

invenRouter.post("/",(req,res,next)=>{
    instance.addInven(req,res,next);  
})

export default invenRouter;