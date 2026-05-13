import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("monaco-editor")) return "monaco";
          if (id.includes("framer-motion")) return "motion";
          if (id.includes("react") || id.includes("zustand") || id.includes("axios")) return "vendor";
        }
      }
    }
  }
});
