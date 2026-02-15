import supModel from "./supSchema.js";
export default class Repo{

    async addSup(name,city){
        try{
            const newData = new supModel({
                name:name,
                city:city
            })
            await newData.save();
            return newData;
        }catch(error){
            console.log(error);
        }
    }
}