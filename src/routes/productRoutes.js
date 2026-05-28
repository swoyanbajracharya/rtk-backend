import { Router } from "express";
import {
  createProductController,
  deleteProductController,
  readAllProductController,
  readSpecificProductController,
  updateProductController,
} from "../controller/productController.js";
import { Product } from "../schema/model.js";

const productRoutes = Router();

productRoutes
  .route("/")

  .post(createProductController)

  .get(readAllProductController);

productRoutes
  .route("/:id")

  .get(readSpecificProductController)

  .patch(updateProductController)

  .delete(deleteProductController);

export default productRoutes;
