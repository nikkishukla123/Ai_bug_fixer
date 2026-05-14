import ChatSession from "../models/ChatSession.js";
import { analyzeBug } from "../services/aiService.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const makeTitle = (language, sourceCode) => {
  const firstLine = sourceCode.split("\n").find((line) => line.trim()) || "Untitled debug session";
  return `${language.toUpperCase()} · ${firstLine.trim().slice(0, 54)}`;
};

export const analyze = asyncHandler(async (req, res) => {
  const { language, sourceCode, runtimeError = "", question = "", sessionId } = req.body;
  const { aiResult, demoMode = false } = await analyzeBug({ language, sourceCode, runtimeError, question });

  const userMessage = [
    question || "Analyze this bug.",
    runtimeError ? `Runtime error:\n${runtimeError}` : "",
    `Code:\n${sourceCode}`
  ]
    .filter(Boolean)
    .join("\n\n");

  const assistantMessage = `${aiResult.summary}\n\n${aiResult.explanation}`;

  let session;
  if (sessionId) {
    session = await ChatSession.findOne({ _id: sessionId, user: req.user._id });
    if (!session) {
      res.status(404);
      throw new Error("Chat session not found");
    }

    session.language = language;
    session.sourceCode = sourceCode;
    session.runtimeError = runtimeError;
    session.aiResult = aiResult;
    session.demoMode = demoMode;
    session.messages.push({ role: "user", content: userMessage }, { role: "assistant", content: assistantMessage });
    await session.save();
  } else {
    session = await ChatSession.create({
      user: req.user._id,
      title: makeTitle(language, sourceCode),
      language,
      sourceCode,
      runtimeError,
      demoMode,
      aiResult,
      messages: [
        { role: "user", content: userMessage },
        { role: "assistant", content: assistantMessage }
      ]
    });
  }

  res.json({ session, aiResult, demoMode });
});

export const listSessions = asyncHandler(async (req, res) => {
  const sessions = await ChatSession.find({ user: req.user._id })
    .select("title language aiResult.summary demoMode updatedAt createdAt")
    .sort({ updatedAt: -1 })
    .limit(50);

  res.json({ sessions });
});

export const getSession = asyncHandler(async (req, res) => {
  const session = await ChatSession.findOne({ _id: req.params.id, user: req.user._id });
  if (!session) {
    res.status(404);
    throw new Error("Chat session not found");
  }
  res.json({ session });
});

export const deleteSession = asyncHandler(async (req, res) => {
  const session = await ChatSession.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!session) {
    res.status(404);
    throw new Error("Chat session not found");
  }
  res.json({ message: "Chat session deleted" });
});
