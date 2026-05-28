import expressAsyncHandler from "express-async-handler";
import { User } from "../schema/model.js";
// import { User } from "../schema/model.js";
/* install npm i express-sync-handler */

export const createUserController = expressAsyncHandler(
  async (req, res, next) => {
    let result = await User.create(req.body);
    res.status(201).json({
      statement: true,
      message: "user created sucessfully",
      result: result,
    });
  },
);

export const readAllUserController = expressAsyncHandler(
  async (req, res, next) => {
    let result = await User.find({}).sort({ createdAt: -1 });
    res.status(200).json({
      sucess: true,
      message: "User read sucessfully",
      result: result,
    });
  },
);

export const readSpecificUserController = expressAsyncHandler(
  async (req, res, next) => {
    let result = await User.findById(req.params.id);
    res.status(200).json({
      sucess: true,
      message: "User read sucessfully",
      result: result,
    });
  },
);

export const updateUserController = expressAsyncHandler(
  async (req, res, next) => {
    let result = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.status(201).json({
      sucess: true,
      statement: "User updated sucessfully",
      result: result,
    });
  },
);

export const deleteUserController = expressAsyncHandler(
  async (req, res, next) => {
    let result = await User.findByIdAndDelete(req.params.id);
    res.status(200).json({
      sucess: true,
      message: "User deleted sucessfully",
      result: result,
    });
  },
);

/*
User.create
User.find
User.findById
User.findByIdAndUpdate
User.findByIdAndDelete

 */

/* 

status 
  sucess
    all other-> 200
    post, patch->201
  error
    400
    page not found-> 404
      */
