import { LogOut, Moon, Sun } from "lucide-react";
import { useAuthStore } from "../store/authStore.js";
import { useThemeStore } from "../store/themeStore.js";

function Topbar() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  return (
    <header className="relative z-10 flex h-16 items-center justify-between border-b border-slate-900/10 px-4 dark:border-white/10">
      <div>
        <h1 className="text-base font-semibold sm:text-lg">AI Bug Fixing Assistant</h1>
        <p className="hidden text-xs text-slate-500 dark:text-slate-400 sm:block">Codex-style debugging workspace</p>
      </div>
      <div className="flex items-center gap-2">
        <button className="grid h-10 w-10 place-items-center rounded border border-slate-900/10 bg-white/60 dark:border-white/10 dark:bg-white/5" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <div className="hidden rounded border border-slate-900/10 bg-white/60 px-3 py-2 text-sm dark:border-white/10 dark:bg-white/5 sm:block">
          {user?.name}
        </div>
        <button className="grid h-10 w-10 place-items-center rounded border border-slate-900/10 bg-white/60 dark:border-white/10 dark:bg-white/5" onClick={logout} aria-label="Log out">
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
}

export default Topbar;
