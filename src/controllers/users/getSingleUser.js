import User from "../../models/users/user.js";
import httpStatus from "http-status";

export const getSingleUser = async (req, res) => {
  try {
    //destructure the id from the request parameter
    const { id } = req.params;
    //check if the id is passed as a parameter in the endpoint
    if (!id) {
      return res.status(httpStatus.NOT_FOUND).json({
        status: "NOT FOUND",
        message: "Please provide a valid id",
      });
    }

    let user;
    user = await User.findById(id);
    if (!user) {
      return res.status(httpStatus.NOT_FOUND).json({
        status: "NOT FOUND",
        message: "User not found!",
      });
    } else {
      return res.status(httpStatus.OK).json({
        status: "Success",
        message: "User details retrieved successfully!",
        userDetails: user,
      });
    }
  } catch (e) {
    return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      status: "Error",
      message: e.message,
    });
  }
};
