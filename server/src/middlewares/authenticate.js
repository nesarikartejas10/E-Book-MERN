import createHttpError from "http-errors";
import jwt from "jsonwebtoken";
import { config } from "../config/config.js";

const authenticate = (req, res, next) => {
  const token = req.header("Authorization");

  if (!token) {
    return next(createHttpError(401, "Authorization token is required."));
  }

  try {
    const parsedToken = token.split(" ")[1];

    //verify token
    const decoded = jwt.verify(parsedToken, config.jwtSecret);

    //attach decoded token to the request
    req.userId = decoded.sub;

    next();
  } catch (error) {
    return next(createHttpError(401, "Token expired."));
  }
};

export default authenticate;
