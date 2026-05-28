import { Router } from "express";
import { handleSingleFileController } from "../controller/fileController.js";
import upload from "../middleware/upload.js";

const fileRoutes = Router();

fileRoutes

  .route("/single")

  .post(upload.single("docs"), handleSingleFileController);

export default fileRoutes;
