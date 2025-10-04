import createHttpError from "http-errors";
import userModel from "./userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { config } from "../config/config.js";

const registerUser = async (req, res, next) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return next(createHttpError(400, "All fields are required"));
  }

  //check user already exist or not
  try {
    const user = await userModel.findOne({ email });
    if (user) {
      return next(createHttpError(400, "User already exist with this email."));
    }
  } catch (error) {
    return next(createHttpError(500, "Error while getting user."));
  }

  let newUser;

  try {
    //password hash
    const hashedPassword = await bcrypt.hash(password, 10);

    //create new user in database
    newUser = await userModel.create({
      name,
      email,
      password: hashedPassword,
    });
  } catch (error) {
    return next(createHttpError(500, "Error while creating user."));
  }

  //jwt token generation
  try {
    const token = jwt.sign({ sub: newUser._id }, config.jwtSecret, {
      expiresIn: "7d",
      algorithm: "HS256",
    });
    res
      .status(201)
      .json({ message: "User register successfully", accessToken: token });
  } catch (error) {
    return next(createHttpError(500, "Error while signing jwt token."));
  }
};

const loginUser = async (req, res, next) => {
  res.json("ok");
};

export { registerUser, loginUser };
