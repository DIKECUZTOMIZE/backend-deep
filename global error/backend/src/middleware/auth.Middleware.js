import logger from "../config/logger.js";
import jwt from "jsonwebtoken";
import { UnAuthorize } from "../shared/cusztomeErrorClass/unAuthorize.js";

export const authMiddleware = async (req, res, next) => {
  try {
    let token = req.cookies.accessToken;
    const payload = jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET);

    req.user = payload;
    next();
  } catch (error) {
    throw new UnAuthorize("Access token expired");
  }
};
