//{name:"Laptop", price:100000, quantity:10, isDamage:false}

import { Schema } from "mongoose";

let userSchema = Schema(
  {
    name: {
      type: String,
      required: [true, "name is required"],
    },
    address: {
      type: String,
      required: [true, "address is required."],
    },
    profileImage: {
      type: String,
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

export default userSchema;

/* 
String
Number
Boolean
Date
ObjectId
 */
