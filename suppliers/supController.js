import Repo from "./supRepo.js";
export default class Controller{
    constructor(){
        this.repo = new Repo();
    }

    async addSup(req,res,next){
        try{
            const {name,city} = req.body;
            const validName = name?.trim();
            const validCity = city?.trim();
            if(!validName){
                return res.status(400).json("Name is required");
            }
            if(!validCity){
                return res.status(400).json("City is required");
            }
            const result = await this.repo.addSup(validName,validCity);
            return res.status(201).json(result);
        }catch(error){
            console.log(error);
        }
    }
}