import mongoose from "mongoose";


const schema = mongoose.Schema({
    name:{type:String,required:true},
    city:{type:String,required:true}
})

const supModel = mongoose.model("users",schema);

export default supModel;