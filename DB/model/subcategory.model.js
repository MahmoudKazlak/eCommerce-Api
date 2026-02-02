import { Schema, Types, model } from "mongoose";

const subcategorySchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "username is required"],
      min: [3, "min length is 3"],
      max: [25, "max length is 25"],
      unique: [true, "name must not be duplicated"],
    },
    image: String,
    ImagePubId: String,
    createdBy: {
      type: Types.ObjectId,
      ref: "user",
      required: [true, "category owner is required"],
    },
    slug: String,
    categoryId: {
      type: Types.ObjectId,
      ref: "category",
    },
  },
  { timestamps: true }
);

const subcategoryModel = model("subcategory", subcategorySchema);

export default subcategoryModel;
