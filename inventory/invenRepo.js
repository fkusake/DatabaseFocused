import invenModel from "./invenSchema.js";
import supModel from "../suppliers/supSchema.js";
import Error from "../ErrorHandler/error.js";

export default class InvenRepo {
  async addInven(id, name, price, quantity) {
    try {
      const valid = await supModel.findById(id);
      if (!valid) {
        throw new Error(400, "Supplier not found");
      }
      const newData = new invenModel({
        supplierId: id,
        productName: name,
        price: price,
        quantity: quantity,
      });
      await newData.save();
      return newData;
    } catch (error) {
      if (error.statusCode) {
        throw error
      } else {
        throw new Error(500, "Database Error");
      }
    }
  }

  async getInven() {
    try {
        const result = await supModel.aggregate([
            {$lookup:{
                from:"products",
                localField:"_id",
                foreignField:"supplierId",
                as:"products"
            }},
            {$project:{name:1,products:{$sortArray:{
                input:{$map:{
                input:{$range:[0,{$size:"$products"}]},
                as:"i",
                in:{
                    supplierId:{$arrayElemAt:["$products.supplierId","$$i"]},
                    productName:{$arrayElemAt:["$products.productName","$$i"]},
                    price:{$arrayElemAt:["$products.price","$$i"]},
                    quantity:{$arrayElemAt:["$products.quantity","$$i"]},
                    total:{$multiply:[{$arrayElemAt:["$products.quantity","$$i"]},{$arrayElemAt:["$products.price","$$i"]}]},
                }
            }},
            sortBy:{total:1}
            }
        }}}
        ])
        return result;
    } catch (error) {
      console.log(error);
    }
  }
}
