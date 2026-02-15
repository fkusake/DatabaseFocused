import InvenRepo from "./invenRepo.js";

export default class InvenController{
    constructor(){
        this.repo = new InvenRepo();
    }

    async addInven(req,res,next){
        try{
            const {supplierId,productName,price,quantity} = req.body;

            const validProductName = productName?.trim();

            if(!supplierId){
                return res.status(400).json("Supplier Id required");
            }
            if(!validProductName){
                return res.status(400).json("productName required");
            }
            if(price === undefined || price <= 0){
                return res.status(400).json("Invalid price : Price must be greater then zero");
            }
            if(quantity === undefined || quantity < 0){
                return res.status(400).json("Inavlid Quantity : Quantity must be greater or equal to zero");
            }

            const result = await this.repo.addInven(supplierId,validProductName,price,quantity);
            return res.status(201).json(result);
        }catch(error){
            console.log(error);
            next(error);
        }
    }

    async getInven(req,res,next){
        try{
            const result = await this.repo.getInven();
            return res.status(200).json(result);
        }catch(error){
            console.log(error);
        }
    }
}