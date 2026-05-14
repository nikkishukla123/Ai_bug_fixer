import mongoose from "mongoose";

const chatMessageSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      enum: ["user", "assistant"],
      required: true
    },
    content: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

const chatSessionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    language: {
      type: String,
      enum: ["javascript", "python", "java", "cpp"],
      required: true
    },
    sourceCode: {
      type: String,
      required: true
    },
    runtimeError: {
      type: String,
      default: ""
    },
    demoMode: {
      type: Boolean,
      default: false
    },
    messages: [chatMessageSchema],
    aiResult: {
      summary: String,
      explanation: String,
      fixedCode: String,
      vulnerabilities: [String],
      tests: String,
      optimizationNotes: [String]
    }
  },
  { timestamps: true }
);

chatSessionSchema.index({ user: 1, updatedAt: -1 });

const ChatSession = mongoose.model("ChatSession", chatSessionSchema);

export default ChatSession;
