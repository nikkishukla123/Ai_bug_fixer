import { create } from "zustand";
import { api } from "../services/api.js";

const STORAGE_KEY = "ai-bug-assistant-auth";

export const useAuthStore = create((set, get) => ({
  user: null,
  token: null,
  loading: false,
  hydrate: () => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      set({ user: parsed.user, token: parsed.token });
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  },
  login: async (payload) => {
    set({ loading: true });
    try {
      const { data } = await api.post("/auth/login", payload);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      set({ user: data.user, token: data.token, loading: false });
      return data;
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },
  register: async (payload) => {
    set({ loading: true });
    try {
      const { data } = await api.post("/auth/register", payload);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      set({ user: data.user, token: data.token, loading: false });
      return data;
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },
  logout: () => {
    localStorage.removeItem(STORAGE_KEY);
    set({ user: null, token: null, loading: false });
  },
  isAuthenticated: () => Boolean(get().token)
}));
