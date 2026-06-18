export class ApiError extends Error {
  constructor(message, statusCode, details) {
 
    super(message);

    this.success = false;
    this.message = message;
    this.statusCode = statusCode;
    this.details = details;
    this.name = "ApiError";
  }
}
