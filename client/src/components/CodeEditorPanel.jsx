import Editor from "@monaco-editor/react";
import { Loader2, Play, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { getErrorMessage } from "../services/api.js";
import { useChatStore } from "../store/chatStore.js";
import { useThemeStore } from "../store/themeStore.js";
import { languages, monacoLanguage } from "../utils/languages.js";

function CodeEditorPanel() {
  const { language, sourceCode, runtimeError, question, loading, setField, analyze } = useChatStore();
  const theme = useThemeStore((state) => state.theme);

  const submit = async () => {
    try {
      await analyze();
      toast.success("Analysis complete");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <section className="glass flex min-h-[720px] flex-col overflow-hidden rounded-lg lg:min-h-0">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 p-3">
        <div className="flex items-center gap-2">
          <Sparkles className="text-cyan-300" size={18} />
          <div>
            <h2 className="text-sm font-semibold">Debug Workspace</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Monaco editor with AI repair context</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-cyan-300" value={language} onChange={(event) => setField("language", event.target.value)}>
            {languages.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="premium-button px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-60" disabled={loading} onClick={submit}>
            {loading ? <Loader2 className="animate-spin" size={16} /> : <Play size={16} />} {loading ? "Analyzing" : "Analyze"}
          </motion.button>
        </div>
      </div>

      <div className="min-h-[420px] flex-1 border-y border-white/5 bg-[#080b12]">
        <Editor
          height="100%"
          language={monacoLanguage(language)}
          theme={theme === "dark" ? "vs-dark" : "vs-dark"}
          value={sourceCode}
          onChange={(value) => setField("sourceCode", value || "")}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            wordWrap: "on",
            scrollBeyondLastLine: false,
            automaticLayout: true,
            padding: { top: 14 },
            tabSize: 2,
            fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace",
            lineHeight: 22,
            smoothScrolling: true,
            cursorSmoothCaretAnimation: "on",
            renderLineHighlight: "all"
          }}
        />
      </div>

      <div className="grid gap-3 border-t border-white/10 p-3 md:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-2 block font-medium text-slate-300">Runtime error</span>
          <textarea className="input-surface h-24" value={runtimeError} onChange={(event) => setField("runtimeError", event.target.value)} />
        </label>
        <label className="block text-sm">
          <span className="mb-2 block font-medium text-slate-300">AI instruction</span>
          <textarea className="input-surface h-24" value={question} onChange={(event) => setField("question", event.target.value)} />
        </label>
      </div>
    </section>
  );
}

export default CodeEditorPanel;
