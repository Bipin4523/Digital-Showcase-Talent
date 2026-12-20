import { Link } from 'react-router-dom';
import {
  Users,
  Star,
  Bookmark,
  FolderGit2,
  Award,
  ArrowRight,
  TrendingUp,
  Search,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { RecruiterShell } from '../../components/recruiter/RecruiterShell';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useTheme } from '../../context/ThemeContext';
import { formatDate } from '../../utils/formatters';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function RecruiterOverviewPage() {
  useDocumentTitle('Recruiter Overview');
  const { currentUser } = useAuth();
  const { students, projects, certifications } = useData();
  const { isDark } = useTheme();

  if (!currentUser) return null;

  const savedCount = (currentUser.savedStudentIds || []).length;
  const shortlistedCount = (currentUser.shortlist || []).length;

  const recentStudents = [...students]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);

  const topTechnical = [...students]
    .map((s) => ({
      ...s,
      score:
        (s.codingProfiles?.leetcode?.totalSolved || 0) +
        (s.github?.publicRepos || 0) * 5 +
        Number(s.cgpa || 0) * 20,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  const recentProjects = [...projects]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);

  const recentCerts = [...certifications]
    .sort((a, b) => new Date(b.issueDate) - new Date(a.issueDate))
    .slice(0, 4);

  const branchCounts = students.reduce((acc, s) => {
    const key = s.branch?.includes('Computer')
      ? 'CSE'
      : s.branch?.includes('Artificial')
      ? 'AI & DS'
      : s.branch?.includes('Information')
      ? 'IT'
      : s.branch?.includes('Electronics')
      ? 'ECE'
      : 'SWE / Other';
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.entries(branchCounts).map(([branch, count]) => ({ branch, count }));

  const kpis = [
    {
      label: 'Total Student Profiles',
      value: students.length,
      icon: Users,
      tone: 'bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400',
    },
    {
      label: 'Saved Profiles',
      value: savedCount,
      icon: Bookmark,
      tone: 'bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400',
    },
    {
      label: 'Shortlisted Candidates',
      value: shortlistedCount,
      icon: Star,
      tone: 'bg-violet-50 text-violet-600 dark:bg-violet-950/60 dark:text-violet-400',
    },
    {
      label: 'Projects & Certs Pool',
      value: `${projects.length} / ${certifications.length}`,
      icon: FolderGit2,
      tone: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400',
    },
  ];

  return (
    <RecruiterShell
      title={`Talent Overview — ${currentUser.company}`}
      subtitle={`Signed in as ${currentUser.name} (${currentUser.designation})`}
      headerAction={
        <Link to="/recruiter-dashboard/search" className="hidden sm:inline-flex">
          <Button size="sm" variant="secondary">
            <Search className="h-3.5 w-3.5" />
            Search Candidates
          </Button>
        </Link>
      }
    >
      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <Card key={k.label} className="flex items-center gap-4 p-4">
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${k.tone}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{k.label}</p>
                <p className="mt-0.5 font-mono text-2xl font-bold text-slate-900 dark:text-white">
                  {k.value}
                </p>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Top Technical Profiles + Talent Breakdown Chart */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-violet-600 dark:text-violet-400" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Top Technical Profiles
              </h2>
            </div>
            <Link
              to="/recruiter-dashboard/discover"
              className="text-xs font-semibold text-violet-600 hover:underline dark:text-violet-400"
            >
              Discover All →
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {topTechnical.map((stu) => (
              <Link
                key={stu.id}
                to={`/recruiter-dashboard/candidate/${stu.slug}`}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3 transition hover:border-violet-300 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-violet-700"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img src={stu.avatar} alt={stu.fullName} className="h-10 w-10 rounded-xl" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                      {stu.fullName}
                    </p>
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                      {stu.college} • {stu.branch}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono">
                  <Badge tone="blue">CGPA {stu.cgpa}</Badge>
                  <Badge tone="violet">
                    {stu.codingProfiles?.leetcode?.totalSolved || 0} LC
                  </Badge>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </div>
              </Link>
            ))}
          </div>
        </Card>

        <Card className="lg:col-span-5 p-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Candidate Pool by Branch
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Distribution of active digital showcase profiles
          </p>
          <div className="mt-4 h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#1E293B' : '#E2E8F0'} />
                <XAxis dataKey="branch" tick={{ fill: isDark ? '#94A3B8' : '#64748B', fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fill: isDark ? '#94A3B8' : '#64748B', fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? '#334155' : '#E2E8F0',
                    borderRadius: '10px',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" name="Students" fill="#7C3AED" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Recently Registered, Recent Projects, Recent Certifications */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="p-5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Recently Registered Students
          </h3>
          <div className="mt-4 space-y-3">
            {recentStudents.map((s) => (
              <Link
                key={s.id}
                to={`/recruiter-dashboard/candidate/${s.slug}`}
                className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 p-2.5 transition hover:border-violet-300 dark:border-slate-800"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <img src={s.avatar} alt={s.fullName} className="h-8 w-8 rounded-lg" />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-slate-900 dark:text-white">
                      {s.fullName}
                    </p>
                    <p className="truncate text-[11px] text-slate-500">{s.college}</p>
                  </div>
                </div>
                <span className="shrink-0 text-[10px] text-slate-400">
                  {formatDate(s.createdAt)}
                </span>
              </Link>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Recently Added Projects
          </h3>
          <div className="mt-4 space-y-3">
            {recentProjects.map((proj) => {
              const owner = students.find((s) => s.id === proj.studentId);
              return (
                <Link
                  key={proj.id}
                  to={owner ? `/recruiter-dashboard/candidate/${owner.slug}` : '#'}
                  className="block rounded-xl border border-slate-100 p-3 transition hover:border-violet-300 dark:border-slate-800"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-xs font-bold text-slate-900 dark:text-white">
                      {proj.title}
                    </p>
                    <Badge tone="slate">{proj.status}</Badge>
                  </div>
                  <p className="mt-1 truncate text-[11px] text-slate-500">
                    by {owner?.fullName || 'Student'} • {(proj.technologies || []).slice(0, 3).join(', ')}
                  </p>
                </Link>
              );
            })}
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Recently Added Certifications
          </h3>
          <div className="mt-4 space-y-3">
            {recentCerts.map((cert) => {
              const owner = students.find((s) => s.id === cert.studentId);
              return (
                <Link
                  key={cert.id}
                  to={owner ? `/recruiter-dashboard/candidate/${owner.slug}` : '#'}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-100 p-3 transition hover:border-violet-300 dark:border-slate-800"
                >
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-slate-900 dark:text-white">
                      {cert.title}
                    </p>
                    <p className="truncate text-[11px] text-slate-500">
                      {owner?.fullName || 'Student'} · {cert.issuer}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </Card>
      </div>
    </RecruiterShell>
  );
}
