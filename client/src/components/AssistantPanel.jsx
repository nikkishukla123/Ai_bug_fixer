import { AnimatePresence, motion } from "framer-motion";
import { Check, Clipboard, ShieldAlert, TestTube2 } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { useChatStore } from "../store/chatStore.js";
import MarkdownMessage from "./MarkdownMessage.jsx";
import PanelSkeleton from "./PanelSkeleton.jsx";

function AssistantPanel() {
  const { aiResult, loading } = useChatStore();
  const [copied, setCopied] = useState(false);

  const copyFixedCode = async () => {
    if (!aiResult?.fixedCode) return;
    await navigator.clipboard.writeText(aiResult.fixedCode);
    setCopied(true);
    toast.success("Fixed code copied");
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <aside className="glass flex min-h-[620px] flex-col overflow-hidden rounded-lg lg:min-h-0">
      <div className="flex items-center justify-between border-b border-slate-900/10 p-3 dark:border-white/10">
        <h2 className="text-sm font-semibold">AI Assistant</h2>
        <button className="grid h-9 w-9 place-items-center rounded border border-slate-900/10 bg-white/60 disabled:opacity-40 dark:border-white/10 dark:bg-white/5" disabled={!aiResult?.fixedCode} onClick={copyFixedCode} aria-label="Copy fixed code">
          {copied ? <Check size={17} /> : <Clipboard size={17} />}
        </button>
      </div>

      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4">
        {loading && <PanelSkeleton />}

        <AnimatePresence>
          {!loading && aiResult && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
              <section className="rounded border border-cyan-300/30 bg-cyan-300/10 p-3">
                <p className="text-xs font-semibold uppercase text-cyan-500 dark:text-cyan-200">Summary</p>
                <p className="mt-2 text-sm">{aiResult.summary}</p>
              </section>

              <section>
                <p className="mb-2 text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Explanation</p>
                <MarkdownMessage content={aiResult.explanation} />
              </section>

              {aiResult.fixedCode && (
                <section>
                  <p className="mb-2 text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Fixed code</p>
                  <pre className="max-h-72 overflow-auto rounded bg-slate-950 p-3 text-xs text-slate-100">
                    <code>{aiResult.fixedCode}</code>
                  </pre>
                </section>
              )}

              <section className="grid gap-3">
                <div className="rounded border border-slate-900/10 bg-white/50 p-3 dark:border-white/10 dark:bg-white/5">
                  <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
                    <ShieldAlert size={15} /> Security
                  </p>
                  {aiResult.vulnerabilities?.length ? (
                    <ul className="list-inside list-disc text-sm">
                      {aiResult.vulnerabilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-slate-500 dark:text-slate-400">No obvious vulnerabilities reported.</p>
                  )}
                </div>

                <div className="rounded border border-slate-900/10 bg-white/50 p-3 dark:border-white/10 dark:bg-white/5">
                  <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
                    <TestTube2 size={15} /> Tests
                  </p>
                  <MarkdownMessage content={aiResult.tests || "No tests generated."} />
                </div>
              </section>
            </motion.div>
          )}
        </AnimatePresence>

        {!loading && !aiResult && (
          <div className="flex h-full min-h-[360px] items-center justify-center text-center">
            <div>
              <p className="text-lg font-semibold">Ready when your bug is.</p>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Run an analysis to get an explanation, patched code, security notes, and tests.</p>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}

export default AssistantPanel;
