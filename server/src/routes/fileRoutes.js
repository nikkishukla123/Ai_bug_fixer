import express from "express";
import multer from "multer";
import { uploadFile } from "../controllers/fileController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
const maxFileSize = Number(process.env.MAX_FILE_SIZE_MB || 2) * 1024 * 1024;

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: maxFileSize },
  fileFilter(req, file, callback) {
    if (/\.(js|jsx|py|java|cpp|cc|cxx|hpp)$/i.test(file.originalname)) {
      return callback(null, true);
    }
    return callback(new Error("Only JavaScript, Python, Java, and C++ files are supported"));
  }
});

router.post("/upload", protect, upload.single("file"), uploadFile);

export default router;
