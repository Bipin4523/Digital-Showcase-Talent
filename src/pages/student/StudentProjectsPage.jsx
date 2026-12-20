import { useState } from 'react';
import { Plus, Edit2, Trash2, FolderGit2, Github, ExternalLink, Upload, Image as ImageIcon } from 'lucide-react';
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
import { generateProjectThumbnail, readFileAsDataUrl } from '../../utils/formatters';
import { isValidUrl } from '../../utils/validators';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const STATUS_OPTIONS = ['Completed', 'In Progress', 'Featured'];

const EMPTY_FORM = {
  title: '',
  description: '',
  technologiesText: '',
  githubUrl: '',
  liveUrl: '',
  image: '',
  status: 'Completed',
};

export function StudentProjectsPage() {
  useDocumentTitle('Projects');
  const { currentUser } = useAuth();
  const { projects, addProject, updateProject, deleteProject } = useData();
  const { toast } = useToast();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  if (!currentUser) return null;

  const myProjects = projects.filter((p) => p.studentId === currentUser.id);

  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setErrors({});
    setModalOpen(true);
  };

  const openEdit = (proj) => {
    setEditing(proj);
    setForm({
      title: proj.title || '',
      description: proj.description || '',
      technologiesText: (proj.technologies || []).join(', '),
      githubUrl: proj.githubUrl || '',
      liveUrl: proj.liveUrl || '',
      image: proj.image || '',
      status: proj.status || 'Completed',
    });
    setErrors({});
    setModalOpen(true);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const res = await readFileAsDataUrl(file, 1.2);
      setForm((prev) => ({ ...prev, image: res.dataUrl }));
      toast.success('Project image attached!');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.title.trim()) nextErrors.title = 'Project title is required.';
    if (!form.description.trim()) nextErrors.description = 'Description is required.';
    if (!isValidUrl(form.githubUrl)) nextErrors.githubUrl = 'Enter a valid GitHub URL.';
    if (!isValidUrl(form.liveUrl)) nextErrors.liveUrl = 'Enter a valid Live Demo URL.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const technologies = form.technologiesText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      technologies,
      githubUrl: form.githubUrl.trim(),
      liveUrl: form.liveUrl.trim(),
      image:
        form.image ||
        generateProjectThumbnail(form.title.trim(), technologies[0] || 'Software', myProjects.length),
      status: form.status,
    };

    if (editing) {
      const res = updateProject(editing.id, payload);
      if (res.ok) {
        toast.success(`Updated project "${payload.title}"`);
        setModalOpen(false);
      }
    } else {
      const res = addProject(currentUser.id, payload);
      if (res.ok) {
        toast.success(`Added project "${payload.title}"`);
        setModalOpen(false);
      }
    }
  };

  return (
    <StudentShell
      title="Projects"
      subtitle="Showcase technical builds with repository links, live demos, stack tags, and status."
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          You have <span className="font-mono font-bold text-slate-900 dark:text-white">{myProjects.length}</span>{' '}
          showcased projects
        </p>
        <Button size="sm" onClick={openAdd}>
          <Plus className="h-4 w-4" />
          Add Project
        </Button>
      </div>

      {myProjects.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            icon={FolderGit2}
            title="No projects added yet"
            description="Add capstone builds, open-source packages, or hackathon prototypes to show proof of your engineering work."
            actionLabel="Create First Project"
            onAction={openAdd}
          />
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {myProjects.map((proj) => (
            <Card key={proj.id} hover padding="p-0" className="flex flex-col overflow-hidden">
              <div className="relative h-44 w-full overflow-hidden border-b border-slate-100 bg-slate-900 dark:border-slate-800">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute top-3 right-3">
                  <Badge
                    tone={
                      proj.status === 'Featured'
                        ? 'violet'
                        : proj.status === 'In Progress'
                        ? 'amber'
                        : 'emerald'
                    }
                  >
                    {proj.status}
                  </Badge>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {proj.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {proj.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {(proj.technologies || []).map((tech) => (
                      <Badge key={tech} tone="slate">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <div className="flex items-center gap-3 text-xs font-semibold">
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-slate-700 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
                      >
                        <Github className="h-3.5 w-3.5" />
                        Repository
                      </a>
                    )}
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-blue-600 hover:underline dark:text-blue-400"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Button size="xs" variant="outline" onClick={() => openEdit(proj)}>
                      <Edit2 className="h-3.5 w-3.5" />
                      Edit
                    </Button>
                    <Button
                      size="xs"
                      variant="ghost"
                      className="text-rose-600 hover:bg-rose-50 hover:text-rose-700 dark:text-rose-400 dark:hover:bg-rose-950/40"
                      onClick={() => setDeleteTarget(proj)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Project Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Project' : 'Add New Project'}
        subtitle="Add repository details, stack, and visual cover"
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <FormField label="Project Title" required error={errors.title} className="sm:col-span-2">
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="TraceFlow APM"
                className={inputClassName}
              />
            </FormField>

            <FormField label="Status">
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className={inputClassName}
              >
                {STATUS_OPTIONS.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </FormField>
          </div>

          <FormField label="Description" required error={errors.description}>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="What problem does it solve, how did you architect it, and what metrics did it achieve?"
              className={inputClassName}
            />
          </FormField>

          <FormField
            label="Technologies Used"
            hint="Comma-separated (e.g., React.js, Node.js, PostgreSQL, Docker)"
          >
            <input
              type="text"
              value={form.technologiesText}
              onChange={(e) => setForm({ ...form, technologiesText: e.target.value })}
              placeholder="React.js, TypeScript, FastAPI, Docker"
              className={inputClassName}
            />
          </FormField>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label="GitHub Repository URL" error={errors.githubUrl}>
              <input
                type="url"
                value={form.githubUrl}
                onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                placeholder="https://github.com/user/repo"
                className={inputClassName}
              />
            </FormField>

            <FormField label="Live Demo URL" error={errors.liveUrl}>
              <input
                type="url"
                value={form.liveUrl}
                onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                placeholder="https://your-demo.vercel.app"
                className={inputClassName}
              />
            </FormField>
          </div>

          <FormField label="Project Cover Image" hint="Upload local image (up to 1.2 MB) or leave blank to auto-generate a clean preview card.">
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                <Upload className="h-4 w-4" />
                Upload Image
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
              {form.image && (
                <button
                  type="button"
                  onClick={() => setForm({ ...form, image: '' })}
                  className="text-xs font-medium text-rose-600 hover:underline"
                >
                  Remove custom image
                </button>
              )}
              {!form.image && (
                <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                  <ImageIcon className="h-3.5 w-3.5" />
                  Auto-generated SVG card if empty
                </span>
              )}
            </div>
          </FormField>

          <div className="flex justify-end gap-2.5 pt-2">
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">{editing ? 'Save Changes' : 'Publish Project'}</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete Project"
        message={`Are you sure you want to delete "${deleteTarget?.title}"?`}
        confirmLabel="Delete Project"
        onConfirm={() => {
          deleteProject(deleteTarget.id);
          toast.success(`Deleted "${deleteTarget.title}"`);
        }}
      />
    </StudentShell>
  );
}
