import { motion } from "framer-motion";
import { ArrowRight, Bot, Check, Code2, ShieldCheck, Sparkles, TerminalSquare, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  ["Explain bugs", "Readable root-cause analysis for runtime errors and logic failures.", Code2],
  ["Patch code", "Corrected code with pragmatic safeguards and cleaner control flow.", TerminalSquare],
  ["Ship safer", "Security notes, test ideas, and maintainability suggestions.", ShieldCheck]
];

function Landing() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#05070d] text-white">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_8%,rgba(34,211,238,.22),transparent_26%),radial-gradient(circle_at_76%_14%,rgba(168,85,247,.18),transparent_25%),linear-gradient(135deg,#05070d,#0b1020_52%,#070a12)]" />
      <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
        <Link to="/" className="flex items-center gap-3">
          <span className="brand-mark"><Bot size={20} /></span>
          <span className="text-sm font-semibold tracking-wide">PatchPilot</span>
        </Link>
        <div className="flex items-center gap-2">
          <Link className="hidden rounded-md px-4 py-2 text-sm text-slate-300 transition hover:text-white sm:block" to="/login">
            Sign in
          </Link>
          <Link className="premium-button px-4 py-2 text-sm" to="/register">
            Start free
          </Link>
        </div>
      </nav>

      <section className="relative z-10 mx-auto grid min-h-[calc(100vh-88px)] max-w-7xl items-center gap-10 px-5 pb-12 pt-8 lg:grid-cols-[1fr_0.92fr]">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-medium text-cyan-100 shadow-glow">
            <Sparkles size={14} /> AI debugging workspace for serious builders
          </div>
          <h1 className="text-balance text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Fix bugs with the calm precision of a senior engineer.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Paste failing code, runtime errors, and debugging questions. PatchPilot explains the issue, repairs the code, flags risks, and generates tests in a Cursor-inspired workspace.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="premium-button px-5 py-3" to="/register">
              Launch workspace <ArrowRight size={17} />
            </Link>
            <Link className="rounded-md border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-300/40 hover:bg-cyan-300/10" to="/login">
              View demo
            </Link>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 }} className="hero-console">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-400" />
              <span className="h-3 w-3 rounded-full bg-amber-300" />
              <span className="h-3 w-3 rounded-full bg-emerald-300" />
            </div>
            <span className="text-xs text-slate-400">AI analysis</span>
          </div>
          <div className="grid gap-4 p-4">
            <pre className="rounded-md border border-white/10 bg-black/30 p-4 text-sm text-slate-200"><code>{`function total(items) {
  return items.reduce((sum, item) => sum + item.price)
}`}</code></pre>
            <div className="rounded-md border border-cyan-300/20 bg-cyan-300/10 p-4">
              <p className="text-xs font-semibold uppercase text-cyan-200">Diagnosis</p>
              <p className="mt-2 text-sm text-slate-200">Reduce fails on empty arrays without an initial value. Add a default argument and safe accumulator.</p>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="relative z-10 mx-auto grid max-w-7xl gap-4 px-5 py-16 md:grid-cols-3">
        {features.map(([title, text, Icon]) => (
          <motion.div key={title} whileHover={{ y: -4 }} className="premium-card p-5">
            <Icon className="text-cyan-200" size={22} />
            <h2 className="mt-4 text-lg font-semibold">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
          </motion.div>
        ))}
      </section>

      <section className="relative z-10 mx-auto grid max-w-7xl gap-4 px-5 py-16 lg:grid-cols-3">
        {["Starter", "Pro", "Team"].map((plan, index) => (
          <div key={plan} className={`premium-card p-6 ${index === 1 ? "border-cyan-300/35 shadow-glow" : ""}`}>
            <p className="text-sm font-semibold text-cyan-100">{plan}</p>
            <p className="mt-4 text-3xl font-semibold">{index === 0 ? "$0" : index === 1 ? "$19" : "$49"}</p>
            <p className="mt-2 text-sm text-slate-400">Portfolio-ready AI debugging for modern development teams.</p>
            <div className="mt-5 space-y-3 text-sm text-slate-300">
              {["AI code repair", "Security notes", "Generated tests"].map((item) => (
                <p key={item} className="flex items-center gap-2"><Check size={16} className="text-emerald-300" /> {item}</p>
              ))}
            </div>
          </div>
        ))}
      </section>

      <footer className="relative z-10 border-t border-white/10 px-5 py-8 text-center text-sm text-slate-500">
        Built for bug hunts, interviews, and clean demos.
      </footer>
    </main>
  );
}

export default Landing;
