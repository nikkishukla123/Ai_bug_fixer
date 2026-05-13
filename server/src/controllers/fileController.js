import FileArtifact from "../models/FileArtifact.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const extensionToLanguage = {
  js: "javascript",
  jsx: "javascript",
  py: "python",
  java: "java",
  cpp: "cpp",
  cc: "cpp",
  cxx: "cpp",
  hpp: "cpp"
};

export const uploadFile = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error("No file uploaded");
  }

  const extension = req.file.originalname.split(".").pop()?.toLowerCase();
  const language = extensionToLanguage[extension];

  if (!language) {
    res.status(400);
    throw new Error("Unsupported file type");
  }

  const content = req.file.buffer.toString("utf8");
  const artifact = await FileArtifact.create({
    user: req.user._id,
    originalName: req.file.originalname,
    language,
    content,
    size: req.file.size
  });

  res.status(201).json({
    file: {
      id: artifact._id,
      name: artifact.originalName,
      language: artifact.language,
      content: artifact.content,
      size: artifact.size
    }
  });
});
