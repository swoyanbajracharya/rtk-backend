//{name:"Laptop", price:100000, quantity:10, isDamage:false}

import { Schema } from "mongoose";

let productSchema = Schema(
  {
    name: {
      type: String,
      required: [true, "name is required"],
    },
    price: {
      type: Number,
      required: [true, "price is required"],
    },
    quantity: {
      type: Number,
      required: [true, "quantity is required"],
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

export default productSchema;

/* 
String
Number
Boolean
Date
ObjectId
 */
