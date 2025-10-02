import User from "../../models/users/user.js";
import { registerSchema } from "../../validators/authValidator.js";
import bcrypt from "bcrypt";
import httpStatus from "http-status";

// Controller function to register users
const registerUser = async (req, res) => {
  try {
    // Validate the request body
    const { error } = registerSchema.validate(req.body);

    if (error) {
      return res.status(httpStatus.BAD_REQUEST).json({
        status: "Validation Error",
        message: error.details[0].message,
      });
    }

    const { name, username, password, email, role } = req.body;

    // Check if email already exists
    const emailExists = await User.findOne({ email });
    if (emailExists) {
      return res.status(httpStatus.BAD_REQUEST).json({
        status: "Error",
        message: "User with this email already exists",
      });
    }

    // Check if username already exists
    const userNameExists = await User.findOne({ username });
    if (userNameExists) {
      return res.status(httpStatus.BAD_REQUEST).json({
        status: "Error",
        message: "Username already exists",
      });
    }

    // Hash password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create and save user
    const createdUser = await User.create({
      name,
      username,
      email,
      password: hashedPassword,
      role,
    });

    // Send success response
    res.status(httpStatus.CREATED).json({
      status: "Success",
      message: "User registered successfully",
      userDetails: createdUser,
    });
  } catch (error) {
    console.error("Register User Error:", error);
    res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      status: "Error",
      message: "An error occurred while registering the user",
      error: error.message,
    });
  }
};

export { registerUser };
