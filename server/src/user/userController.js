import createHttpError from "http-errors";
import userModel from "./userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { config } from "../config/config.js";

const registerUser = async (req, res, next) => {
  const { name, email, password } = req.body;

  // Validate request body
  if (!name || !email || !password) {
    return next(createHttpError(400, "All fields are required"));
  }

  try {
    // Check if user already exists
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return next(createHttpError(400, "User already exists with this email."));
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = await userModel.create({
      name,
      email,
      password: hashedPassword,
    });

    // Generate JWT token
    const token = jwt.sign({ sub: newUser._id }, config.jwtSecret, {
      expiresIn: "7d",
      algorithm: "HS256",
    });

    res
      .status(201)
      .json({ message: "User registered successfully", accessToken: token });
  } catch (error) {
    return next(
      createHttpError(500, error.message || "Error while registering user.")
    );
  }
};

const loginUser = async (req, res, next) => {
  const { email, password } = req.body;

  // Validate input
  if (!email || !password) {
    return next(createHttpError(400, "All fields are required."));
  }

  let user;
  try {
    // Check if user exists
    user = await userModel.findOne({ email });
    if (!user) {
      return next(createHttpError(404, "User not found."));
    }
  } catch (error) {
    return next(createHttpError(500, "Error while logging in."));
  }

  // Compare password
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return next(createHttpError(400, "Username or password incorrect."));
  }

  try {
    // Generate JWT
    const token = jwt.sign({ sub: user._id }, config.jwtSecret, {
      expiresIn: "7d",
      algorithm: "HS256",
    });

    res
      .status(200)
      .json({ message: "User logged in successfully", accessToken: token });
  } catch (error) {
    return next(createHttpError(500, "Error while signing JWT token."));
  }
};

export { registerUser, loginUser };
