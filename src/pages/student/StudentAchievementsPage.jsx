import { useState } from 'react';
import { Trophy, Plus, Edit2, Trash2, Calendar, Building, ExternalLink } from 'lucide-react';
import { StudentShell } from '../../components/student/StudentShell';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Modal, ConfirmDialog } from '../../components/common/Modal';
import { EmptyState } from '../../components/common/EmptyState';
import { FormField, inputClassName } from '../../components/common/FormField';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { isValidUrl } from '../../utils/validators';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const ACHIEVEMENT_CATEGORIES = [
  'Hackathon participation',
  'Hackathon wins',
  'Competition achievements',
  'Workshops',
  'Internships',
  'Research publications',
  'Other accomplishments',
];

const EMPTY_ACH = {
  title: '',
  category: 'Internships',
  organization: '',
  date: '',
  outcome: '',
  description: '',
  proofUrl: '',
};

const CAT_TONE = {
  Internships: 'blue',
  'Hackathon wins': 'violet',
  'Research publications': 'emerald',
  'Competition achievements': 'amber',
};

export function StudentAchievementsPage() {
  useDocumentTitle('Achievements');
  const { currentUser } = useAuth();
  const { addAchievement, updateAchievement, deleteAchievement } = useData();
  const { toast } = useToast();

  const [filterCat, setFilterCat] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState(EMPTY_ACH);
  const [errors, setErrors] = useState({});

  if (!currentUser) return null;

  const list = currentUser.achievements || [];
  const filtered = filterCat === 'All' ? list : list.filter((a) => a.category === filterCat);

  const openAdd = () => {
    setEditing(null);
    setForm({ ...EMPTY_ACH, category: filterCat === 'All' ? 'Internships' : filterCat });
    setErrors({});
    setModalOpen(true);
  };

  const openEdit = (ach) => {
    setEditing(ach);
    setForm({ ...EMPTY_ACH, ...ach });
    setErrors({});
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.title.trim()) nextErrors.title = 'Title is required.';
    if (!form.organization.trim()) nextErrors.organization = 'Organization or event is required.';
    if (!isValidUrl(form.proofUrl)) nextErrors.proofUrl = 'Enter a valid URL.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const payload = {
      title: form.title.trim(),
      category: form.category,
      organization: form.organization.trim(),
      date: form.date.trim(),
      outcome: form.outcome.trim(),
      description: form.description.trim(),
      proofUrl: form.proofUrl.trim(),
    };

    if (editing) {
      updateAchievement(currentUser.id, editing.id, payload);
      toast.success(`Updated "${payload.title}"`);
    } else {
      addAchievement(currentUser.id, payload);
      toast.success(`Added "${payload.title}"`);
    }
    setModalOpen(false);
  };

  return (
    <StudentShell
      title="Achievements & Experience"
      subtitle="Log internships, hackathon wins, competitions, workshops, and research publications."
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {['All', ...ACHIEVEMENT_CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCat(cat)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                filterCat === cat
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <Button size="sm" onClick={openAdd}>
          <Plus className="h-4 w-4" />
          Add Achievement
        </Button>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            icon={Trophy}
            title="No achievements logged in this category"
            description="Record internships, hackathon awards, research papers, or technical workshops to enrich your portfolio."
            actionLabel="Add Achievement"
            onAction={openAdd}
          />
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {filtered.map((ach) => (
            <Card key={ach.id} hover className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone={CAT_TONE[ach.category] || 'slate'}>{ach.category}</Badge>
                    {ach.date && (
                      <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                        <Calendar className="h-3.5 w-3.5" />
                        {ach.date}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2.5 text-base font-bold text-slate-900 dark:text-white">
                    {ach.title}
                  </h3>
                  <p className="mt-0.5 flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-blue-400">
                    <Building className="h-3.5 w-3.5" />
                    {ach.organization}
                  </p>
                  {ach.outcome && (
                    <p className="mt-2 inline-block rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                      Outcome: {ach.outcome}
                    </p>
                  )}
                  {ach.description && (
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                      {ach.description}
                    </p>
                  )}
                  {ach.proofUrl && (
                    <a
                      href={ach.proofUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
                    >
                      View Reference / Proof
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <Button size="xs" variant="outline" onClick={() => openEdit(ach)}>
                    <Edit2 className="h-3.5 w-3.5" />
                    Edit
                  </Button>
                  <Button
                    size="xs"
                    variant="ghost"
                    className="text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
                    onClick={() => setDeleteTarget(ach)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Achievement' : 'Add Achievement'}
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField label="Category" required>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className={inputClassName}
            >
              {ACHIEVEMENT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label="Title / Role" required error={errors.title}>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g., Software Engineering Intern / Smart India Hackathon Finalist"
              className={inputClassName}
            />
          </FormField>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label="Organization / Event" required error={errors.organization}>
              <input
                type="text"
                value={form.organization}
                onChange={(e) => setForm({ ...form, organization: e.target.value })}
                placeholder="CloudPulse Labs"
                className={inputClassName}
              />
            </FormField>
            <FormField label="Date (YYYY-MM)">
              <input
                type="month"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className={inputClassName}
              />
            </FormField>
          </div>

          <FormField label="Key Outcome / Award / Impact">
            <input
              type="text"
              value={form.outcome}
              onChange={(e) => setForm({ ...form, outcome: e.target.value })}
              placeholder="e.g., 1st Place among 150 teams / Cut latency by 34%"
              className={inputClassName}
            />
          </FormField>

          <FormField label="Description">
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe your contributions and takeaways..."
              className={inputClassName}
            />
          </FormField>

          <FormField label="Proof / Reference URL (Optional)" error={errors.proofUrl}>
            <input
              type="url"
              value={form.proofUrl}
              onChange={(e) => setForm({ ...form, proofUrl: e.target.value })}
              placeholder="https://..."
              className={inputClassName}
            />
          </FormField>

          <div className="flex justify-end gap-2.5 pt-2">
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">{editing ? 'Save Changes' : 'Add Achievement'}</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete Achievement"
        message={`Remove "${deleteTarget?.title}" from your achievements?`}
        confirmLabel="Delete"
        onConfirm={() => {
          deleteAchievement(currentUser.id, deleteTarget.id);
          toast.success(`Removed "${deleteTarget.title}"`);
        }}
      />
    </StudentShell>
  );
}
