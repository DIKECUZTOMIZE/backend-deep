import app from "./src/app.js";
import "dotenv/config";
import connectDB from "./src/config/db.js";
import logger from "./src/config/logger.js";

connectDB();
app.listen(3000, () => logger.info("server is running"));
