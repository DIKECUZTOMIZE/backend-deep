import { ApiError } from "./apiError.js";
import { StatusCodes } from "http-status-codes";

export class NotFoundError extends ApiError {
  constructor(message, statusCode, details = "") {
    super(message, StatusCodes.NOT_FOUND, details);
  }
}
