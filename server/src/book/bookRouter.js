import express from "express";
import { createBook, listBooks, getSingleBook } from "./bookController.js";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import authenticate from "../middlewares/authenticate.js";

const bookRouter = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadPath = path.resolve(__dirname, "../../public/data/uploads");
// Ensure directory exists
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}

//file store in local
const upload = multer({
  dest: uploadPath,
  limits: { fileSize: 10 * 1024 * 1024 },
});

bookRouter.post(
  "/",
  authenticate,
  upload.fields([
    { name: "coverImage", maxCount: 1 },
    { name: "file", maxCount: 1 },
  ]),
  createBook
);

bookRouter.get("/", listBooks);

bookRouter.get("/:bookId", getSingleBook);

export default bookRouter;
