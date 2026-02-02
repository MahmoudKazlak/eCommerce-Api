import slugify from "slugify";
import categoryModel from "../../../../DB/model/category.model.js";
import { asyncHandler } from "../../../middleware/asyncHandler.js";
import cloudinary from "../../../services/cloudinary.js";
import { pagination } from "../../../services/pagination.js";

export const createCategory = asyncHandler(async (req, res, next) => {
  if (!req.file) {
    next(new Error("image is required", { cause: 400 }));
  } else {
    const { name } = req.body;
    const slugname = slugify(name);

    const { secure_url, public_id } = await cloudinary.uploader.upload(
      req.file.path,
      {
        folder: "ecommerce/category",
      }
    );
    const category = await categoryModel.create({
      image: secure_url,
      ImagePubId: public_id,
      createdBy: req.user._id,
      name,
      slug: slugname,
    });
    if (!category) {
      next(new Error("Fail to add category", { cause: 400 }));
    } else {
      res
        .status(200)
        .json({ message: "created category successfully", category });
    }
  }
});

export const updateCategory = asyncHandler(async (req, res, next) => {
  if (req.file) {
    const { secure_url, public_id } = await cloudinary.uploader.upload(
      req.file.path,
      { folder: "ecommerce/category" }
    );

    req.body.image = secure_url;
    req.body.ImagePubId = public_id;
  }
  const { id } = req.params;
  if (req.body.name) {
    req.body.slug = slugify(req.body.name);
  }
  const category = await categoryModel.findByIdAndUpdate(id, req.body, {
    new: false,
  });
  if (req.file) {
    await cloudinary.uploader.destroy(category.ImagePubId);
  }
  if (!category) {
    next(new Error("fail to update category", { cause: 400 }));
  } else {
    res.status(200).json({ message: "sucess" });
  }
});

export const getAllCats = asyncHandler(async (req, res, next) => {
  const { page } = req.query;
  const { skip, limit } = pagination(page);
  const category = await categoryModel
    .find({})
    .limit(limit)
    .skip(skip)
    .populate([
      {
        path: "createdBy",
        select: "userName image",
      },
      {
        path: "subCategory",
      },
    ]);
  if (!category) {
    next(new Error("Fail", { cause: 400 }));
  } else {
    res.status(200).json({ message: "success", category });
  }
});

export const getCat = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const category = await categoryModel.findOne({ _id: id }).populate({
    path: "createdBy",
    select: "userName",
  });
  if (!category) {
    next(new Error("Fail", { cause: 400 }));
  } else {
    res.status(200).json({ message: "success" });
  }
});
