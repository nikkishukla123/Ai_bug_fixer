import { Bot, LogOut, Moon, Sun } from "lucide-react";
import { useAuthStore } from "../store/authStore.js";
import { useThemeStore } from "../store/themeStore.js";

function Topbar() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  return (
    <header className="relative z-10 flex h-16 items-center justify-between border-b border-white/10 bg-[#05070d]/72 px-4 backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <span className="brand-mark h-10 w-10"><Bot size={19} /></span>
        <div>
          <h1 className="text-base font-semibold tracking-tight sm:text-lg">PatchPilot</h1>
          <p className="hidden text-xs text-slate-400 sm:block">Codex-style AI debugging workspace</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button className="icon-button" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <div className="hidden rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200 sm:block">
          {user?.name}
        </div>
        <button className="icon-button" onClick={logout} aria-label="Log out">
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
}

export default Topbar;
