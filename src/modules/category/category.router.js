import { Router } from "express";
import { auth } from "../../middleware/auth.js";
import { endpoint } from "../indexEndpoint.js";
import { fileValidation, HME, myMulter } from "../../services/multer.js";
import * as categoryController from "./controller/category.controller.js";
import  subcategoryRouter  from "../subcategory/subcategory.router.js";
const router = Router();

router.use("/:categoryId/subcategory", subcategoryRouter);
router.post(
  "/add",
  auth(endpoint.createCategory),
  HME,
  myMulter(fileValidation.image).single("image"),
  categoryController.createCategory
);
router.put(
  "/edit/:id",
  auth(endpoint.editCategory),
  HME,
  myMulter(fileValidation.image).single("image"),
  categoryController.updateCategory
);
router.get("/", categoryController.getAllCats);
router.get("/:id", categoryController.getCat);
export default router;
