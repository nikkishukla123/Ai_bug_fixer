import { motion } from "framer-motion";
import { Bug, Loader2 } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { getErrorMessage } from "../services/api.js";
import { useAuthStore } from "../store/authStore.js";

function AuthForm({ mode }) {
  const isLogin = mode === "login";
  const navigate = useNavigate();
  const { login, register, loading } = useAuthStore();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    try {
      if (isLogin) {
        await login({ email: form.email, password: form.password });
      } else {
        await register(form);
      }
      toast.success(isLogin ? "Welcome back" : "Workspace created");
      navigate("/app");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#071014] px-4 py-10 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(32,211,238,.2),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(251,113,133,.16),transparent_24%),linear-gradient(135deg,#071014,#102029_45%,#0b1116)]" />
      <motion.form
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass relative w-full max-w-md rounded-lg p-8 shadow-glow"
        onSubmit={submit}
      >
        <div className="mb-8 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded bg-cyan-300 text-slate-950">
            <Bug size={22} />
          </span>
          <div>
            <h1 className="text-2xl font-semibold">AI Bug Fixing Assistant</h1>
            <p className="text-sm text-slate-300">{isLogin ? "Sign in to continue" : "Create your workspace"}</p>
          </div>
        </div>

        {!isLogin && (
          <label className="mb-4 block text-sm">
            <span className="mb-2 block text-slate-300">Name</span>
            <input className="w-full rounded border border-white/10 bg-white/10 px-3 py-3 outline-none focus:border-cyan-300" name="name" value={form.name} onChange={update} required />
          </label>
        )}

        <label className="mb-4 block text-sm">
          <span className="mb-2 block text-slate-300">Email</span>
          <input className="w-full rounded border border-white/10 bg-white/10 px-3 py-3 outline-none focus:border-cyan-300" type="email" name="email" value={form.email} onChange={update} required />
        </label>

        <label className="mb-6 block text-sm">
          <span className="mb-2 block text-slate-300">Password</span>
          <input className="w-full rounded border border-white/10 bg-white/10 px-3 py-3 outline-none focus:border-cyan-300" type="password" name="password" value={form.password} onChange={update} minLength={8} required />
        </label>

        <button className="flex w-full items-center justify-center gap-2 rounded bg-cyan-300 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-200" disabled={loading}>
          {loading && <Loader2 className="animate-spin" size={18} />}
          {isLogin ? "Sign in" : "Create account"}
        </button>

        <p className="mt-6 text-center text-sm text-slate-300">
          {isLogin ? "New here?" : "Already have an account?"}{" "}
          <Link className="font-medium text-cyan-200" to={isLogin ? "/register" : "/login"}>
            {isLogin ? "Create account" : "Sign in"}
          </Link>
        </p>
      </motion.form>
    </main>
  );
}

export default AuthForm;
