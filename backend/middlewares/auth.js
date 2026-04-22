import jwt from "jsonwebtoken";
import ErrorHandler from "./error.js";

export const isAuthenticatedAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const tokenFromHeader =
    authHeader && authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : null;
  const token = tokenFromHeader || req.headers["x-auth-token"];

  if (!token) {
    return next(new ErrorHandler("Authentication token is missing.", 401));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "admin") {
      return next(new ErrorHandler("Access denied. Admins only.", 403));
    }

    req.admin = decoded;
    next();
  } catch (error) {
    return next(new ErrorHandler("Invalid or expired token.", 401));
  }
};
