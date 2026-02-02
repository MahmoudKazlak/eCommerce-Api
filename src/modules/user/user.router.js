import { Router } from "express";
const router = Router();
import * as userController from "./controller/user.controller.js";
import { auth } from "../../middleware/auth.js";
import { fileValidation, HME, myMulter } from "../../services/multer.js";
import { endpoint } from "../indexEndpoint.js";

router.get("/profile", auth(endpoint.def), userController.getProfile);
router.patch(
  "/profilePic",
  auth(endpoint.def),
  myMulter(fileValidation.image).single("image"),
  HME,
  userController.profilePic
);
router.patch(
  "/coverPic",
  auth(endpoint.def),
  myMulter(fileValidation.image).array("image",5),
  HME,
  userController.coverPic
);
export default router;
