import dotenv from "dotenv";

dotenv.config();

console.log("PORT:", process.env.PORT);
  console.log("MONGODB_URI exists:", !!process.env.MONGODB_URI);
  console.log("OPENAI exists:", !!process.env.OPENAI_API_KEY);
  console.log("JWT exists:", !!process.env.JWT_SECRET);

import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`API server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  });
  