import { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, ExternalLink, Compass, GraduationCap, Briefcase } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { ThemeToggle } from '../common/ThemeToggle';
import { Button } from '../common/Button';
import { useAuth } from '../../context/AuthContext';

export function DashboardLayout({
  children,
  navItems = [],
  portalType = 'student', // 'student' | 'recruiter'
  pageTitle = 'Dashboard',
  pageSubtitle = '',
  headerAction = null,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const isRecruiter = portalType === 'recruiter';
  const displayName = currentUser?.fullName || currentUser?.name || 'User';
  const secondaryText = isRecruiter
    ? `${currentUser?.designation || 'Recruiter'} • ${currentUser?.company || ''}`
    : `${currentUser?.college || ''} • ${currentUser?.graduationYear || ''}`;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div
        className={`flex h-16 items-center justify-between border-b px-5 ${
          isRecruiter
            ? 'border-slate-800 bg-slate-900'
            : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
        }`}
      >
        <BrandLogo
          to="/"
          size="sm"
          darkText={isRecruiter}
          subtitle={isRecruiter ? 'Recruiter Talent Suite' : 'Student Studio'}
        />
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className={`rounded-lg p-1.5 lg:hidden ${
            isRecruiter ? 'text-slate-300 hover:bg-slate-800' : 'text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Role indicator card */}
      <div className="px-4 pt-4">
        <div
          className={`flex items-center gap-3 rounded-xl border p-3 ${
            isRecruiter
              ? 'border-slate-800 bg-slate-800/70 text-white'
              : 'border-slate-200 bg-slate-50/80 text-slate-900 dark:border-slate-800 dark:bg-slate-800/50 dark:text-white'
          }`}
        >
          {currentUser?.avatar ? (
            <img
              src={currentUser.avatar}
              alt={displayName}
              className="h-9 w-9 rounded-lg object-cover shrink-0"
            />
          ) : (
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-600 text-xs font-bold text-white">
              {isRecruiter ? <Briefcase className="h-4 w-4" /> : <GraduationCap className="h-4 w-4" />}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{displayName}</p>
            <p
              className={`truncate text-[11px] ${
                isRecruiter ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {secondaryText}
            </p>
          </div>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Dashboard Navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) => {
                if (isRecruiter) {
                  return `flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-violet-600 text-white shadow-xs'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`;
                }
                return `flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`;
              }}
            >
              <span className="flex items-center gap-2.5">
                {Icon && <Icon className="h-4 w-4 shrink-0" />}
                <span>{item.label}</span>
              </span>
              {item.badge !== undefined && item.badge !== null && (
                <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-semibold">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom quick actions */}
      <div
        className={`border-t p-4 space-y-2 ${
          isRecruiter ? 'border-slate-800' : 'border-slate-200 dark:border-slate-800'
        }`}
      >
        {!isRecruiter && currentUser?.slug && (
          <Link
            to={`/student/${currentUser.slug}`}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50/70 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300 dark:hover:bg-blue-950"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            View Public Profile
          </Link>
        )}
        <Link
          to="/explore"
          className={`flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-medium transition ${
            isRecruiter
              ? 'text-slate-300 hover:bg-slate-800'
              : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
        >
          <Compass className="h-3.5 w-3.5" />
          Public Showcase Directory
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className={`flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-medium transition ${
            isRecruiter
              ? 'text-rose-300 hover:bg-rose-950/50'
              : 'text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40'
          }`}
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120]">
      {/* Desktop Sidebar */}
      <aside
        className={`no-print hidden w-64 shrink-0 border-r lg:block ${
          isRecruiter
            ? 'border-slate-800 bg-slate-900 text-white'
            : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
        }`}
      >
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="no-print fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-slate-950/60" onClick={() => setSidebarOpen(false)} />
          <aside
            className={`relative z-10 w-72 max-w-[85vw] ${
              isRecruiter
                ? 'bg-slate-900 text-white'
                : 'bg-white dark:bg-slate-900'
            }`}
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="no-print sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-md sm:px-6 lg:px-8 dark:border-slate-800 dark:bg-slate-900/90">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 lg:hidden dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="truncate text-base font-bold text-slate-900 sm:text-lg dark:text-white">
                  {pageTitle}
                </h1>
                <span
                  className={`hidden rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide sm:inline-block ${
                    isRecruiter
                      ? 'bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300'
                      : 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                  }`}
                >
                  {isRecruiter ? 'Recruiter' : 'Student'}
                </span>
              </div>
              {pageSubtitle && (
                <p className="hidden truncate text-xs text-slate-500 sm:block dark:text-slate-400">
                  {pageSubtitle}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {headerAction}
            <ThemeToggle />
            <Button
              size="sm"
              variant="outline"
              onClick={handleLogout}
              className="hidden sm:inline-flex"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
