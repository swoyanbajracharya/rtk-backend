import expressAsyncHandler from "express-async-handler";
import { WebUser } from "../schema/model.js";
import { sendEmail } from "../utils/sendEmail.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { secretKey } from "../config.js";

export const createWebUserController = expressAsyncHandler(
  async (req, res, next) => {
    let data = req.body;
    let hashPassword = await bcrypt.hash(data.password, 10);
    data = {
      ...data,
      isVerifiedEmail: false,
      password: hashPassword,
    };

    let result = await WebUser.create(data);

    let infoObj = {
      _id: result._id,
    };

    let expiryInfo = {
      expiresIn: "5d",
    };

    let token = await jwt.sign(infoObj, secretKey, expiryInfo);

    await sendEmail({
      to: data.email,
      subject: "Register",
      html: `<h1>you have sucessfully registered.</h1>
      <a href="http://localhost:3000/verify-email?token=${token}">http://localhost:3000/verify-email?token=${token}</a>`,
    });

    res.status(201).json({
      sucess: true,
      message: "webUser created sucessfully",
      data: result,
      token: token,
    });
  },
);

export const verifyEmailController = expressAsyncHandler(
  async (req, res, next) => {
    let tokenString = req.headers.authorization;
    let tokenArray = tokenString.split(" ");
    let token = tokenArray[1];
    let infoObj = await jwt.verify(token, secretKey);
    let userId = infoObj._id;
    let result = await WebUser.findByIdAndUpdate(
      userId,
      { isVerifiedEmail: true },
      { new: true },
    );
    console.log(result);
    res.status(201).json({
      sucess: true,
      message: "user verify sucessfully",
    });
  },
);

export const loginUserController = expressAsyncHandler(
  async (req, res, next) => {
    let email = req.body.email;
    let password = req.body.password;
    let user = await WebUser.findOne({ email: email });
    if (user) {
      if (user.isVerifiedEmail) {
        let isValidPassword = await bcrypt.compare(password, user.password);
        if (isValidPassword) {
          let infoObj = {
            _id: user._id,
          };
          let expiryInfo = { expiresIn: "365d" };
          let token = await jwt.sign(infoObj, secretKey, expiryInfo);
          res.status(200).json({
            sucess: true,
            message: "user login sucessfully",
            data: user,
            token: token,
          });
        } else {
          return res.status(401).json({
            success: false,
            message: "Credential does not match",
          });
        }
      } else {
        return res.status(403).json({
          success: false,
          message: "Email not verified",
        });
      }
    } else {
      return res.status(404).json({
        success: false,
        message: "Credential not found",
      });
    }
  },
);

export const myProfileController = expressAsyncHandler(
  async (req, res, next) => {
    let _id = req._id;
    let result = await WebUser.findById(_id);
    res.status(200).json({
      sucess: true,
      message: "profile read sucessfully",
      data: result,
    });
  },
);

export const updateProfileController = expressAsyncHandler(
  async (req, res, next) => {
    let _id = req._id;
    let data = req.body;
    delete data.email;
    delete data.password;
    let result = await WebUser.findByIdAndUpdate(_id, data, { new: true });
    res.status(201).json({
      sucess: true,
      message: "profile update sucessfully",
      data: result,
    });
  },
);

export const updatePasswordController = expressAsyncHandler(
  async (req, res, next) => {
    let _id = req._id;
    let oldPassword = req.body.oldPassword;
    let newPassword = req.body.newPassword;
    let data = await WebUser.findById(_id);
    let hashPassword = data.password;
    let isValidPassword = await bcrypt.compare(oldPassword, hashPassword);
    if (isValidPassword) {
      let newHashPassword = await bcrypt.hash(newPassword, 10);
      let result = await WebUser.findByIdAndUpdate(
        _id,
        { password: newHashPassword },
        { new: true },
      );
      res.status(201).json({
        sucess: true,
        message: "Password update sucessfully",
        data: result,
      });
    } else {
      return res.status(404).json({
        success: false,
        message: "Invalid crediential",
      });
    }
  },
);

export const readAllUserController = expressAsyncHandler(
  async (req, res, next) => {
    let result = await WebUser.find({});
    res.status(200).json({
      sucess: true,
      message: "All user read sucessfully",
      data: result,
    });
  },
);

export const readSpecificUserController = expressAsyncHandler(
  async (req, res, next) => {
    let result = await WebUser.findById(req.params.id);
    res.status(200).json({
      sucess: true,
      message: "All user read sucessfully",
      data: result,
    });
  },
);

export const updateUserController = expressAsyncHandler(
  async (req, res, next) => {
    let id = req.params.id;
    let data = req.body;
    delete data.email;
    delete data.password;
    let result = await WebUser.findByIdAndUpdate(id, data, { new: true });
    res.status(201).json({
      sucess: true,
      message: "User updated sucessfully",
      data: result,
    });
  },
);

export const deleteUserController = expressAsyncHandler(
  async (req, res, next) => {
    let result = await WebUser.findByIdAndDelete(req.params.id);
    res.status(200).json({
      success: true,
      message: "User deleted sucessfully",
      data: result,
    });
  },
);

export const forgetPasswordController = expressAsyncHandler(
  async (req, res, next) => {
    let email = req.body.email;
    let result = await WebUser.findOne({ email: email });
    if (result === null) {
      res.status(404).json({
        sucess: false,
        message: "email not found",
      });
    } else {
      let infoObj = {
        _id: result._id,
      };
      let expiryInfo = { expiresIn: "5d" };
      let token = await jwt.sign(infoObj, secretKey, expiryInfo);
      await sendEmail({
        to: email,
        subject: "Forget Password",
        html: `<h1>Please click given link to reset your password</h1>
      <a href="http://localhost:3000/reset-password?token=${token}">http://localhost:3000/reset-password?token=${token}/>`,
      });
    }
    res.status(200).json({
      sucess: true,
      message: "To reset password link has been send to the email",
    });
  },
);

export const resetPasswordController = expressAsyncHandler(
  async (req, res, next) => {
    let hashPassword = await bcrypt.hash(req.body.password, 10);
    let result = await WebUser.findByIdAndUpdate(
      req._id,
      { password: hashPassword },
      { new: true },
    );
    res.status(201).json({
      sucess: true,
      message: "Password reset sucessfully",
      data: result,
    });
  },
);
