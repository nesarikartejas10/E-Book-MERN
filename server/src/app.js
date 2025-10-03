import express from "express";
import globalErrorHandler from "./middlewares/globalErrorHandler.js";
import userRouter from "./user/userRouter.js";

const app = express();

app.use(express.json());

app.get("/", (req, res, next) => {
  res.json({ message: "welcome to elib api's" });
});

app.use("/api/users", userRouter);

//Global Error Handleing
app.use(globalErrorHandler);

export default app;
