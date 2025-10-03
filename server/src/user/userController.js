import createHttpError from "http-errors";
import userModel from "./userModel.js";

const createUser = async (req, res, next) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return next(createHttpError(400, "All fields are required"));
  }

  try {
    const user = await userModel.findOne({ email });
    if (user) {
      return next(createHttpError(400, "User already exist with this email."));
    }
  } catch (error) {}

  res.json({ message: "User created successfully" });
};

export { createUser };
