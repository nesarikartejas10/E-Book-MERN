import cloudinary from "../config/cloudinary.js";
import path from "path";
import bookModel from "./bookModel.js";
import fs from "fs/promises";

import { fileURLToPath } from "url";
import createHttpError from "http-errors";

const createBook = async (req, res, next) => {
  const { title, genre } = req.body;
  console.log(req.files);

  const coverImageMimeType = req.files.coverImage[0].mimetype.split("/").at(-1);
  const fileName = req.files.coverImage[0].filename;
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const filePath = path.resolve(
    __dirname,
    "../../public/data/uploads",
    fileName
  );

  const bookFileName = req.files.file[0].filename;
  const bookFilePath = path.resolve(
    __dirname,
    "../../public/data/uploads",
    bookFileName
  );

  try {
    const uploadResult = await cloudinary.uploader.upload(filePath, {
      filename_override: fileName,
      folder: "book-covers",
      format: coverImageMimeType,
    });

    const bookFileUploadResult = await cloudinary.uploader.upload(
      bookFilePath,
      {
        resource_type: "raw",
        filename_override: bookFileName,
        folder: "book-pdfs",
        format: "pdf",
      }
    );

    console.log("uploadResult", uploadResult);
    console.log("bookFileUploadResult", bookFileUploadResult);

    const newBook = await bookModel.create({
      title,
      author: req.userId,
      coverImage: uploadResult.secure_url,
      file: bookFileUploadResult.secure_url,
      genre,
    });

    //delete temp image and pdf from public folder
    try {
      await fs.unlink(filePath);
      await fs.unlink(bookFilePath);
    } catch (error) {
      return next(createHttpError(500, "Error while deleting temp files"));
    }

    res
      .status(201)
      .json({ id: newBook._id, message: "Book created successfully" });
  } catch (error) {
    return next(createHttpError(500, "Error while uploading the files."));
  }
};

const listBooks = async (req, res, next) => {
  try {
    const books = await bookModel.find().populate("author", "name");
    res.json(books);
  } catch (error) {
    return next(createHttpError(500, "Error while getting books"));
  }
};

const getSingleBook = async (req, res, next) => {
  const bookId = req.params.bookId;
  try {
    const book = await bookModel.find({ _id: bookId });
    if (!book) {
      return next(createHttpError(404, "Book not found"));
    }
    return res.json(book);
  } catch (error) {
    return next(createHttpError(500, "Error while getting a book"));
  }
};

export { createBook, listBooks, getSingleBook };
