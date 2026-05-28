import expressAsyncHandler from "express-async-handler";
import { Product } from "../schema/model.js";
// import { Product } from "../schema/model.js";
/* install npm i express-sync-handler */

export const createProductController = expressAsyncHandler(
  async (req, res, next) => {
    let result = await Product.create(req.body);
    res.status(201).json({
      statement: true,
      message: "product created sucessfully",
      result: result,
    });
  },
);

export const readAllProductController = expressAsyncHandler(
  async (req, res, next) => {
    let result = await Product.find({}).sort({ createdAt: -1 });
    res.status(200).json({
      sucess: true,
      message: "Product read sucessfully",
      result: result,
    });
  },
);

export const readSpecificProductController = expressAsyncHandler(
  async (req, res, next) => {
    let result = await Product.findById(req.params.id);
    res.status(200).json({
      sucess: true,
      message: "Product read sucessfully",
      result: result,
    });
  },
);

export const updateProductController = expressAsyncHandler(
  async (req, res, next) => {
    let result = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.status(201).json({
      sucess: true,
      message: "Product updated sucessfully",
      result: result,
    });
  },
);

export const deleteProductController = expressAsyncHandler(
  async (req, res, next) => {
    let result = await Product.findByIdAndDelete(req.params.id);
    res.status(200).json({
      sucess: true,
      message: "Product deleted sucessfully",
      result: result,
    });
  },
);

/*
Product.create
Product.find
Product.findById
Product.findByIdAndUpdate
Product.findByIdAndDelete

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
