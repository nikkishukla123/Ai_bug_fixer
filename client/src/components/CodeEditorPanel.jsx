import Editor from "@monaco-editor/react";
import { Play, Sparkles } from "lucide-react";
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
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-900/10 p-3 dark:border-white/10">
        <div className="flex items-center gap-2">
          <Sparkles className="text-cyan-400" size={18} />
          <h2 className="text-sm font-semibold">Debug Workspace</h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select className="rounded border border-slate-900/10 bg-white/70 px-3 py-2 text-sm outline-none dark:border-white/10 dark:bg-slate-950" value={language} onChange={(event) => setField("language", event.target.value)}>
            {languages.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
          <button className="flex items-center gap-2 rounded bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950 disabled:opacity-60" disabled={loading} onClick={submit}>
            <Play size={16} /> {loading ? "Analyzing" : "Analyze"}
          </button>
        </div>
      </div>

      <div className="min-h-[420px] flex-1">
        <Editor
          height="100%"
          language={monacoLanguage(language)}
          theme={theme === "dark" ? "vs-dark" : "light"}
          value={sourceCode}
          onChange={(value) => setField("sourceCode", value || "")}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            wordWrap: "on",
            scrollBeyondLastLine: false,
            automaticLayout: true,
            padding: { top: 14 },
            tabSize: 2
          }}
        />
      </div>

      <div className="grid gap-3 border-t border-slate-900/10 p-3 dark:border-white/10 md:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-2 block font-medium text-slate-600 dark:text-slate-300">Runtime error</span>
          <textarea className="h-24 w-full resize-none rounded border border-slate-900/10 bg-white/70 p-3 text-sm outline-none focus:border-cyan-300 dark:border-white/10 dark:bg-slate-950" value={runtimeError} onChange={(event) => setField("runtimeError", event.target.value)} />
        </label>
        <label className="block text-sm">
          <span className="mb-2 block font-medium text-slate-600 dark:text-slate-300">AI instruction</span>
          <textarea className="h-24 w-full resize-none rounded border border-slate-900/10 bg-white/70 p-3 text-sm outline-none focus:border-cyan-300 dark:border-white/10 dark:bg-slate-950" value={question} onChange={(event) => setField("question", event.target.value)} />
        </label>
      </div>
    </section>
  );
}

export default CodeEditorPanel;
