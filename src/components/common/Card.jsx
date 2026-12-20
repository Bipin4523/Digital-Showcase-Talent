export function Card({ children, className = '', hover = false, padding = 'p-5', ...props }) {
  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900 ${
        hover ? 'transition-all duration-150 hover:border-slate-300 hover:shadow-md dark:hover:border-slate-700' : ''
      } ${padding} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
