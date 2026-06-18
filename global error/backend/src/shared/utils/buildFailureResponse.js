import { StatusCodes } from "http-status-codes";

export const buildFailureResponse = (
  res,
  message = "Something went wrong",
  statusCode = StatusCodes.INTERNAL_SERVER_ERROR,
) => {
  return res.status(statusCode).json({
    success: false,
    message,
  });
};
