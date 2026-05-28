import expressAsyncHandler from "express-async-handler";
import { Review } from "../schema/model.js";
// import { Review } from "../schema/model.js";
// import { Review } from "../schema/model.js";
/* install npm i express-sync-handler */

export const createReviewController = expressAsyncHandler(
  async (req, res, next) => {
    let result = await Review.create(req.body);
    res.status(201).json({
      statement: true,
      message: "review created sucessfully",
      result: result,
    });
  },
);

export const readAllReviewController = expressAsyncHandler(
  async (req, res, next) => {
    let result = await Review.find({})
      .populate("product", "-createdAt -updatedAt") //-createdAt -updatedAt =>remove the field
      .populate("user", "name email password profileImage"); //name email password profileImage => include the field
    res.status(200).json({
      sucess: true,
      message: "Review read sucessfully",
      result: result,
    });
  },
);

export const readSpecificReviewController = expressAsyncHandler(
  async (req, res, next) => {
    let result = await Review.findById(req.params.id);
    res.status(200).json({
      sucess: true,
      message: "Review read sucessfully",
      result: result,
    });
  },
);

export const updateReviewController = expressAsyncHandler(
  async (req, res, next) => {
    let result = await Review.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.status(201).json({
      sucess: true,
      statement: "Review updated sucessfully",
      result: result,
    });
  },
);

export const deleteReviewController = expressAsyncHandler(
  async (req, res, next) => {
    let result = await Review.findByIdAndDelete(req.params.id);
    res.status(200).json({
      sucess: true,
      statement: "Review deleted sucessfully",
      result: result,
    });
  },
);

/*
Review.create
Review.find
Review.findById
Review.findByIdAndUpdate
Review.findByIdAndDelete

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
