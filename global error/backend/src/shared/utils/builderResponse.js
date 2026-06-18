import { StatusCodes } from "http-status-codes";

export const builderResponse = (
  res,
  message = "Success",
  statusCode = StatusCodes.OK,
  data = null,
) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};
