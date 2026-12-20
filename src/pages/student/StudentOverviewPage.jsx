import { Link } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  Circle,
  Code2,
  ExternalLink,
  FolderGit2,
  Github,
  Trophy,
  Copy,
  ArrowRight,
  Clock,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from 'recharts';
import { StudentShell } from '../../components/student/StudentShell';
import { Card } from '../../components/common/Card';
import { Badge, SelfReportedBadge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { EmptyState } from '../../components/common/EmptyState';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { useTheme } from '../../context/ThemeContext';
import { calculateProfileCompletion } from '../../utils/profileCompletion';
import { formatDate, formatRelativeTime } from '../../utils/formatters';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function StudentOverviewPage() {
  useDocumentTitle('Student Overview');
  const { currentUser } = useAuth();
  const { projects, certifications } = useData();
  const { toast } = useToast();
  const { isDark } = useTheme();

  if (!currentUser) return null;

  const myProjects = projects.filter((p) => p.studentId === currentUser.id);
  const myCerts = certifications.filter((c) => c.studentId === currentUser.id);
  const myAchievements = currentUser.achievements || [];
  const cp = currentUser.codingProfiles || {};
  const lc = cp.leetcode || {};
  const cf = cp.codeforces || {};
  const gh = currentUser.github || {};

  const completion = calculateProfileCompletion(currentUser, myProjects, myCerts);

  const chartData = [
    { name: 'LC Easy', count: Number(lc.easy || 0), color: '#10B981' },
    { name: 'LC Medium', count: Number(lc.medium || 0), color: '#F59E0B' },
    { name: 'LC Hard', count: Number(lc.hard || 0), color: '#EF4444' },
    { name: 'Codeforces', count: Number(cf.problemsSolved || 0), color: '#2563EB' },
    { name: 'GfG Solved', count: Number(cp.gfg?.problemsSolved || 0), color: '#7C3AED' },
  ];

  const copyPublicUrl = () => {
    const url = `${window.location.origin}/student/${currentUser.slug}`;
    navigator.clipboard?.writeText(url);
    toast.success('Public profile URL copied to clipboard!');
  };

  const metrics = [
    {
      label: 'Profile Completion',
      value: `${completion.percentage}%`,
      sub: `${completion.completedCount}/${completion.totalCount} sections ready`,
      icon: CheckCircle2,
      color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/60 dark:text-blue-400',
    },
    {
      label: 'Total Certifications',
      value: myCerts.length,
      sub: 'Credentials & badges',
      icon: Award,
      color: 'text-violet-600 bg-violet-50 dark:bg-violet-950/60 dark:text-violet-400',
    },
    {
      label: 'Total Projects',
      value: myProjects.length,
      sub: 'Portfolio builds',
      icon: FolderGit2,
      color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-400',
    },
    {
      label: 'Coding Solved (LC)',
      value: lc.totalSolved || 0,
      sub: lc.rating ? `Rating ${lc.rating} (Manual)` : 'Self-reported',
      icon: Code2,
      color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/60 dark:text-amber-400',
    },
    {
      label: 'GitHub Repositories',
      value: gh.publicRepos || 0,
      sub: gh.username ? `@${gh.username}` : 'Not connected',
      icon: Github,
      color: 'text-slate-800 bg-slate-100 dark:bg-slate-800 dark:text-slate-200',
    },
    {
      label: 'Total Achievements',
      value: myAchievements.length,
      sub: 'Internships & awards',
      icon: Trophy,
      color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/60 dark:text-rose-400',
    },
  ];

  return (
    <StudentShell
      title={`Welcome back, ${currentUser.fullName.split(' ')[0]}`}
      subtitle="Manage your digital showcase, track progress, and share your public portfolio."
    >
      {/* Top Metric Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <Card key={m.label} className="flex items-center gap-4 p-4">
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${m.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{m.label}</p>
                <p className="mt-0.5 font-mono text-2xl font-bold text-slate-900 dark:text-white">
                  {m.value}
                </p>
                <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">{m.sub}</p>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Profile Completion Bar + Profile Preview */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Profile Completion Progress
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Complete every section to stand out in recruiter searches.
              </p>
            </div>
            <span className="font-mono text-lg font-bold text-blue-600 dark:text-blue-400">
              {completion.percentage}%
            </span>
          </div>

          <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-600 to-violet-600 transition-all duration-500"
              style={{ width: `${completion.percentage}%` }}
            />
          </div>

          <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {completion.items.map((item) => (
              <Link
                key={item.id}
                to={item.route}
                className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2 text-xs transition hover:border-blue-300 hover:bg-blue-50/40 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-blue-800"
              >
                <span className="flex items-center gap-2 min-w-0">
                  {item.completed ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                  ) : (
                    <Circle className="h-4 w-4 shrink-0 text-slate-300 dark:text-slate-600" />
                  )}
                  <span
                    className={`truncate font-medium ${
                      item.completed
                        ? 'text-slate-700 dark:text-slate-200'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {item.label}
                  </span>
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
              </Link>
            ))}
          </div>
        </Card>

        {/* Live Profile Preview Card */}
        <Card className="flex flex-col justify-between lg:col-span-5 p-6">
          <div>
            <div className="flex items-center justify-between">
              <Badge tone="blue">Public Showcase Preview</Badge>
              <button
                type="button"
                onClick={copyPublicUrl}
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                <Copy className="h-3.5 w-3.5" />
                Copy Link
              </button>
            </div>

            <div className="mt-4 flex items-center gap-3.5">
              <img
                src={currentUser.avatar}
                alt={currentUser.fullName}
                className="h-14 w-14 rounded-2xl border border-slate-200 object-cover dark:border-slate-700"
              />
              <div className="min-w-0">
                <h3 className="truncate text-lg font-bold text-slate-900 dark:text-white">
                  {currentUser.fullName}
                </h3>
                <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                  {currentUser.college} • {currentUser.branch}
                </p>
                <p className="mt-1 truncate font-mono text-[11px] text-blue-600 dark:text-blue-400">
                  /student/{currentUser.slug}
                </p>
              </div>
            </div>

            <p className="mt-4 line-clamp-3 text-sm text-slate-600 dark:text-slate-300">
              {currentUser.bio ||
                'Add a short bio in My Profile to summarize your engineering focus and career goals.'}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {(currentUser.skills || []).slice(0, 5).map((sk) => (
                <Badge key={sk.id} tone="slate">
                  {sk.name}
                </Badge>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <Link to={`/student/${currentUser.slug}`} className="flex-1">
              <Button className="w-full" size="sm">
                <ExternalLink className="h-3.5 w-3.5" />
                Open Public Portfolio
              </Button>
            </Link>
            <Link to="/student-dashboard/profile">
              <Button variant="outline" size="sm">
                Edit Profile
              </Button>
            </Link>
          </div>
        </Card>
      </div>

      {/* Coding Performance Chart + Recent Activity */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Coding Performance Breakdown
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Problems solved across difficulty tiers &amp; coding platforms
              </p>
            </div>
            <SelfReportedBadge />
          </div>

          <div className="mt-5 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#1E293B' : '#E2E8F0'} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: isDark ? '#94A3B8' : '#64748B', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: isDark ? '#94A3B8' : '#64748B', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? '#334155' : '#E2E8F0',
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: isDark ? '#F8FAFC' : '#0F172A',
                  }}
                />
                <Bar dataKey="count" name="Problems Solved" radius={[8, 8, 0, 0]}>
                  {chartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Recent Activities */}
        <Card className="lg:col-span-5 p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Recent Activity
            </h2>
            <Clock className="h-4 w-4 text-slate-400" />
          </div>
          <div className="mt-4 space-y-3">
            {(currentUser.recentActivities || []).length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No recent updates logged yet. Edit your profile or add a project to get started!
              </p>
            ) : (
              (currentUser.recentActivities || []).slice(0, 6).map((act) => (
                <div
                  key={act.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <p className="text-xs font-medium text-slate-700 dark:text-slate-200">{act.text}</p>
                  <span className="shrink-0 text-[11px] text-slate-400">
                    {formatRelativeTime(act.time)}
                  </span>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>

      {/* Recent Projects & Latest Certifications */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Recent Projects</h2>
            <Link
              to="/student-dashboard/projects"
              className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              Manage Projects →
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {myProjects.length === 0 ? (
              <EmptyState
                icon={FolderGit2}
                title="No projects showcased yet"
                description="Add your academic or side projects to demonstrate applied engineering skills."
              />
            ) : (
              myProjects.slice(0, 3).map((proj) => (
                <div
                  key={proj.id}
                  className="flex items-center gap-3.5 rounded-xl border border-slate-100 p-3 dark:border-slate-800"
                >
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="h-14 w-20 shrink-0 rounded-lg object-cover border border-slate-200 dark:border-slate-700"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                        {proj.title}
                      </p>
                      <Badge tone={proj.status === 'Featured' ? 'violet' : 'emerald'}>
                        {proj.status}
                      </Badge>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-xs text-slate-500 dark:text-slate-400">
                      {proj.description}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Latest Certifications
            </h2>
            <Link
              to="/student-dashboard/certifications"
              className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              Manage Certifications →
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {myCerts.length === 0 ? (
              <EmptyState
                icon={Award}
                title="No certifications added yet"
                description="Upload certificates or credentials to highlight verified coursework."
              />
            ) : (
              myCerts.slice(0, 3).map((cert) => (
                <div
                  key={cert.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 p-3 dark:border-slate-800"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950/60 dark:text-violet-400">
                      <Award className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                        {cert.title}
                      </p>
                      <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                        {cert.issuer} • {formatDate(cert.issueDate)}
                      </p>
                    </div>
                  </div>
                  {cert.credentialId && (
                    <span className="hidden rounded-md bg-slate-100 px-2 py-1 font-mono text-[10px] text-slate-600 sm:inline-block dark:bg-slate-800 dark:text-slate-300">
                      {cert.credentialId}
                    </span>
                  )}
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </StudentShell>
  );
}
