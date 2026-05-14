import { AnimatePresence, motion } from "framer-motion";
import { Bot, Check, Clipboard, ShieldAlert, Sparkles, TestTube2, Wand2 } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { useChatStore } from "../store/chatStore.js";
import MarkdownMessage from "./MarkdownMessage.jsx";
import PanelSkeleton from "./PanelSkeleton.jsx";

function AssistantPanel() {
  const { aiResult, demoMode, loading } = useChatStore();
  const [copied, setCopied] = useState(false);

  const copyFixedCode = async () => {
    if (!aiResult?.fixedCode) return;
    await navigator.clipboard.writeText(aiResult.fixedCode);
    setCopied(true);
    toast.success("Fixed code copied");
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <aside className="glass sticky top-3 flex min-h-[620px] flex-col overflow-hidden rounded-lg lg:min-h-0 lg:max-h-[calc(100vh-88px)]">
      <div className="flex items-center justify-between border-b border-white/10 p-3">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-cyan-300/15 text-cyan-200">
            <Bot size={17} />
          </span>
          <div>
            <h2 className="text-sm font-semibold">AI Assistant</h2>
            <p className="text-xs text-slate-400">Streaming-style repair report</p>
          </div>
        </div>
        <button className="icon-button h-9 w-9 disabled:opacity-40" disabled={!aiResult?.fixedCode} onClick={copyFixedCode} aria-label="Copy fixed code">
          {copied ? <Check size={17} /> : <Clipboard size={17} />}
        </button>
      </div>

      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4">
        {loading && <PanelSkeleton />}

        <AnimatePresence>
          {!loading && aiResult && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
              {demoMode && (
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/25 bg-amber-300/10 px-3 py-1 text-xs font-semibold text-amber-100">
                  <Sparkles size={14} /> Demo AI Response
                </div>
              )}
              <section className="rounded-md border border-cyan-300/30 bg-cyan-300/10 p-3 shadow-glow">
                <p className="text-xs font-semibold uppercase text-cyan-200">Summary</p>
                <p className="mt-2 text-sm">{aiResult.summary}</p>
              </section>

              <section>
                <p className="mb-2 text-xs font-semibold uppercase text-slate-400">Explanation</p>
                <MarkdownMessage content={aiResult.explanation} />
              </section>

              {aiResult.fixedCode && (
                <section>
                  <p className="mb-2 text-xs font-semibold uppercase text-slate-400">Fixed code</p>
                  <pre className="max-h-72 overflow-auto rounded-md border border-white/10 bg-black/40 p-3 text-xs text-slate-100">
                    <code>{aiResult.fixedCode}</code>
                  </pre>
                </section>
              )}

              <section className="grid gap-3">
                <div className="rounded-md border border-white/10 bg-white/[0.04] p-3">
                  <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase text-slate-400">
                    <ShieldAlert size={15} /> Security
                  </p>
                  {aiResult.vulnerabilities?.length ? (
                    <ul className="list-inside list-disc text-sm">
                      {aiResult.vulnerabilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-slate-400">No obvious vulnerabilities reported.</p>
                  )}
                </div>

                <div className="rounded-md border border-white/10 bg-white/[0.04] p-3">
                  <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase text-slate-400">
                    <TestTube2 size={15} /> Tests
                  </p>
                  <MarkdownMessage content={aiResult.tests || "No tests generated."} />
                </div>
                <div className="rounded-md border border-white/10 bg-white/[0.04] p-3">
                  <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase text-slate-400">
                    <Wand2 size={15} /> Optimization
                  </p>
                  {aiResult.optimizationNotes?.length ? (
                    <ul className="list-inside list-disc text-sm text-slate-300">
                      {aiResult.optimizationNotes.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-slate-400">No optimization notes reported.</p>
                  )}
                </div>
              </section>
            </motion.div>
          )}
        </AnimatePresence>

        {!loading && !aiResult && (
          <div className="flex h-full min-h-[360px] items-center justify-center text-center">
            <div className="max-w-xs">
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 2.4, repeat: Infinity }} className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-200 shadow-glow">
                <Bot size={25} />
              </motion.div>
              <p className="text-lg font-semibold">Ready when your bug is.</p>
              <p className="mt-2 text-sm text-slate-400">Run an analysis to get an explanation, patched code, security notes, and tests.</p>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}

export default AssistantPanel;
