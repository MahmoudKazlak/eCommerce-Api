import { Schema, Types, model } from "mongoose";

const brandSchema = new Schema(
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
      required: [true, "brand owner is required"],
    },
    slug: String,
  },
  { timestamps: true }
);

const brandModel = model("brand", brandSchema);

export default brandModel;
