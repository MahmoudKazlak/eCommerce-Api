import slugify from "slugify";
import { asyncHandler } from "../../../middleware/asyncHandler.js";
import cloudinary from "../../../services/cloudinary.js";
import { pagination } from "../../../services/pagination.js";
import subcategoryModel from "../../../../DB/model/subcategory.model.js";
import categoryModel from "../../../../DB/model/category.model.js";

export const createsubCategory = asyncHandler(async (req, res, next) => {
  if (!req.file) {
    next(new Error("image is required", { cause: 400 }));
  } else {
    const { categoryId } = req.params;
    const category = await categoryModel.findById( categoryId );
    if (!category) {
      next(new Error("id isnt found"), { cause: 404 });
    }
    const { name } = req.body;
    const slugname = slugify(name);

    const { secure_url, public_id } = await cloudinary.uploader.upload(
      req.file.path,
      {
        folder: "ecommerce/category/subcategory/",
      }
    );
    const subcategory = await subcategoryModel.create({
      image: secure_url,
      ImagePubId: public_id,
      createdBy: req.user._id,
      name,
      slug: slugname,
      categoryId,
    });
    if (!subcategory) {
      next(new Error("Fail to add category", { cause: 400 }));
    } else {
      res
        .status(200)
        .json({ message: "created category successfully", subcategory });
    }
  }
});

export const updatesubCategory = asyncHandler(async (req, res, next) => {
  const { id, categoryId } = req.params;
  if (req.file) {
    const { secure_url, public_id } = await cloudinary.uploader.upload(
      req.file.path,
      { folder: `ecommerce/category/subcategory` }
    );
    req.body.image = secure_url;
    req.body.ImagePubId = public_id;
  }
  if (req.body.name) {
    req.body.slug = slugify(req.body.name);
  }
  const subcategory = await subcategoryModel.findOneAndUpdate(
    { _id: id, categoryId: categoryId },
    req.body,
    {
      new: false,
    }
  );
  if (req.file) {
    await cloudinary.uploader.destroy(subcategory.ImagePubId);
  }
  if (!subcategory) {
    next(new Error("fail to update category", { cause: 400 }));
  } else {
    res.status(200).json({ message: "sucess" });
  }
});

export const getAllCats = asyncHandler(async (req, res, next) => {
  const { page } = req.queary;
  const { skip, limit } = pagination(page);
  const category = await categoryModel
    .find({})
    .limit(limit)
    .skip(skip)
    .populate({
      path: "createdBy",
      select: "userName",
    });
  if (!category) {
    next(new Error("Fail", { cause: 400 }));
  } else {
    res.status(200).json({ message: "success" });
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
