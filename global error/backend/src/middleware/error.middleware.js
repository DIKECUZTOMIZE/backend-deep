import { StatusCodes } from "http-status-codes";
import { buildFailureResponse } from "../shared/utils/buildFailureResponse.js";

export const ErrorMiddleware = (err, req, res, next) => {
  const errName = err.name;
  const errMessage = err.message;
  const errStatus = err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR;
  const errSuccess = err.success;

  if (
    errName === "TokenExpiredError" ||
    errName === "JsonWebTokenError" ||
    errName === "NotBeforeError"
  ) {
    return buildFailureResponse(
      res,
      "refresh Token expired",
      StatusCodes.UNAUTHORIZED,
    );
  }

  return buildFailureResponse(res, errMessage, errStatus );
};
