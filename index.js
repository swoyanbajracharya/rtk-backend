import express, { json } from "express";
import webUserRoutes from "./src/routes/webUserRoutes.js";
import connectToMongoDb from "./src/connectToDb/connectToMongoDb.js";
import { port } from "./src/config.js";
import pageNotFoundMiddleware from "./src/middleware/pageNotFoundMiddleware.js";
import cors from "cors";
import productRoutes from "./src/routes/productRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";
import reviewRoutes from "./src/routes/reviewRoutes.js";
import fileRoutes from "./src/routes/fileRoutes.js";

const app = express();

app.listen(port, () => {
  console.log(`application is listening at port ${port}`);
  connectToMongoDb();
});

app.use(express.static("public")); //to make public folder as static folder

app.use(cors());

app.use(json());

app.use("/web-users", webUserRoutes);
app.use("/product", productRoutes);
app.use("/user", userRoutes);
app.use("/review", reviewRoutes);
app.use("/file", fileRoutes);

app.use("", pageNotFoundMiddleware);
app.use((err, req, res, next) => {
  res.json({
    sucess: false,
    message: err.message,
  });
});
