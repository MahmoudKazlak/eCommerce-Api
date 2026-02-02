import slugify from "slugify";
import { asyncHandler } from "../../../middleware/asyncHandler.js";
import cloudinary from "../../../services/cloudinary.js";
import { pagination } from "../../../services/pagination.js";
import brandModel from "../../../../DB/model/brand.model.js";

export const createBrand = asyncHandler(async (req, res, next) => {
  if (!req.file) {
    next(new Error("image is required", { cause: 400 }));
  } else {
    const { name } = req.body;
    const slugname = slugify(name);
    const { secure_url, public_id } = await cloudinary.uploader.upload(
      req.file.path,
      {
        folder: "ecommerce/brand//",
      }
    );
    const brand = await brandModel.create({
      image: secure_url,
      ImagePubId: public_id,
      createdBy: req.user._id,
      name,
      slug: slugname,
    });
    if (!brand) {
      next(new Error("Fail to add category", { cause: 400 }));
    } else {
      res.status(200).json({ message: "created brand successfully", brand });
    }
  }
});

export const updateBrand = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const brand = brandModel.findById(id);
  if (!brand) {
    next(new Error("brand not found", { cause: 404 }));
  } else {
    if (req.file) {
      const { secure_url, public_id } = await cloudinary.uploader.upload(
        req.file.path,
        {
          folder: "ecommerce/brand//",
        }
      );
      req.body.image = secure_url;
      req.body.ImagePubId = public_id;
    }
    if (req.body.name) {
      req.body.slug = slugify(req.body.name);
    }
    const brand = await brandModel.findByIdAndUpdate({ _id: id }, req.body, {
      new: false,
    });
    if (req.file) {
      await cloudinary.uploader.destroy(brand.ImagePubId);
    }
    if (!brand) {
      next(new Error("Fail to edit brand", { cause: 400 }));
    } else {
      res.status(200).json({ message: "edited brand successfully", brand });
    }
  }
});

export const getAllBrands = asyncHandler(async (req, res, next) => {
  const { page } = req.queary;
  const { skip, limit } = pagination(page);
  const brand = await brandModel.find({}).limit(limit).skip(skip).populate({
    path: "createdBy",
    select: "userName",
  });
  if (!brand) {
    next(new Error("Fail", { cause: 400 }));
  } else {
    res.status(200).json({ message: "success" });
  }
});

export const getBrand = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const brand = await brandModel.findOne({ _id: id }).populate({
    path: "createdBy",
    select: "userName",
  });
  if (!brand) {
    next(new Error("Fail", { cause: 400 }));
  } else {
    res.status(200).json({ message: "success" });
  }
});
