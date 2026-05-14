import { FileCode2, Plus, Trash2, Upload, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import toast from "react-hot-toast";
import { api, getErrorMessage } from "../services/api.js";
import { useChatStore } from "../store/chatStore.js";
import SkeletonList from "./SkeletonList.jsx";

function Sidebar() {
  const inputRef = useRef(null);
  const { sessions, activeSession, loadSessions, loadSession, deleteSession, newSession, applyFile } = useChatStore();

  useEffect(() => {
    loadSessions().catch(() => {});
  }, [loadSessions]);

  const onUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const { data } = await api.post("/files/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      applyFile(data.file);
      toast.success("File loaded");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      event.target.value = "";
    }
  };

  const remove = async (event, id) => {
    event.stopPropagation();
    try {
      await deleteSession(id);
      toast.success("Chat deleted");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <aside className="glass flex min-h-[260px] flex-col rounded-lg p-3 lg:min-h-0">
      <div className="mb-3 rounded-md border border-cyan-300/20 bg-cyan-300/10 p-3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase text-cyan-100">
          <Zap size={14} /> Workspace
        </div>
        <p className="mt-2 text-xs leading-5 text-slate-400">Upload a file or start a focused debugging thread.</p>
      </div>
      <div className="mb-3 grid grid-cols-2 gap-2">
        <button className="premium-button justify-center px-3 py-2 text-sm" onClick={newSession}>
          <Plus size={16} /> New
        </button>
        <button className="flex items-center justify-center gap-2 rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200 transition hover:border-cyan-300/40 hover:bg-cyan-300/10" onClick={() => inputRef.current?.click()}>
          <Upload size={16} /> Upload
        </button>
        <input ref={inputRef} className="hidden" type="file" accept=".js,.jsx,.py,.java,.cpp,.cc,.cxx,.hpp" onChange={onUpload} />
      </div>

      <div className="mb-2 flex items-center gap-2 px-1 text-xs font-semibold uppercase text-slate-400">
        <FileCode2 size={14} /> Chats
      </div>

      <div className="min-h-0 flex-1 space-y-2 overflow-y-auto pr-1">
        {!sessions && <SkeletonList />}
        {sessions.length === 0 && <p className="rounded-md border border-dashed border-white/10 p-3 text-sm text-slate-400">No saved chats yet.</p>}
        {sessions.map((session) => (
          <motion.button
            whileHover={{ x: 3 }}
            key={session._id}
            className={`group w-full rounded border p-3 text-left transition ${
              activeSession?._id === session._id
                ? "border-cyan-300/60 bg-cyan-300/15 shadow-glow"
                : "border-white/10 bg-white/[0.04] hover:border-cyan-300/45 hover:bg-white/[0.07]"
            }`}
            onClick={() => loadSession(session._id)}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{session.title}</p>
                <p className="mt-1 line-clamp-2 text-xs text-slate-400">{session.aiResult?.summary || session.language}</p>
              </div>
              <span className="rounded bg-white/10 px-2 py-1 text-[10px] uppercase text-slate-300">{session.language}</span>
            </div>
            <span className="mt-2 hidden items-center gap-1 text-xs text-rose-500 group-hover:flex" onClick={(event) => remove(event, session._id)}>
              <Trash2 size={13} /> Delete
            </span>
          </motion.button>
        ))}
      </div>
    </aside>
  );
}

export default Sidebar;
