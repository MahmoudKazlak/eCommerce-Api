import { hashSync } from "bcrypt";
import { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    userName: {
      type: String,
      required: [true, "username is required"],
      min: [3, "min length is 3"],
      max: [25, "max length is 25"],
    },
    email: {
      type: String,
      unique: [true, "email exists"],
      required: [true, "email is required"],
    },
    password: {
      type: String,
      required: [true, "password is required"],
    },
    phone: String,
    role: {
      type: String,
      enum: ["admin", "user"],
      default: "user",
    },
    confirmEmail: {
      type: Boolean,
      default: false,
    },
    image: String,
    blocked: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const userModel = model("user", userSchema);

export default userModel;
