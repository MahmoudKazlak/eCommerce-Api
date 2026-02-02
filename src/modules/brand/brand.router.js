import { Router } from "express";
import { auth } from "../../middleware/auth.js";
import { endpoint } from "../indexEndpoint.js";
import { fileValidation, HME, myMulter } from "../../services/multer.js";
import * as brandController from "./controller/brand.controller.js";
const router = Router();

router.post(
  "/add",
  auth(endpoint.createBrand),
  HME,
  myMulter(fileValidation.image).single("image"),
  brandController.createBrand
);
router.put(
  "/edit/:id",
  auth(endpoint.editCategory),
  HME,
  myMulter(fileValidation.image).single("image"),
  brandController.updateBrand
);
router.get("/", brandController.getAllBrands);
router.get("/:id", brandController.getBrand);
export default router;
