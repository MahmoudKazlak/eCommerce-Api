import { Router } from "express";
import { auth } from "../../middleware/auth.js";
import { endpoint } from "../indexEndpoint.js";
import * as orderController from "./controller/order.controller.js";

const router = Router();

router.post(
  "/",
  auth(endpoint.createOrder || ["user"]),
  orderController.createOrder,
);

router.patch(
  "/cancel/:id",
  auth(endpoint.cancelOrder || ["user"]),
  orderController.cancelOrder,
);

export default router;