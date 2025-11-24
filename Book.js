import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  description: { type: String },
  category: { type: String },
  price: { type: Number, required: true },
  stock: { type: Number, default: 1 },
  photo: { type: String, default: "default.png" }
}, { timestamps: true });

export default mongoose.model("Book", bookSchema);
