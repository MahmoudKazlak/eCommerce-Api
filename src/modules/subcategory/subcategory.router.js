import { Router } from "express";
import { auth } from "../../middleware/auth.js";
import { endpoint } from "../indexEndpoint.js";
import { fileValidation, HME, myMulter } from "../../services/multer.js";
import * as subcategoryController from "./controller/subcategory.controller.js";
const router = Router({ mergeParams: true });


router.post(
  "/",
  auth(endpoint.createCategory),
  HME,
  myMulter(fileValidation.image).single("image"),
  subcategoryController.createsubCategory
);
router.put(
  "/edit/:id",
  auth(endpoint.editCategory),
  HME,
  myMulter(fileValidation.image).single("image"),
  subcategoryController.updatesubCategory
);
// router.get("/", categoryController.getAllCats);
// router.get("/:id", categoryController.getCat);
export default router;
