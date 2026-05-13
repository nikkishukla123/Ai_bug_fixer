function PanelSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((item) => (
        <div key={item} className="animate-pulse rounded border border-slate-900/10 bg-white/40 p-4 dark:border-white/10 dark:bg-white/5">
          <div className="h-3 w-24 rounded bg-slate-300 dark:bg-slate-700" />
          <div className="mt-4 h-3 w-full rounded bg-slate-300 dark:bg-slate-700" />
          <div className="mt-2 h-3 w-5/6 rounded bg-slate-300 dark:bg-slate-700" />
          <div className="mt-2 h-3 w-2/3 rounded bg-slate-300 dark:bg-slate-700" />
        </div>
      ))}
    </div>
  );
}

export default PanelSkeleton;
