import { create } from "zustand";

const savedTheme = localStorage.getItem("ai-bug-assistant-theme") || "dark";

export const useThemeStore = create((set, get) => ({
  theme: savedTheme,
  toggleTheme: () => {
    const nextTheme = get().theme === "dark" ? "light" : "dark";
    localStorage.setItem("ai-bug-assistant-theme", nextTheme);
    set({ theme: nextTheme });
  }
}));
