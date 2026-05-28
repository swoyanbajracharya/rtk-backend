import expressAsyncHandler from "express-async-handler";
import { url } from "../config.js";

// import { serverUrl } from "../config.js";

export const handleSingleFileController = expressAsyncHandler(
  (req, res, next) => {
    let link = `${url}/${req.file.filename}`;
    res.json({
      sucess: true,
      message: "file uploaded sucessfully",
      result: link,
    });
  },
);
