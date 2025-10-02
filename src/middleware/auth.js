import jwt from "jsonwebtoken";
import httpStatus from "http-status";

/**
 * Middleware to check if request has valid JWT token
 * Expecting Authorization header: "Bearer <token>"
 */
export function authorizeUser(req, res, next) {
  try {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7)
      : null;

    if (!token) {
      return res
        .status(httpStatus.UNAUTHORIZED)
        .json({ message: "No token provided" });
    }

    // Decode token
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user data to request
    req.user = {
      _id: payload.id || payload._id || payload.userId,
      role: payload.role || "regular",
    };

    if (!req.user._id) {
      return res
        .status(httpStatus.UNAUTHORIZED)
        .json({ message: "Invalid token payload" });
    }

    next();
  } catch (e) {
    return res
      .status(httpStatus.UNAUTHORIZED)
      .json({ message: "Invalid/expired token" });
  }
}

/**
 * Role-based access control
 * Usage: checkRole("admin"), checkRole("regular", "admin")
 */
export function checkRole(...allowedRoles) {
  return (req, res, next) => {
    let userRole = req.user.role;

    // Treat staff as admin if needed
    if (userRole === "staff") userRole = "admin";

    if (!allowedRoles.includes(userRole)) {
      return res
        .status(httpStatus.FORBIDDEN)
        .json({ message: "Access denied" });
    }

    next();
  };
}


