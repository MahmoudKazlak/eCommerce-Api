import orderModel from "../../../../DB/model/order.model.js";
import productModel from "../../../../DB/model/product.model.js";
import { asyncHandler } from "../../../middleware/asyncHandler.js";

export const createOrder = asyncHandler(async (req, res, next) => {
  const { products, address, phoneNumber, paymentType } = req.body;

  let finalProductList = [];
  let orderTotalPrice = 0;

  for (const item of products) {
    const product = await productModel.findById(item.productId);

    if (!product) {
      return next(
        new Error(`Product ${item.productId} not found`, { cause: 404 }),
      );
    }
    if (product.stock < item.quantity) {
      return next(
        new Error(`Insufficient stock for ${product.name}`, { cause: 400 }),
      );
    }

    const totalItemPrice = product.finalPrice * item.quantity;
    orderTotalPrice += totalItemPrice;

    finalProductList.push({
      productId: product._id,
      quantity: item.quantity,
      unitPrice: product.price,
      finalPrice: product.finalPrice,
    });
  }

  const order = await orderModel.create({
    userId: req.user._id,
    products: finalProductList,
    totalPrice: orderTotalPrice,
    address,
    phoneNumber,
    paymentType,
  });

  if (!order) {
    return next(new Error("Fail to place order", { cause: 400 }));
  }

  for (const item of products) {
    await productModel.findByIdAndUpdate(item.productId, {
      $inc: { stock: -item.quantity, soldItems: item.quantity },
    });
  }

  res.status(201).json({ message: "Order created successfully", order });
});

export const cancelOrder = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const { reason } = req.body;

  const order = await orderModel.findOne({ _id: id, userId: req.user._id });

  if (!order) {
    return next(new Error("Order not found", { cause: 404 }));
  }

  if (order.status === "delivered" || order.status === "canceled") {
    return next(
      new Error(`Cannot cancel order with status ${order.status}`, {
        cause: 400,
      }),
    );
  }

  const updatedOrder = await orderModel.findByIdAndUpdate(
    id,
    {
      status: "canceled",
      reason,
    },
    { new: true },
  );

  for (const item of order.products) {
    await productModel.findByIdAndUpdate(item.productId, {
      $inc: { stock: item.quantity, soldItems: -item.quantity },
    });
  }

  res
    .status(200)
    .json({ message: "Order canceled successfully", updatedOrder });
});
