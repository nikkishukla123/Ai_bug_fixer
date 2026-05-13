import { body, param } from "express-validator";

const languages = ["javascript", "python", "java", "cpp"];

export const analyzeValidator = [
  body("language").isIn(languages).withMessage("Unsupported language."),
  body("sourceCode").trim().isLength({ min: 1, max: 50000 }).withMessage("Source code is required."),
  body("runtimeError").optional().isLength({ max: 12000 }).withMessage("Runtime error is too long."),
  body("question").optional().isLength({ max: 2000 }).withMessage("Question is too long."),
  body("sessionId").optional().isMongoId().withMessage("Invalid session id.")
];

export const mongoIdParamValidator = [
  param("id").isMongoId().withMessage("Invalid id.")
];
