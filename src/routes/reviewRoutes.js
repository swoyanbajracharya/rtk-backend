import { Router } from "express";
import {
  createReviewController,
  deleteReviewController,
  readAllReviewController,
  readSpecificReviewController,
  updateReviewController,
} from "../controller/reviewController.js";
// import {
//   createReviewController,
//   deleteReviewController,
//   readAllReviewController,
//   readSpecificReviewController,
//   updateReviewController,
// } from "../controller/reviewController.js";

const reviewRoutes = Router();

reviewRoutes
  .route("/")

  .post(createReviewController)

  .get(readAllReviewController);

reviewRoutes
  .route("/:id")

  .get(readSpecificReviewController)

  .patch(updateReviewController)

  .delete(deleteReviewController);

export default reviewRoutes;
