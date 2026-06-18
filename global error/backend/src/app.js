import express from "express";
import authRouter from "./module/auth.routes.js";
import googleOAuthMiddleware from "./middleware/googleOAuth.middleware.js";
import { ErrorMiddleware } from "./middleware/error.middleware.js";
import cookieParser from "cookie-parser";
import cors from "cors";
const app = express();
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(cookieParser());
googleOAuthMiddleware(app);
app.use("/api/auth", authRouter);

app.use(ErrorMiddleware);
export default app;
