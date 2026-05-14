import { motion } from "framer-motion";
import AssistantPanel from "../components/AssistantPanel.jsx";
import CodeEditorPanel from "../components/CodeEditorPanel.jsx";
import Sidebar from "../components/Sidebar.jsx";
import Topbar from "../components/Topbar.jsx";

function DashboardLayout() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#05070d] text-white">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_12%_10%,rgba(34,211,238,.18),transparent_25%),radial-gradient(circle_at_82%_4%,rgba(168,85,247,.17),transparent_24%),radial-gradient(circle_at_72%_88%,rgba(16,185,129,.09),transparent_24%),linear-gradient(135deg,#05070d,#090d19_52%,#060912)]" />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative flex min-h-screen flex-col">
        <Topbar />
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 p-3 lg:grid-cols-[286px_minmax(0,1fr)_408px] xl:p-4">
          <Sidebar />
          <CodeEditorPanel />
          <AssistantPanel />
        </div>
      </motion.div>
    </main>
  );
}

export default DashboardLayout;
