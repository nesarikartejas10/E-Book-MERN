import express from "express";
import cors from "cors";
import globalErrorHandler from "./middlewares/globalErrorHandler.js";
import userRouter from "./user/userRouter.js";
import bookRouter from "./book/bookRouter.js";
import { config } from "./config/config.js";

const app = express();
app.use(
  cors({
    origin: config.frontendURL,
    credentials: true,
  })
);
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "welcome to elib api's" });
});

app.use("/api/users", userRouter);
app.use("/api/books", bookRouter);

//Global Error Handleing
app.use(globalErrorHandler);

export default app;
