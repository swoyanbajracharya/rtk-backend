import { Router } from "express";
import {
  createWebUserController,
  deleteUserController,
  forgetPasswordController,
  loginUserController,
  myProfileController,
  readAllUserController,
  readSpecificUserController,
  resetPasswordController,
  updatePasswordController,
  updateProfileController,
  updateUserController,
  verifyEmailController,
} from "../controller/webUserController.js";
import isAuthenticated from "../middleware/isAuthenticated.js";
import authorized from "../middleware/authorized.js";

const webUserRoutes = Router();

webUserRoutes
  .route("/")

  .post(createWebUserController)

  .get(
    isAuthenticated,
    authorized(["admin", "superadmin"]),
    readAllUserController,
  );

webUserRoutes
  .route("/verify-email")

  .patch(verifyEmailController);

webUserRoutes
  .route("/login")

  .post(loginUserController);

webUserRoutes
  .route("/my-profile")

  .get(isAuthenticated, myProfileController);

webUserRoutes
  .route("/update-profile")

  .patch(isAuthenticated, updateProfileController);

webUserRoutes
  .route("/update-password")

  .patch(isAuthenticated, updatePasswordController);

webUserRoutes
  .route("/forget-password")

  .post(forgetPasswordController);

webUserRoutes
  .route("/reset-password")

  .patch(isAuthenticated, resetPasswordController);

webUserRoutes
  .route("/:id")

  .get(
    isAuthenticated,
    authorized(["admin", "superadmin"]),
    readSpecificUserController,
  )

  .patch(
    isAuthenticated,
    authorized(["admin", "superadmin"]),
    updateUserController,
  )

  .delete(isAuthenticated, authorized(["superadmin"]), deleteUserController);

export default webUserRoutes;
