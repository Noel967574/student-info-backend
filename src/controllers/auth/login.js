import User from "../../models/users/user.js";
import { loginSchema } from "../../validators/authValidator.js";
import bcrypt from "bcrypt";
import httpStatus from "http-status";
import { jwtToken } from "../../utils/generateToken.js";

const login = async (req, res) => {
  try {
    // ✅ validate request body
    const { error } = loginSchema.validate(req.body);
    if (error) {
      return res.status(httpStatus.BAD_REQUEST).json({
        status: "Validation Error",
        message: error.details[0].message,
      });
    }

    const { email, password } = req.body;

    // ✅ check if user exists
    const userExist = await User.findOne({ email });
    if (!userExist) {
      return res.status(httpStatus.NOT_FOUND).json({
        status: "Login error",
        message: "No record found",
      });
    }

    // ✅ check password
    const isConfirmed = await bcrypt.compare(password, userExist.password);
    if (!isConfirmed) {
      return res.status(httpStatus.BAD_REQUEST).json({
        status: "Error",
        message: "Credentials not correct",
      });
    }

    // ✅ generate token with role included
    const token = jwtToken(userExist._id, userExist.email, userExist.role);

    return res.status(httpStatus.OK).json({
      status: "success",
      message: "Login successful",
      user: {
        id: userExist._id,
        name: userExist.name,
        email: userExist.email,
        role: userExist.role,
      },
      token,
    });
  } catch (error) {
    return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      status: "Error",
      message: error.message,
    });
  }
};

export { login };
