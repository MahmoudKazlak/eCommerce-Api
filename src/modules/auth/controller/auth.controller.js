import bcrypt from "bcrypt";
import sendEmail from "../../../services/email.js";
import jwt from "jsonwebtoken";
import userModel from "../../../../DB/model/user.model.js";
import confirmEmailTemplate from "../../tamplates/signup.tamplate.js";

export const signup = async (req, res) => {
  const { userName, email, password } = req.body;
  const user = await userModel.findOne({ email }).select("email");
  if (user) {
    res.status(409).json({ message: "email exists" });
  } else {
    const hash = bcrypt.hashSync(password, parseInt(process.env.SALTROUND));
    const newUser = await userModel({
      userName,
      email,
      password: hash,
    });
    if (!newUser) {
      res.status(400).json({ message: "fail to register" });
    } else {
      const token = jwt.sign({ id: newUser._id }, process.env.EMAILTOKEN, {
        expiresIn: "1h",
      });
      let info;
      try {
        info = await sendEmail(
          email,
          "confirm email",
          confirmEmailTemplate(req, token)
        );
        console.log("Email sent:", info.accepted);
      } catch (emailError) {
        console.error("Failed to send email:", emailError.message);
        return res.status(500).json({
          message: "Email service error",
          error: emailError.message,
        });
      }

      if (info?.accepted?.length) {
        const savedUser = await newUser.save();
        return res.status(201).json({
          message: "success",
          savedUser: savedUser._id,
        });
      } else {
        return res.status(400).json({ message: "Email not accepted" });
      }
    }
  }
};

export const confirmEmail = async (req, res) => {
  const { token } = req.params;
  const decoded = jwt.verify(token, process.env.EMAILTOKEN);
  if (!decoded) {
    res.status(400).json({ message: "Invalid token" });
  } else {
    const user = await userModel.findOneAndUpdate(
      { _id: decoded.id, confirmEmail: false },
      { confirmEmail: true }
    );
    if (!user) {
      res.status(400).json({ message: "account already confirmed" });
    } else {
      res.status(200).json({ message: "Email confirmed plz login" });
    }
  }
};

export const signIn = async (req, res, next) => {
  const { email, password } = req.body;
  const user = await userModel.findOne({ email });
  if (!user) {
    return next(new Error("email not exist", { cause: 404 }));
  } else {
    if (!user.confirmEmail) {
      res.status(400).json({ message: "plz confrim ur email" });
    } else {
      if (user.blocked) {
        res.status(400).json({ message: "blocked account" });
      } else {
        const compare = await bcrypt.compare(password, user.password);
        if (!compare) {
          res.status(400).json({ message: "Invalid password" });
        } else {
          const token = jwt.sign({ id: user._id }, process.env.SIGNINTOKEN, {
            expiresIn: "2h",
          });
          res.status(201).json({ message: "success", token });
        }
      }
    }
  }
};
