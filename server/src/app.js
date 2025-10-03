import express from "express";
import globalErrorHandler from "./middlewares/globalErrorHandler.js";

const app = express();

app.get("/", (req, res, next) => {
  res.json({ message: "welcome to elib api's" });
});

//Global Error Handleing
app.use(globalErrorHandler);

export default app;
