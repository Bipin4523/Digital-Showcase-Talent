import { useState } from 'react';
import { Code2, Edit3, Save, X, RefreshCw, Info } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { StudentShell } from '../../components/student/StudentShell';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { SelfReportedBadge } from '../../components/common/Badge';
import { FormField, inputClassName } from '../../components/common/FormField';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { useTheme } from '../../context/ThemeContext';
import { previewFuturePlatformSync } from '../../services/apiAdapters';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const PLATFORM_CONFIGS = [
  {
    key: 'leetcode',
    name: 'LeetCode',
    accent: 'text-amber-600 dark:text-amber-400',
    fields: [
      { key: 'username', label: 'Username', type: 'text' },
      { key: 'totalSolved', label: 'Total Problems Solved', type: 'number' },
      { key: 'easy', label: 'Easy Problems', type: 'number' },
      { key: 'medium', label: 'Medium Problems', type: 'number' },
      { key: 'hard', label: 'Hard Problems', type: 'number' },
      { key: 'rating', label: 'Contest Rating', type: 'number' },
      { key: 'globalRanking', label: 'Global Ranking', type: 'number' },
    ],
  },
  {
    key: 'hackerrank',
    name: 'HackerRank',
    accent: 'text-emerald-600 dark:text-emerald-400',
    fields: [
      { key: 'username', label: 'Username', type: 'text' },
      { key: 'stars', label: 'Stars (0–5)', type: 'number' },
      { key: 'badges', label: 'Badges', type: 'number' },
      { key: 'certifications', label: 'Certifications', type: 'number' },
      { key: 'skillScore', label: 'Skill Scores', type: 'number' },
    ],
  },
  {
    key: 'codechef',
    name: 'CodeChef',
    accent: 'text-orange-600 dark:text-orange-400',
    fields: [
      { key: 'username', label: 'Username', type: 'text' },
      { key: 'currentRating', label: 'Current Rating', type: 'number' },
      { key: 'highestRating', label: 'Highest Rating', type: 'number' },
      { key: 'stars', label: 'Stars (1–7)', type: 'number' },
      { key: 'globalRanking', label: 'Global Ranking', type: 'number' },
    ],
  },
  {
    key: 'codeforces',
    name: 'Codeforces',
    accent: 'text-blue-600 dark:text-blue-400',
    fields: [
      { key: 'username', label: 'Username / Handle', type: 'text' },
      { key: 'currentRating', label: 'Current Rating', type: 'number' },
      { key: 'maxRating', label: 'Maximum Rating', type: 'number' },
      { key: 'rank', label: 'Rank (e.g. Pupil, Specialist, Expert)', type: 'text' },
      { key: 'problemsSolved', label: 'Problems Solved', type: 'number' },
    ],
  },
  {
    key: 'gfg',
    name: 'GeeksforGeeks',
    accent: 'text-green-600 dark:text-green-400',
    fields: [
      { key: 'username', label: 'Username', type: 'text' },
      { key: 'problemsSolved', label: 'Problems Solved', type: 'number' },
      { key: 'codingScore', label: 'Coding Score', type: 'number' },
      { key: 'instituteRank', label: 'Institute Rank', type: 'number' },
    ],
  },
];

