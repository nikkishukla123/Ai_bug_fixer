import { create } from "zustand";
import { api } from "../services/api.js";

const starterCode = `function total(items) {
  return items.reduce((sum, item) => sum + item.price)
}

console.log(total([{ price: 12 }, { price: 8 }]))`;

export const useChatStore = create((set, get) => ({
  sessions: [],
  activeSession: null,
  language: "javascript",
  sourceCode: starterCode,
  runtimeError: "TypeError: Reduce of empty array with no initial value",
  question: "Explain the bug, fix it, check security risks, and generate tests.",
  aiResult: null,
  demoMode: false,
  loading: false,
  setField: (field, value) => set({ [field]: value }),
  loadSessions: async () => {
    const { data } = await api.get("/chats");
    set({ sessions: data.sessions });
  },
  loadSession: async (id) => {
    const { data } = await api.get(`/chats/${id}`);
    const session = data.session;
    set({
      activeSession: session,
      language: session.language,
      sourceCode: session.sourceCode,
      runtimeError: session.runtimeError || "",
      aiResult: session.aiResult,
      demoMode: Boolean(session.demoMode)
    });
  },
  analyze: async () => {
    const { language, sourceCode, runtimeError, question, activeSession } = get();
    set({ loading: true });
    try {
      const { data } = await api.post("/chats/analyze", {
        language,
        sourceCode,
        runtimeError,
        question,
        sessionId: activeSession?._id
      });
      set({ aiResult: data.aiResult, demoMode: Boolean(data.demoMode), activeSession: data.session, loading: false });
      await get().loadSessions();
      return data.aiResult;
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },
  deleteSession: async (id) => {
    await api.delete(`/chats/${id}`);
    const sessions = get().sessions.filter((session) => session._id !== id);
    set({ sessions });
  },
  applyFile: (file) => {
    set({
      language: file.language,
      sourceCode: file.content,
      activeSession: null,
      aiResult: null,
      demoMode: false
    });
  },
  newSession: () => {
    set({
      activeSession: null,
      aiResult: null,
      demoMode: false,
      language: "javascript",
      sourceCode: starterCode,
      runtimeError: "",
      question: "Explain the bug, fix it, check security risks, and generate tests."
    });
  }
}));
