import { model } from "mongoose";
import webUserSchema from "./webUserSchema.js";
import productSchema from "./productSchema.js";
import reviewSchema from "./reviewSchems.js";
import userSchema from "./userSchema.js";

export let WebUser = model("WebUser", webUserSchema);
export const Product = model("Product", productSchema);
export const User = model("User", userSchema);
export const Review = model("Review", reviewSchema);
