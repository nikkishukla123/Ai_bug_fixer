import express from "express";
import { analyze, deleteSession, getSession, listSessions } from "../controllers/chatController.js";
import { protect } from "../middleware/authMiddleware.js";
import { aiLimiter } from "../middleware/rateLimiter.js";
import { validate } from "../middleware/validate.js";
import { analyzeValidator, mongoIdParamValidator } from "../validators/chatValidators.js";

const router = express.Router();

router.use(protect);
router.get("/", listSessions);
router.post("/analyze", aiLimiter, analyzeValidator, validate, analyze);
router.get("/:id", mongoIdParamValidator, validate, getSession);
router.delete("/:id", mongoIdParamValidator, validate, deleteSession);

export default router;
