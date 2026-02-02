import userModel from "../../../../DB/model/user.model.js";
import cloudinary from "../../../services/cloudinary.js";

export const getProfile = async (req, res) => {
  try {
    const user = await userModel.findById(req.user._id);
    res.status(200).json(user);
  } catch (error) {
    res.status(401).json({ message: "server error" });
  }
};

export const profilePic = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Please upload a file" });
    }

    const folderPath = `OnlineUpVote/user/${req.user.id}/profilePic`;

    // 🔹 1. Get all existing images in the user's profilePic folder
    const existingImages = await cloudinary.api.resources({
      type: "upload",
      prefix: folderPath,
      max_results: 100,
    });

    // 🔹 2. Delete them all (if any exist)
    if (existingImages.resources.length > 0) {
      const publicIds = existingImages.resources.map((img) => img.public_id);
      await cloudinary.api.delete_resources(publicIds);
    }

    // 🔹 3. Upload the new file
    const { secure_url } = await cloudinary.uploader.upload(req.file.path, {
      folder: folderPath,
    });

    // 🔹 4. Update user's profilePic field
    await userModel.findByIdAndUpdate(req.user._id, { profilePic: secure_url });

    res.status(200).json({ message: "Profile picture updated successfully" });
  } catch (error) {
    console.error("ProfilePic upload error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// export const profilePic = async (req, res) => {
//   try {
//     if (!req.file) {
//       res.status(400).json({ message: "upload file" });
//     } else {
//       const { secure_url } = await cloudinary.uploader.upload(req.file.path, {
//         folder: `OnlineUpVote/user/${req.user.id}/profilePic`,
//       });
//       const user = await userModel.findByIdAndUpdate(req.user._id, {
//         profilePic: secure_url,
//       });
//       res.status(200).json({ message: "Success" });
//     }
//   } catch (error) {
//     console.log(error);
//   }
// };

export const coverPic = async (req, res) => {
  try {
    if (!req.files) {
      res.status(400).json({ message: "upload cover pic" });
    } else {
      const coverArray = [];
      for (const file of req.files) {
        const { secure_url } = await cloudinary.uploader.upload(file.path, {
          folder: `OnlineUpVote/user/${req.user.id}/coverPic`,
        });
        coverArray.push(secure_url);
      }
      const user = await userModel.findByIdAndUpdate(req.user._id, {
        coverPic: coverArray,
      });
      res.status(200).json({ message: "Success" });
    }
  } catch (error) {
    console.log(error);
  }
};
