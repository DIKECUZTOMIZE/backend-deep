import { StatusCodes } from "http-status-codes";
import logger from "../config/logger.js";
import { builderResponse } from "../shared/utils/builderResponse.js";
import { AuthService } from "./auth.service.js";

export class AuthController {
  constructor() {
    this.authService = new AuthService();
  }

  async googleCallbackController(req, res) {
    const { accessToken, refreshToken } = await this.authService.createUser(
      req.user,
    );

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 5 * 1000,
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 1000,
    });

    return res.redirect("http://localhost:5173/admin");
  }

  async getMeApi(req, res) {
    const data = req.user;
    return builderResponse(res, "user verify", StatusCodes.OK, data);
  }

  async generateRefreshAccess(req, res) {
    let { accessToken } = await this.authService.createAccessToke(
      req.cookies.refreshToken,
    );

    res.cookie("accessToken", accessToken);
    return builderResponse(res);
  }
}


