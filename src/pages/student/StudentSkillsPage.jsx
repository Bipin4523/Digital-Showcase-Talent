import { useState } from 'react';
import { Plus, Edit2, Trash2, Wrench } from 'lucide-react';
import { StudentShell } from '../../components/student/StudentShell';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Modal, ConfirmDialog } from '../../components/common/Modal';
import { EmptyState } from '../../components/common/EmptyState';
import { FormField, inputClassName } from '../../components/common/FormField';
import { SKILL_CATEGORIES } from '../../data/mockStudents';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

const LEVEL_TONE = {
  Expert: 'violet',
  Advanced: 'blue',
  Intermediate: 'emerald',
  Beginner: 'slate',
};

export function StudentSkillsPage() {
  useDocumentTitle('Technical Skills');
  const { currentUser } = useAuth();
  const { addSkill, updateSkill, deleteSkill } = useData();
  const { toast } = useToast();

  const [activeCategory, setActiveCategory] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState({
    name: '',
    category: SKILL_CATEGORIES[0],
    level: 'Intermediate',
  });
  const [error, setError] = useState('');

  if (!currentUser) return null;

  const skills = currentUser.skills || [];
  const filteredSkills =
    activeCategory === 'All' ? skills : skills.filter((s) => s.category === activeCategory);

  const openAdd = (defaultCategory = SKILL_CATEGORIES[0]) => {
    setEditingSkill(null);
    setForm({ name: '', category: defaultCategory, level: 'Intermediate' });
    setError('');
    setModalOpen(true);
  };

  const openEdit = (skill) => {
    setEditingSkill(skill);
    setForm({ name: skill.name, category: skill.category, level: skill.level || 'Intermediate' });
    setError('');
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Skill name is required.');
      return;
    }
    if (editingSkill) {
      updateSkill(currentUser.id, editingSkill.id, {
        name: form.name.trim(),
        category: form.category,
        level: form.level,
      });
      toast.success(`Updated skill "${form.name.trim()}"`);
    } else {
      addSkill(currentUser.id, {
        name: form.name.trim(),
        category: form.category,
        level: form.level,
      });
      toast.success(`Added skill "${form.name.trim()}"`);
    }
    setModalOpen(false);
  };

  return (
    <StudentShell
      title="Technical Skills"
      subtitle="Organize your programming languages, frameworks, databases, and developer tools."
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {['All', ...SKILL_CATEGORIES].map((cat) => {
            const count =
              cat === 'All' ? skills.length : skills.filter((s) => s.category === cat).length;
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        <Button
          size="sm"
          onClick={() =>
            openAdd(activeCategory === 'All' ? SKILL_CATEGORIES[0] : activeCategory)
          }
        >
          <Plus className="h-4 w-4" />
          Add Skill
        </Button>
      </div>

      {filteredSkills.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            icon={Wrench}
            title="No skills in this category yet"
            description="Add technical skills to improve recruiter search matching and profile completion."
            actionLabel="Add Technical Skill"
            onAction={() =>
              openAdd(activeCategory === 'All' ? SKILL_CATEGORIES[0] : activeCategory)
            }
          />
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          {(activeCategory === 'All' ? SKILL_CATEGORIES : [activeCategory]).map((category) => {
            const catSkills = filteredSkills.filter((s) => s.category === category);
            if (catSkills.length === 0) return null;
            return (
              <Card key={category} className="p-5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white">{category}</h2>
                  <span className="font-mono text-xs text-slate-400">{catSkills.length} skills</span>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {catSkills.map((sk) => (
                    <div
                      key={sk.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-800/40"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                          {sk.name}
                        </p>
                        <Badge tone={LEVEL_TONE[sk.level] || 'slate'} className="mt-1">
                          {sk.level || 'Intermediate'}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEdit(sk)}
                          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white hover:text-blue-600 dark:hover:bg-slate-800 dark:hover:text-blue-400"
                          aria-label={`Edit ${sk.name}`}
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(sk)}
                          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white hover:text-rose-600 dark:hover:bg-slate-800 dark:hover:text-rose-400"
                          aria-label={`Delete ${sk.name}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Add/Edit Skill Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingSkill ? 'Edit Technical Skill' : 'Add Technical Skill'}
        maxWidth="max-w-md"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <FormField label="Skill Name" required error={error}>
            <input
              type="text"
              value={form.name}
              onChange={(e) => {
                setForm({ ...form, name: e.target.value });
                setError('');
              }}
              placeholder="e.g., React.js, PostgreSQL, Docker"
              className={inputClassName}
              autoFocus
            />
          </FormField>

          <FormField label="Category" required>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className={inputClassName}
            >
              {SKILL_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label="Proficiency Level">
            <select
              value={form.level}
              onChange={(e) => setForm({ ...form, level: e.target.value })}
              className={inputClassName}
            >
              {LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </FormField>

          <div className="flex justify-end gap-2.5 pt-2">
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">{editingSkill ? 'Save Skill' : 'Add Skill'}</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete Technical Skill"
        message={`Remove "${deleteTarget?.name}" from your technical skills?`}
        confirmLabel="Delete Skill"
        onConfirm={() => {
          deleteSkill(currentUser.id, deleteTarget.id);
          toast.success(`Removed "${deleteTarget.name}"`);
        }}
      />
    </StudentShell>
  );
}
