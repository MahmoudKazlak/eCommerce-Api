import slugify from "slugify";
import { asyncHandler } from "../../../middleware/asyncHandler.js";
import cloudinary from "../../../services/cloudinary.js";
import { pagination } from "../../../services/pagination.js";
import brandModel from "../../../../DB/model/brand.model.js";
import subcategoryModel from "../../../../DB/model/subcategory.model.js";
import productModel from "../../../../DB/model/product.model.js";

export const addProduct = asyncHandler(async (req, res, next) => {
  if (!req.files) {
    next(new Error("image is required", { cause: 400 }));
  } else {
    const {
      name,
      amount,
      price,
      discount,
      categoryId,
      subcategoryId,
      brandId,
    } = req.body;
    req.body.slug = slugify(name);
    req.body.stock = amount;
    req.body.finalPrice = price - price * ((discount || 0) / 100);
    const category = await subcategoryModel.findOne({
      _id: subcategoryId,
      categoryId,
    });
    if (!category) {
      next(new Error("Invalid category id", { cuase: 404 }));
    }
    const images = [];
    const pubIds = [];

    // Don't upload images if a product with the same name/slug already exists
    const existingProduct = await productModel.findOne({
      $or: [{ name }, { slug: req.body.slug }],
    });
    if (existingProduct) {
      return next(new Error("Product already exists", { cause: 409 }));
    }

    req.body.createdBy = req.user._id;

    for (const file of req.files) {
      let { secure_url, public_id } = await cloudinary.uploader.upload(
        file.path,
        {
          folder: `ecommerce/product/${name}`,
        }
      );
      images.push(secure_url);
      pubIds.push(public_id);
      req.body.images = images;
      req.body.ImagePubIds = pubIds;
    }
    const product = await productModel.create(req.body);
    if (!product) {
      next(new Error("couldnt add product", { cause: 400 }));
    } else {
      res.json("sucess");
    }
  }
});

// export const updateBrand = asyncHandler(async (req, res, next) => {
//   const { id } = req.params;
//   const brand = brandModel.findById(id);
//   if (!brand) {
//     next(new Error("brand not found", { cause: 404 }));
//   } else {
//     if (req.file) {
//       const { secure_url, public_id } = await cloudinary.uploader.upload(
//         req.file.path,
//         {
//           folder: "ecommerce/brand//",
//         }
//       );
//       req.body.image = secure_url;
//       req.body.ImagePubId = public_id;
//     }
//     if (req.body.name) {
//       req.body.slug = slugify(req.body.name);
//     }
//     const brand = await brandModel.findByIdAndUpdate({ _id: id }, req.body, {
//       new: false,
//     });
//     if (req.file) {
//       await cloudinary.uploader.destroy(brand.ImagePubId);
//     }
//     if (!brand) {
//       next(new Error("Fail to edit brand", { cause: 400 }));
//     } else {
//       res.status(200).json({ message: "edited brand successfully", brand });
//     }
//   }
// });

// export const getAllBrands = asyncHandler(async (req, res, next) => {
//   const { page } = req.queary;
//   const { skip, limit } = pagination(page);
//   const brand = await brandModel.find({}).limit(limit).skip(skip).populate({
//     path: "createdBy",
//     select: "userName",
//   });
//   if (!brand) {
//     next(new Error("Fail", { cause: 400 }));
//   } else {
//     res.status(200).json({ message: "success" });
//   }
// });

// export const getBrand = asyncHandler(async (req, res, next) => {
//   const { id } = req.params;
//   const brand = await brandModel.findOne({ _id: id }).populate({
//     path: "createdBy",
//     select: "userName",
//   });
//   if (!brand) {
//     next(new Error("Fail", { cause: 400 }));
//   } else {
//     res.status(200).json({ message: "success" });
//   }
// });
