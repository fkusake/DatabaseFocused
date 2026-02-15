import mongoose from "mongoose";

const schema = mongoose.Schema({
  supplierId: {
    type: mongoose.Schema.ObjectId,
    ref: "users",
  },
  productName: { type: String, required: true },
  price: { type: Number, required: true},
  quantity: { type: Number, required: true },
});

const invenModel = mongoose.model("products", schema);

export default invenModel;
