import jwt from "jsonwebtoken";
import logger from "../../config/logger.js";
export class TokenGenerate {
  accessTokenGenerate(payload) {
    return jwt.sign({ payload }, process.env.JWT_ACCESS_TOKEN_SECRET, {
      expiresIn: "5s",
    });
  }

  refReshTokenGenerate(payload) {
    return jwt.sign({ payload }, process.env.JWT_REFRESH_TOKEN_SECRET, {
      expiresIn: "7s",
    });
  }
}
