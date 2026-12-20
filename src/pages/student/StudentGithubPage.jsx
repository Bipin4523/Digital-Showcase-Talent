import { useState } from 'react';
import {
  Github,
  Edit3,
  Save,
  X,
  Plus,
  Trash2,
  Star,
  GitFork,
  ExternalLink,
  RefreshCw,
  Info,
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from 'recharts';
import { StudentShell } from '../../components/student/StudentShell';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Badge, SelfReportedBadge } from '../../components/common/Badge';
import { Modal, ConfirmDialog } from '../../components/common/Modal';
import { FormField, inputClassName } from '../../components/common/FormField';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { useTheme } from '../../context/ThemeContext';
import { previewFuturePlatformSync } from '../../services/apiAdapters';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const LANG_COLORS = ['#2563EB', '#7C3AED', '#10B981', '#F59E0B', '#EC4899'];

export function StudentGithubPage() {
  useDocumentTitle('GitHub Activity');
  const { currentUser } = useAuth();
  const { updateGithubProfile } = useData();
  const { toast } = useToast();
  const { isDark } = useTheme();

  const [editingSummary, setEditingSummary] = useState(false);
  const [summaryDraft, setSummaryDraft] = useState({});
  const [repoModalOpen, setRepoModalOpen] = useState(false);
  const [editingRepo, setEditingRepo] = useState(null);
  const [deleteRepoTarget, setDeleteRepoTarget] = useState(null);
  const [repoForm, setRepoForm] = useState({
    name: '',
    description: '',
    language: 'TypeScript',
    stars: 0,
    forks: 0,
    url: '',
  });

  if (!currentUser) return null;

  const gh = currentUser.github || {
    username: '',
    profileUrl: '',
    publicRepos: 0,
    followers: 0,
    following: 0,
    totalContributions: 0,
    heatmap: Array.from({ length: 20 }, () => Array(7).fill(0)),
    languages: [],
    popularRepos: [],
  };

  const startEditSummary = () => {
    setSummaryDraft({
      username: gh.username || '',
      profileUrl: gh.profileUrl || '',
      publicRepos: gh.publicRepos || 0,
      followers: gh.followers || 0,
      following: gh.following || 0,
      totalContributions: gh.totalContributions || 0,
      languagesText: (gh.languages || []).map((l) => `${l.name}:${l.percentage}`).join(', '),
    });
    setEditingSummary(true);
  };

  const saveSummary = () => {
    const parsedLanguages = (summaryDraft.languagesText || '')
      .split(',')
      .map((pair) => {
        const [name, pct] = pair.split(':').map((s) => s.trim());
        if (!name) return null;
        return { name, percentage: Number(pct) || 10 };
      })
      .filter(Boolean);

    const res = updateGithubProfile(currentUser.id, {
      username: summaryDraft.username.trim(),
      profileUrl:
        summaryDraft.profileUrl.trim() ||
        (summaryDraft.username.trim() ? `https://github.com/${summaryDraft.username.trim()}` : ''),
      publicRepos: Math.max(0, Number(summaryDraft.publicRepos || 0)),
      followers: Math.max(0, Number(summaryDraft.followers || 0)),
      following: Math.max(0, Number(summaryDraft.following || 0)),
      totalContributions: Math.max(0, Number(summaryDraft.totalContributions || 0)),
      languages: parsedLanguages.length > 0 ? parsedLanguages : gh.languages,
    });

    if (res.ok) {
      setEditingSummary(false);
      toast.success('GitHub profile stats saved!');
    }
  };

  const openAddRepo = () => {
    setEditingRepo(null);
    setRepoForm({ name: '', description: '', language: 'TypeScript', stars: 0, forks: 0, url: '' });
    setRepoModalOpen(true);
  };

  const openEditRepo = (repo) => {
    setEditingRepo(repo);
    setRepoForm({ ...repo });
    setRepoModalOpen(true);
  };

  const saveRepo = (e) => {
    e.preventDefault();
    if (!repoForm.name.trim()) {
      toast.error('Repository name is required.');
      return;
    }
    const existing = gh.popularRepos || [];
    const nextRepos = editingRepo
      ? existing.map((r) => (r.id === editingRepo.id ? { ...repoForm, id: r.id, stars: Number(repoForm.stars), forks: Number(repoForm.forks) } : r))
      : [
          {
            ...repoForm,
            id: `gh-${Date.now()}`,
            stars: Number(repoForm.stars || 0),
            forks: Number(repoForm.forks || 0),
          },
          ...existing,
        ];

    updateGithubProfile(currentUser.id, { popularRepos: nextRepos });
    setRepoModalOpen(false);
    toast.success(editingRepo ? 'Repository updated!' : 'Popular repository added!');
  };

  const heatmap = gh.heatmap || Array.from({ length: 20 }, () => Array(7).fill(0));
  const heatColor = (val) => {
    if (val >= 6) return 'bg-emerald-600 dark:bg-emerald-400';
    if (val >= 4) return 'bg-emerald-500/80 dark:bg-emerald-500';
    if (val >= 2) return 'bg-emerald-300 dark:bg-emerald-700';
    if (val >= 1) return 'bg-emerald-100 dark:bg-emerald-900/70';
    return 'bg-slate-100 dark:bg-slate-800';
  };

  return (
    <StudentShell
      title="GitHub Activity & Repositories"
      subtitle="Manage your GitHub profile summary, pinned repositories, and language distribution."
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50/90 p-4 text-xs text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200">
        <div className="flex items-start gap-2.5">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <div>
            <p className="font-semibold">Manual Entry • Prepared for GitHub REST / GraphQL API</p>
            <p className="mt-0.5">
              Enter your GitHub metrics manually for the prototype. Future backend integration will
              sync live commits and repositories via <code>/api/integrations/github/:username</code>.
            </p>
          </div>
        </div>
        <Button
          size="xs"
          variant="outline"
          onClick={async () => {
            const res = await previewFuturePlatformSync('github', gh.username);
            toast.info(res.message, 5000);
          }}
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Preview API Sync
        </Button>
      </div>

      {/* GitHub Summary Card */}
      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white dark:bg-slate-800">
              <Github className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  {gh.username ? `@${gh.username}` : 'GitHub Profile Not Linked'}
                </h2>
                <SelfReportedBadge label="Manual Entry • API Ready" />
              </div>
              {gh.profileUrl && (
                <a
                  href={gh.profileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
                >
                  {gh.profileUrl}
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>

          {!editingSummary ? (
            <Button size="sm" variant="outline" onClick={startEditSummary}>
              <Edit3 className="h-4 w-4" />
              Edit GitHub Stats
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => setEditingSummary(false)}>
                <X className="h-4 w-4" />
                Cancel
              </Button>
              <Button size="sm" onClick={saveSummary}>
                <Save className="h-4 w-4" />
                Save
              </Button>
            </div>
          )}
        </div>

        {editingSummary ? (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <FormField label="GitHub Username">
              <input
                type="text"
                value={summaryDraft.username}
                onChange={(e) => setSummaryDraft({ ...summaryDraft, username: e.target.value })}
                className={inputClassName}
              />
            </FormField>
            <FormField label="GitHub Profile Link" className="sm:col-span-2">
              <input
                type="url"
                value={summaryDraft.profileUrl}
                onChange={(e) => setSummaryDraft({ ...summaryDraft, profileUrl: e.target.value })}
                className={inputClassName}
              />
            </FormField>
            <FormField label="Total Public Repositories">
              <input
                type="number"
                min="0"
                value={summaryDraft.publicRepos}
                onChange={(e) => setSummaryDraft({ ...summaryDraft, publicRepos: e.target.value })}
                className={inputClassName}
              />
            </FormField>
            <FormField label="Followers">
              <input
                type="number"
                min="0"
                value={summaryDraft.followers}
                onChange={(e) => setSummaryDraft({ ...summaryDraft, followers: e.target.value })}
                className={inputClassName}
              />
            </FormField>
            <FormField label="Following">
              <input
                type="number"
                min="0"
                value={summaryDraft.following}
                onChange={(e) => setSummaryDraft({ ...summaryDraft, following: e.target.value })}
                className={inputClassName}
              />
            </FormField>
            <FormField label="Est. Annual Contributions">
              <input
                type="number"
                min="0"
                value={summaryDraft.totalContributions}
                onChange={(e) =>
                  setSummaryDraft({ ...summaryDraft, totalContributions: e.target.value })
                }
                className={inputClassName}
              />
            </FormField>
            <FormField
              label="Repository Languages (Name:Percent)"
              hint="Format: TypeScript:45, Python:30, Go:25"
              className="sm:col-span-2"
            >
              <input
                type="text"
                value={summaryDraft.languagesText}
                onChange={(e) => setSummaryDraft({ ...summaryDraft, languagesText: e.target.value })}
                className={inputClassName}
              />
            </FormField>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { label: 'Public Repositories', value: gh.publicRepos || 0 },
              { label: 'Followers', value: gh.followers || 0 },
              { label: 'Following', value: gh.following || 0 },
              { label: 'Contributions (Est.)', value: gh.totalContributions || 0 },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40"
              >
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{stat.label}</p>
                <p className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-white">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Heatmap Placeholder + Languages Chart */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Contributions Graph Placeholder
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Visual demo grid — live commit history loads once GitHub API is connected.
              </p>
            </div>
            <Badge tone="slate">Demo Placeholder</Badge>
          </div>

          <div className="mt-5 overflow-x-auto pb-2">
            <div className="inline-flex gap-1.5">
              {heatmap.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-1.5">
                  {week.map((val, dIdx) => (
                    <div
                      key={dIdx}
                      title={`Demo activity level: ${val}`}
                      className={`h-3.5 w-3.5 rounded-[3px] ${heatColor(val)}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card className="lg:col-span-5 p-6">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Repository Programming Languages
          </h3>
          {(gh.languages || []).length === 0 ? (
            <p className="mt-6 text-sm text-slate-500">
              Click “Edit GitHub Stats” above to add your primary repository languages.
            </p>
          ) : (
            <div className="mt-3 flex flex-col items-center gap-4 sm:flex-row">
              <div className="h-44 w-44 shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={gh.languages}
                      dataKey="percentage"
                      nameKey="name"
                      innerRadius={42}
                      outerRadius={68}
                      paddingAngle={3}
                    >
                      {gh.languages.map((lang, idx) => (
                        <Cell key={lang.name} fill={LANG_COLORS[idx % LANG_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                        borderColor: isDark ? '#334155' : '#E2E8F0',
                        borderRadius: '10px',
                        fontSize: '12px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex-1 space-y-2 w-full">
                {gh.languages.map((lang, idx) => (
                  <div key={lang.name} className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-200">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: LANG_COLORS[idx % LANG_COLORS.length] }}
                      />
                      {lang.name}
                    </span>
                    <span className="font-mono font-semibold text-slate-600 dark:text-slate-300">
                      {lang.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* Most Popular Repositories */}
      <Card className="mt-6 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Most Popular Repositories
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Highlight key open-source repositories on your portfolio.
            </p>
          </div>
          <Button size="sm" onClick={openAddRepo}>
            <Plus className="h-4 w-4" />
            Add Repository
          </Button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {(gh.popularRepos || []).map((repo) => (
            <div
              key={repo.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <a
                    href={repo.url || gh.profileUrl || '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-sm font-bold text-blue-600 hover:underline dark:text-blue-400"
                  >
                    {repo.name}
                  </a>
                  <Badge tone="slate">{repo.language}</Badge>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {repo.description}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-200/70 pt-3 text-xs text-slate-500 dark:border-slate-700/60">
                <div className="flex items-center gap-3 font-mono">
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 text-amber-500" />
                    {repo.stars}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="h-3.5 w-3.5" />
                    {repo.forks}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEditRepo(repo)}
                    className="rounded p-1 hover:bg-white hover:text-blue-600 dark:hover:bg-slate-800"
                    aria-label="Edit repository"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteRepoTarget(repo)}
                    className="rounded p-1 hover:bg-white hover:text-rose-600 dark:hover:bg-slate-800"
                    aria-label="Delete repository"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Modal
        isOpen={repoModalOpen}
        onClose={() => setRepoModalOpen(false)}
        title={editingRepo ? 'Edit Repository' : 'Add Popular Repository'}
        maxWidth="max-w-md"
      >
        <form onSubmit={saveRepo} className="space-y-4">
          <FormField label="Repository Name" required>
            <input
              type="text"
              value={repoForm.name}
              onChange={(e) => setRepoForm({ ...repoForm, name: e.target.value })}
              placeholder="traceflow-apm"
              className={inputClassName}
            />
          </FormField>
          <FormField label="Description">
            <textarea
              rows={2}
              value={repoForm.description}
              onChange={(e) => setRepoForm({ ...repoForm, description: e.target.value })}
              className={inputClassName}
            />
          </FormField>
          <div className="grid grid-cols-3 gap-3">
            <FormField label="Language">
              <input
                type="text"
                value={repoForm.language}
                onChange={(e) => setRepoForm({ ...repoForm, language: e.target.value })}
                className={inputClassName}
              />
            </FormField>
            <FormField label="Stars">
              <input
                type="number"
                min="0"
                value={repoForm.stars}
                onChange={(e) => setRepoForm({ ...repoForm, stars: e.target.value })}
                className={inputClassName}
              />
            </FormField>
            <FormField label="Forks">
              <input
                type="number"
                min="0"
                value={repoForm.forks}
                onChange={(e) => setRepoForm({ ...repoForm, forks: e.target.value })}
                className={inputClassName}
              />
            </FormField>
          </div>
          <FormField label="Repository URL">
            <input
              type="url"
              value={repoForm.url}
              onChange={(e) => setRepoForm({ ...repoForm, url: e.target.value })}
              placeholder="https://github.com/user/repo"
              className={inputClassName}
            />
          </FormField>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setRepoModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">{editingRepo ? 'Save' : 'Add Repository'}</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteRepoTarget)}
        onClose={() => setDeleteRepoTarget(null)}
        title="Remove Repository"
        message={`Remove "${deleteRepoTarget?.name}" from your popular repositories list?`}
        confirmLabel="Remove"
        onConfirm={() => {
          const nextRepos = (gh.popularRepos || []).filter((r) => r.id !== deleteRepoTarget.id);
          updateGithubProfile(currentUser.id, { popularRepos: nextRepos });
          toast.success(`Removed "${deleteRepoTarget.name}"`);
        }}
      />
    </StudentShell>
  );
}