export function StudentCodingPage() {
  useDocumentTitle('Coding Profiles');
  const { currentUser } = useAuth();
  const { updateCodingPlatform } = useData();
  const { toast } = useToast();
  const { isDark } = useTheme();

  const [editingKey, setEditingKey] = useState(null);
  const [draft, setDraft] = useState({});

  if (!currentUser) return null;

  const cp = currentUser.codingProfiles || {};

  const startEdit = (platformKey) => {
    setEditingKey(platformKey);
    setDraft({ ...(cp[platformKey] || {}) });
  };

  const handleSave = (platformKey, platformName) => {
    const config = PLATFORM_CONFIGS.find((c) => c.key === platformKey);
    const cleaned = { ...draft };
    config.fields.forEach((f) => {
      if (f.type === 'number') {
        cleaned[f.key] = Math.max(0, Number(cleaned[f.key] || 0));
      } else {
        cleaned[f.key] = String(cleaned[f.key] || '').trim();
      }
    });
    if (platformKey === 'leetcode' && (!cleaned.totalSolved || cleaned.totalSolved === 0)) {
      cleaned.totalSolved = Number(cleaned.easy || 0) + Number(cleaned.medium || 0) + Number(cleaned.hard || 0);
    }
    const res = updateCodingPlatform(currentUser.id, platformKey, cleaned);
    if (res.ok) {
      setEditingKey(null);
      toast.success(`${platformName} self-reported stats saved!`);
    }
  };

  const handleFutureSyncClick = async (platformKey, username) => {
    const res = await previewFuturePlatformSync(platformKey, username);
    toast.info(res.message, 5000);
  };

  const comparisonData = [
    { platform: 'LeetCode', solved: Number(cp.leetcode?.totalSolved || 0) },
    { platform: 'Codeforces', solved: Number(cp.codeforces?.problemsSolved || 0) },
    { platform: 'GeeksforGeeks', solved: Number(cp.gfg?.problemsSolved || 0) },
  ];

  return (
    <StudentShell
      title="Coding Platform Profiles"
      subtitle="Manually enter and maintain coding scores across 5 competitive programming platforms."
    >
      {/* Honest API Notice */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50/90 p-4 text-xs text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200">
        <div className="flex items-start gap-2.5">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <div>
            <p className="font-semibold">
              Transparent Prototype Data — Manual Entry Mode (Not Verified API Data)
            </p>
            <p className="mt-0.5 text-amber-800/90 dark:text-amber-300/90">
              All scores below are manually entered by you and labeled as{' '}
              <strong>Self-Reported</strong>. Service adapters in{' '}
              <code>src/services/apiAdapters.js</code> are ready for future official API sync.
            </p>
          </div>
        </div>
        <SelfReportedBadge />
      </div>

      {/* Overview Chart */}
      <Card className="mb-6 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Problems Solved Across Platforms
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Visual comparison of self-reported solved counts
            </p>
          </div>
          <SelfReportedBadge label="Manual Self-Reported Totals" />
        </div>
        <div className="mt-4 h-52 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={comparisonData} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#1E293B' : '#E2E8F0'} />
              <XAxis dataKey="platform" tick={{ fill: isDark ? '#94A3B8' : '#64748B', fontSize: 12 }} />
              <YAxis tick={{ fill: isDark ? '#94A3B8' : '#64748B', fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                  borderColor: isDark ? '#334155' : '#E2E8F0',
                  borderRadius: '12px',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="solved" name="Problems Solved" fill="#2563EB" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* 5 Platform Cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {PLATFORM_CONFIGS.map((platform) => {
          const data = cp[platform.key] || {};
          const isEditing = editingKey === platform.key;

          return (
            <Card key={platform.key} className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800">
                    <Code2 className={`h-5 w-5 ${platform.accent}`} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {platform.name}
                    </h3>
                    <SelfReportedBadge className="mt-0.5" />
                  </div>
                </div>

                {!isEditing ? (
                  <div className="flex items-center gap-2">
                    <Button
                      size="xs"
                      variant="ghost"
                      onClick={() => handleFutureSyncClick(platform.key, data.username)}
                      title="Preview future API sync contract"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      API Ready
                    </Button>
                    <Button size="xs" variant="outline" onClick={() => startEdit(platform.key)}>
                      <Edit3 className="h-3.5 w-3.5" />
                      Edit
                    </Button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Button size="xs" variant="outline" onClick={() => setEditingKey(null)}>
                      <X className="h-3.5 w-3.5" />
                      Cancel
                    </Button>
                    <Button size="xs" onClick={() => handleSave(platform.key, platform.name)}>
                      <Save className="h-3.5 w-3.5" />
                      Save
                    </Button>
                  </div>
                )}
              </div>

              {isEditing ? (
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {platform.fields.map((f) => (
                    <FormField key={f.key} label={f.label}>
                      <input
                        type={f.type}
                        min={f.type === 'number' ? 0 : undefined}
                        value={draft[f.key] ?? ''}
                        onChange={(e) => setDraft({ ...draft, [f.key]: e.target.value })}
                        className={inputClassName}
                      />
                    </FormField>
                  ))}
                </div>
              ) : (
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {platform.fields.map((f) => (
                    <div
                      key={f.key}
                      className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/40"
                    >
                      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {f.label}
                      </p>
                      <p className="mt-0.5 truncate font-mono text-sm font-bold text-slate-900 dark:text-white">
                        {data[f.key] !== undefined && data[f.key] !== '' && data[f.key] !== 0
                          ? f.key === 'username'
                            ? `@${data[f.key]}`
                            : data[f.key]
                          : '—'}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </StudentShell>
  );
}
