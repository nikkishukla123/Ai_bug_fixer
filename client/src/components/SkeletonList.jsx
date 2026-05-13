function SkeletonList() {
  return (
    <div className="space-y-2">
      {[1, 2, 3].map((item) => (
        <div key={item} className="h-20 animate-pulse rounded bg-slate-200 dark:bg-white/10" />
      ))}
    </div>
  );
}

export default SkeletonList;
