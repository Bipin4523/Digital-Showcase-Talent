import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, ExternalLink, RotateCcw, Download, Save, Shield } from 'lucide-react';
import { StudentShell } from '../../components/student/StudentShell';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { ConfirmDialog } from '../../components/common/Modal';
import { FormField } from '../../components/common/FormField';
import { ThemeToggle } from '../../components/common/ThemeToggle';
import { DEFAULT_VISIBILITY } from '../../data/mockStudents';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import { slugify } from '../../utils/formatters';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const VISIBILITY_CONTROLS = [
  { key: 'email', label: 'Email Address', desc: 'Show contact email on your public profile' },
  { key: 'phone', label: 'Phone Number', desc: 'Display phone number publicly (off by default)' },
  { key: 'academics', label: 'Academic Details', desc: 'Show college, degree, branch, and semester' },
  { key: 'cgpa', label: 'Current CGPA', desc: 'Display CGPA alongside your academic info' },
  { key: 'skills', label: 'Technical Skills', desc: 'Show categorized skill badges' },
  { key: 'projects', label: 'Projects Showcase', desc: 'Show project cards and demo links' },
  { key: 'certifications', label: 'Certifications', desc: 'Display credential cards and verification links' },
  { key: 'codingProfiles', label: 'Coding Achievements', desc: 'Display LeetCode, Codeforces, CodeChef, HackerRank & GfG' },
  { key: 'github', label: 'GitHub Statistics', desc: 'Display GitHub stats, languages, and pinned repos' },
  { key: 'achievements', label: 'Achievements & Internships', desc: 'Display internships, hackathons, and publications' },
  { key: 'resume', label: 'Resume Download', desc: 'Allow visitors and recruiters to download your resume' },
];

export function StudentSettingsPage() {
  useDocumentTitle('Settings');
  const { currentUser } = useAuth();
  const { students, projects, certifications, updateStudent, resetAllDemoData } = useData();
  const { isDark } = useTheme();
  const { toast } = useToast();

  const [slugInput, setSlugInput] = useState(currentUser?.slug || '');
  const [resetOpen, setResetOpen] = useState(false);

  if (!currentUser) return null;

  const visibility = { ...DEFAULT_VISIBILITY, ...(currentUser.visibility || {}) };

  const toggleVisibility = (key) => {
    const updated = { ...visibility, [key]: !visibility[key] };
    updateStudent(currentUser.id, { visibility: updated });
    toast.success(
      `Public visibility updated: ${key} is now ${updated[key] ? 'visible' : 'hidden'}.`
    );
  };

  const handleSaveSlug = (e) => {
    e.preventDefault();
    const cleaned = slugify(slugInput);
    if (!cleaned || cleaned.length < 3) {
      toast.error('Public URL slug must be at least 3 characters.');
      return;
    }
    const taken = students.some((s) => s.id !== currentUser.id && s.slug === cleaned);
    if (taken) {
      toast.error('That public URL slug is already used by another student.');
      return;
    }
    setSlugInput(cleaned);
    updateStudent(currentUser.id, { slug: cleaned }, `Updated public profile URL to /student/${cleaned}`);
    toast.success(`Public profile URL updated to /student/${cleaned}`);
  };

  const handleExportJson = () => {
    const payload = {
      profile: currentUser,
      projects: projects.filter((p) => p.studentId === currentUser.id),
      certifications: certifications.filter((c) => c.studentId === currentUser.id),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentUser.slug}-digital-showcase.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Exported your Digital Showcase JSON backup!');
  };

  return (
    <StudentShell
      title="Profile & Privacy Settings"
      subtitle="Control what appears on your public showcase URL, customize your handle, and manage demo data."
    >
      <div className="space-y-6">
        {/* Public URL Slug */}
        <Card className="p-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Public Portfolio URL
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Customize your shareable public showcase handle.
          </p>
          <form onSubmit={handleSaveSlug} className="mt-4 flex flex-wrap items-end gap-3">
            <FormField label="Portfolio Slug" className="min-w-[260px] flex-1">
              <div className="flex items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-900">
                <span className="border-r border-slate-200 px-3 py-2.5 font-mono text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                  /student/
                </span>
                <input
                  type="text"
                  value={slugInput}
                  onChange={(e) => setSlugInput(e.target.value)}
                  className="w-full bg-white px-3 py-2.5 font-mono text-sm text-slate-900 focus:outline-none dark:bg-slate-950 dark:text-white"
                />
              </div>
            </FormField>
            <Button type="submit" size="md">
              <Save className="h-4 w-4" />
              Save URL
            </Button>
            <Link to={`/student/${currentUser.slug}`}>
              <Button variant="outline" size="md">
                <ExternalLink className="h-4 w-4" />
                Preview Public Page
              </Button>
            </Link>
          </form>
        </Card>

        {/* Public Visibility Controls */}
        <Card className="p-6">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4 dark:border-slate-800">
            <Shield className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Public Profile Visibility Controls
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Toggle which sections are visible to anyone visiting <code>/student/{currentUser.slug}</code>.
              </p>
            </div>
          </div>

          <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
            {VISIBILITY_CONTROLS.map((ctrl) => {
              const enabled = Boolean(visibility[ctrl.key]);
              return (
                <div key={ctrl.key} className="flex items-center justify-between gap-4 py-3.5">
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {ctrl.label}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{ctrl.desc}</p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={enabled}
                    onClick={() => toggleVisibility(ctrl.key)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                      enabled
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'border-slate-200 bg-slate-100 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {enabled ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                    {enabled ? 'Public' : 'Hidden'}
                  </button>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Appearance & Data Portability */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card className="p-6">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Appearance</h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Current theme: <strong>{isDark ? 'Dark Mode' : 'Light Mode'}</strong>
            </p>
            <div className="mt-4 flex items-center gap-3">
              <ThemeToggle />
              <span className="text-xs text-slate-600 dark:text-slate-300">
                Click to switch between Light and Dark themes
              </span>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Prototype Data Management
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Export your profile backup or reset all localStorage prototype records to default.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <Button size="sm" variant="outline" onClick={handleExportJson}>
                <Download className="h-4 w-4" />
                Export JSON
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="border-rose-200 text-rose-600 hover:bg-rose-50 dark:border-rose-900 dark:text-rose-400"
                onClick={() => setResetOpen(true)}
              >
                <RotateCcw className="h-4 w-4" />
                Reset Demo Data
              </Button>
            </div>
          </Card>
        </div>
      </div>

      <ConfirmDialog
        isOpen={resetOpen}
        onClose={() => setResetOpen(false)}
        title="Reset Prototype Data?"
        message="This will restore all sample students, projects, certifications, and recruiter records in browser localStorage back to their initial defaults."
        confirmLabel="Reset Everything"
        onConfirm={() => {
          resetAllDemoData();
        }}
      />
    </StudentShell>
  );
}
