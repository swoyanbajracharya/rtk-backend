import { Router } from "express";
import {
  createUserController,
  deleteUserController,
  readAllUserController,
  readSpecificUserController,
  updateUserController,
} from "../controller/userController.js";

const userRoutes = Router();

userRoutes
  .route("/")

  .post(createUserController)

  .get(readAllUserController);

userRoutes
  .route("/:id")

  .get(readSpecificUserController)

  .patch(updateUserController)

  .delete(deleteUserController);

export default userRoutes;
