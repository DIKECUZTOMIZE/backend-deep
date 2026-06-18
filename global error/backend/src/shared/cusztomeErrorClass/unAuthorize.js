import { StatusCodes } from "http-status-codes";
import { ApiError } from "./apiError.js";

export class UnAuthorize extends ApiError {
  constructor(message, statusCode, details = "") {
 
    super(message, StatusCodes.UNAUTHORIZED, details);
 
  }
}
