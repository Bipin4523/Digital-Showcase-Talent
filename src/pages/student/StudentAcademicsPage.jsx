import { useState } from 'react';
import { Edit3, Save, X, Plus, Trash2, GraduationCap } from 'lucide-react';
import { StudentShell } from '../../components/student/StudentShell';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { FormField, inputClassName } from '../../components/common/FormField';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { validateCgpa } from '../../utils/validators';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function StudentAcademicsPage() {
  useDocumentTitle('Academic Details');
  const { currentUser } = useAuth();
  const { updateStudent } = useData();
  const { toast } = useToast();

  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(null);
  const [newItem, setNewItem] = useState('');
  const [errors, setErrors] = useState({});

  if (!currentUser) return null;

  const startEdit = () => {
    setForm({
      college: currentUser.college || '',
      degree: currentUser.degree || 'B.Tech',
      branch: currentUser.branch || '',
      cgpa: currentUser.cgpa ?? '',
      graduationYear: currentUser.graduationYear || 2026,
      semester: currentUser.semester || '6th Semester',
      academicAchievements: [...(currentUser.academicAchievements || [])],
    });
    setErrors({});
    setIsEditing(true);
  };

  const handleAddHighlight = () => {
    if (!newItem.trim()) return;
    setForm((prev) => ({
      ...prev,
      academicAchievements: [...prev.academicAchievements, newItem.trim()],
    }));
    setNewItem('');
  };

  const handleRemoveHighlight = (index) => {
    setForm((prev) => ({
      ...prev,
      academicAchievements: prev.academicAchievements.filter((_, i) => i !== index),
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.college.trim()) nextErrors.college = 'College name is required.';
    if (!form.degree.trim()) nextErrors.degree = 'Degree is required.';
    if (!form.branch.trim()) nextErrors.branch = 'Branch is required.';
    const cgpaErr = validateCgpa(form.cgpa);
    if (cgpaErr) nextErrors.cgpa = cgpaErr;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const res = updateStudent(
      currentUser.id,
      {
        ...form,
        cgpa: Number(Number(form.cgpa).toFixed(2)),
        graduationYear: Number(form.graduationYear),
      },
      'Updated academic details & CGPA'
    );

    if (res.ok) {
      setIsEditing(false);
      toast.success('Academic details updated!');
    }
  };

  return (
    <StudentShell
      title="Academic Details"
      subtitle="Keep your university degree, CGPA, current semester, and academic honors up to date."
    >
      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                University &amp; Academic Record
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Used by recruiters to filter candidates by degree, branch, and CGPA.
              </p>
            </div>
          </div>

          {!isEditing ? (
            <Button size="sm" onClick={startEdit}>
              <Edit3 className="h-4 w-4" />
              Edit Academics
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => setIsEditing(false)}>
                <X className="h-4 w-4" />
                Cancel
              </Button>
              <Button size="sm" onClick={handleSave}>
                <Save className="h-4 w-4" />
                Save Changes
              </Button>
            </div>
          )}
        </div>

        {isEditing && form ? (
          <form onSubmit={handleSave} className="mt-6 space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="College Name" required error={errors.college}>
                <input
                  type="text"
                  value={form.college}
                  onChange={(e) => setForm({ ...form, college: e.target.value })}
                  className={inputClassName}
                />
              </FormField>

              <FormField label="Degree" required error={errors.degree}>
                <select
                  value={form.degree}
                  onChange={(e) => setForm({ ...form, degree: e.target.value })}
                  className={inputClassName}
                >
                  {['B.Tech', 'B.E.', 'B.Sc', 'BCA', 'M.Tech', 'MCA', 'M.Sc'].map((deg) => (
                    <option key={deg} value={deg}>
                      {deg}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField label="Branch" required error={errors.branch}>
                <input
                  type="text"
                  value={form.branch}
                  onChange={(e) => setForm({ ...form, branch: e.target.value })}
                  className={inputClassName}
                />
              </FormField>

              <FormField label="Current CGPA (Out of 10.0)" required error={errors.cgpa}>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="10"
                  value={form.cgpa}
                  onChange={(e) => setForm({ ...form, cgpa: e.target.value })}
                  className={inputClassName}
                />
              </FormField>

              <FormField label="Graduation Year">
                <select
                  value={form.graduationYear}
                  onChange={(e) => setForm({ ...form, graduationYear: e.target.value })}
                  className={inputClassName}
                >
                  {[2024, 2025, 2026, 2027, 2028, 2029, 2030].map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField label="Current Semester">
                <select
                  value={form.semester}
                  onChange={(e) => setForm({ ...form, semester: e.target.value })}
                  className={inputClassName}
                >
                  {[
                    '1st Semester',
                    '2nd Semester',
                    '3rd Semester',
                    '4th Semester',
                    '5th Semester',
                    '6th Semester',
                    '7th Semester',
                    '8th Semester',
                    'Graduated',
                  ].map((sem) => (
                    <option key={sem} value={sem}>
                      {sem}
                    </option>
                  ))}
                </select>
              </FormField>
            </div>

            {/* Academic Achievements Editor */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Academic Achievements &amp; Honors
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  type="text"
                  value={newItem}
                  onChange={(e) => setNewItem(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddHighlight();
                    }
                  }}
                  placeholder="e.g., Dean's Merit List 2025 or Teaching Assistant"
                  className={inputClassName}
                />
                <Button type="button" variant="outline" onClick={handleAddHighlight}>
                  <Plus className="h-4 w-4" />
                  Add
                </Button>
              </div>
              <div className="mt-3 space-y-2">
                {form.academicAchievements.map((ach, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  >
                    <span className="text-slate-800 dark:text-slate-200">{ach}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveHighlight(idx)}
                      className="text-rose-500 hover:text-rose-600"
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </form>
        ) : (
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { label: 'College Name', value: currentUser.college },
                { label: 'Degree', value: currentUser.degree || 'B.Tech' },
                { label: 'Branch', value: currentUser.branch },
                {
                  label: 'Current CGPA',
                  value:
                    currentUser.cgpa !== '' && currentUser.cgpa !== undefined
                      ? `${Number(currentUser.cgpa).toFixed(2)} / 10.0`
                      : 'Not entered',
                },
                { label: 'Graduation Year', value: currentUser.graduationYear },
                { label: 'Semester', value: currentUser.semester || 'Not specified' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                Academic Achievements
              </h3>
              {(currentUser.academicAchievements || []).length === 0 ? (
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  No academic honors added yet. Click Edit Academics to add scholarships, TA roles,
                  or Dean’s List awards.
                </p>
              ) : (
                <div className="mt-3 flex flex-wrap gap-2">
                  {currentUser.academicAchievements.map((item, idx) => (
                    <Badge key={idx} tone="blue" className="px-3 py-1 text-xs">
                      {item}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </Card>
    </StudentShell>
  );
}
