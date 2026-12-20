import { Link } from 'react-router-dom';

export function BrandLogo({ to = '/', size = 'md', subtitle = '', darkText = false }) {
  const sizes = {
    sm: { icon: 'h-7 w-7', title: 'text-sm', sub: 'text-[10px]' },
    md: { icon: 'h-8 w-8', title: 'text-base', sub: 'text-[11px]' },
    lg: { icon: 'h-10 w-10', title: 'text-xl', sub: 'text-xs' },
  };
  const s = sizes[size] || sizes.md;

  const content = (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 36 36"
        fill="none"
        className={`${s.icon} shrink-0`}
        aria-hidden="true"
      >
        <rect width="36" height="36" rx="9" fill="#2563EB" />
        <path
          d="M10.5 11.5H18.5C22.0899 11.5 25 14.4101 25 18C25 21.5899 22.0899 24.5 18.5 24.5H10.5V11.5Z"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="25.5" cy="10.5" r="2.6" fill="#A78BFA" />
      </svg>
      <span className="flex flex-col leading-tight">
        <span
          className={`font-bold tracking-tight ${s.title} ${
            darkText ? 'text-white' : 'text-slate-900 dark:text-white'
          }`}
        >
          Digital <span className="text-blue-600 dark:text-blue-400">Showcase</span>
        </span>
        {subtitle && (
          <span
            className={`font-medium ${s.sub} ${
              darkText ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {subtitle}
          </span>
        )}
      </span>
    </span>
  );

  if (!to) return content;
  return (
    <Link to={to} className="inline-flex items-center focus:outline-none">
      {content}
    </Link>
  );
}
