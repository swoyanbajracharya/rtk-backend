//{name:"Laptop", price:100000, quantity:10, isDamage:false}

import { Schema } from "mongoose";

let reviewSchema = Schema(
  {
    product: {
      // type: String,
      type: Schema.ObjectId,
      ref: "Product",
      required: [true, "product is required"],
    },
    user: {
      // type: String,
      type: Schema.ObjectId,
      ref: "User",
      required: [true, "user is required"],
    },
    description: {
      type: String,
      required: [true, "description is required"],
    },
    isDamage: {
      type: Boolean,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (doc, ret) => {
        ret.id = ret._id;
        delete ret._id;
        delete ret.__v;
      },
    },
  },
);

export default reviewSchema;

/* 
String
Number
Boolean
Date
ObjectId
 */
