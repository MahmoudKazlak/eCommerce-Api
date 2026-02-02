import { Schema, Types, model } from "mongoose";

const productSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "username is required"],
      min: [3, "min length is 3"],
      max: [25, "max length is 25"],
      unique: [true, "name must not be duplicated"],
      trim: true,
    },
    description: String,
    images: [String],
    ImagePubIds: [String],
    amount: {
      type: Number,
      default: 0,
    },
    soldItems: {
      type: Number,
      default: 0,
    },
    stock: {
      type: Number,
      default: 0,
    },
    price: {
      type: Number,
      default: 0,
    },
    discount: {
      type: Number,
      default: 0,
    },
    finalPrice: {
      type: Number,
      default: 0,
    },
    colors: {
      type: [String],
    },
    sizes: {
      type: [String],
      enum: ["s", "m", "l", "xl", "xxl"],
    },
    createdBy: {
      type: Types.ObjectId,
      ref: "user",
      required: [true, "product owner is required"],
    },
    categoryId: {
      type: Types.ObjectId,
      ref: "category",
    },
    subcategoryId: {
      type: Types.ObjectId,
      ref: "subcategory",
    },
    brandId: {
      type: Types.ObjectId,
      ref: "brand",
    },
    slug: String,
  },
  { timestamps: true }
);

const productModel = model("product", productSchema);

export default productModel;
