import { motion } from "framer-motion";
import AssistantPanel from "../components/AssistantPanel.jsx";
import CodeEditorPanel from "../components/CodeEditorPanel.jsx";
import Sidebar from "../components/Sidebar.jsx";
import Topbar from "../components/Topbar.jsx";

function DashboardLayout() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#eef4f8] text-slate-950 dark:bg-[#071014] dark:text-white">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_8%_12%,rgba(32,211,238,.14),transparent_26%),radial-gradient(circle_at_88%_18%,rgba(244,63,94,.11),transparent_24%),linear-gradient(135deg,rgba(238,244,248,1),rgba(221,234,238,1))] dark:bg-[radial-gradient(circle_at_8%_12%,rgba(32,211,238,.16),transparent_26%),radial-gradient(circle_at_88%_18%,rgba(244,63,94,.12),transparent_24%),linear-gradient(135deg,#071014,#0f1d24_50%,#0b1116)]" />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative flex min-h-screen flex-col">
        <Topbar />
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 p-3 lg:grid-cols-[280px_minmax(0,1fr)_390px]">
          <Sidebar />
          <CodeEditorPanel />
          <AssistantPanel />
        </div>
      </motion.div>
    </main>
  );
}

export default DashboardLayout;
