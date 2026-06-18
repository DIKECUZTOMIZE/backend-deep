import express from "express";
import passport from "passport";
import { AuthController } from "./auth.controller.js";
import { asyncHandle } from "../shared/utils/asyncHandle.js";
import { authMiddleware } from "../middleware/auth.Middleware.js";

const router = express.Router();

const authController = new AuthController();

router.get(
  "/me",
  authMiddleware,
  asyncHandle(authController.getMeApi.bind(authController)),
);

router.get(
  "/refreshToken",
  asyncHandle(authController.generateRefreshAccess.bind(authController)),
);

router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] }),
);
router.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
    // failureRedirect: "/login",
  }),
  asyncHandle(authController.googleCallbackController.bind(authController)),
);

export default router;
