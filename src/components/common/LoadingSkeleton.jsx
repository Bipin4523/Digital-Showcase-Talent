export function LoadingSkeleton({ rows = 3 }) {
  return (
    <div className="space-y-4 animate-pulse" aria-busy="true" aria-label="Loading content">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-24 rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70" />
        ))}
      </div>
      {Array.from({ length: rows }).map((_, idx) => (
        <div
          key={idx}
          className="h-28 rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70"
        />
      ))}
    </div>
  );
}
