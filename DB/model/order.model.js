import { Schema, Types, model } from "mongoose";

const orderSchema = new Schema(
  {
    userId: {
      type: Types.ObjectId,
      ref: "user",
      required: [true, "Order must belong to a user"],
    },
    products: [
      {
        productId: { type: Types.ObjectId, ref: "product", required: true },
        quantity: { type: Number, default: 1 },
        unitPrice: { type: Number, required: true },
        finalPrice: { type: Number, required: true },
      },
    ],
    totalPrice: {
      type: Number,
      default: 0,
    },
    address: {
      type: String,
      required: [true, "Shipping address is required"],
    },
    phoneNumber: [String],
    paymentType: {
      type: String,
      enum: ["cash", "card"],
      default: "cash",
    },
    status: {
      type: String,
      enum: [
        "pending",
        "confirmed",
        "onWay",
        "delivered",
        "canceled",
        "rejected",
      ],
      default: "pending",
    },
    reason: String,
  },
  { timestamps: true },
);

const orderModel = model("order", orderSchema);
export default orderModel;
