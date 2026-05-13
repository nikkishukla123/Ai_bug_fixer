import { FileCode2, Plus, Trash2, Upload } from "lucide-react";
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
      <div className="mb-3 grid grid-cols-2 gap-2">
        <button className="flex items-center justify-center gap-2 rounded bg-slate-950 px-3 py-2 text-sm font-medium text-white dark:bg-cyan-300 dark:text-slate-950" onClick={newSession}>
          <Plus size={16} /> New
        </button>
        <button className="flex items-center justify-center gap-2 rounded border border-slate-900/10 bg-white/60 px-3 py-2 text-sm dark:border-white/10 dark:bg-white/5" onClick={() => inputRef.current?.click()}>
          <Upload size={16} /> Upload
        </button>
        <input ref={inputRef} className="hidden" type="file" accept=".js,.jsx,.py,.java,.cpp,.cc,.cxx,.hpp" onChange={onUpload} />
      </div>

      <div className="mb-2 flex items-center gap-2 px-1 text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
        <FileCode2 size={14} /> Chats
      </div>

      <div className="min-h-0 flex-1 space-y-2 overflow-y-auto pr-1">
        {!sessions && <SkeletonList />}
        {sessions.length === 0 && <p className="rounded border border-dashed border-slate-900/10 p-3 text-sm text-slate-500 dark:border-white/10 dark:text-slate-400">No saved chats yet.</p>}
        {sessions.map((session) => (
          <button
            key={session._id}
            className={`group w-full rounded border p-3 text-left transition ${
              activeSession?._id === session._id
                ? "border-cyan-300 bg-cyan-300/16"
                : "border-slate-900/10 bg-white/50 hover:border-cyan-300/70 dark:border-white/10 dark:bg-white/5"
            }`}
            onClick={() => loadSession(session._id)}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{session.title}</p>
                <p className="mt-1 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">{session.aiResult?.summary || session.language}</p>
              </div>
              <span className="rounded bg-slate-900/5 px-2 py-1 text-[10px] uppercase dark:bg-white/10">{session.language}</span>
            </div>
            <span className="mt-2 hidden items-center gap-1 text-xs text-rose-500 group-hover:flex" onClick={(event) => remove(event, session._id)}>
              <Trash2 size={13} /> Delete
            </span>
          </button>
        ))}
      </div>
    </aside>
  );
}

export default Sidebar;
