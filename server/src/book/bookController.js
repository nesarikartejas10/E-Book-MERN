import cloudinary from "../config/cloudinary.js";
import path from "path";

import { fileURLToPath } from "url";

const createBook = async (req, res, next) => {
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

    res.json({});
  } catch (error) {
    return next(createHttpError(500, "Error while uploading the files."));
  }
};

export { createBook };
