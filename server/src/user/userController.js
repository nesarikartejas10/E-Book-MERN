import { createHttpError } from "http-errors";

const createUser = async (req, res, next) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return next(createHttpError(400, "All fields are required"));
  }
};

export { createUser };
