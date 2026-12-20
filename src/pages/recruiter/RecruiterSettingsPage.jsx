import { useState } from 'react';
import { Save, RotateCcw } from 'lucide-react';
import { RecruiterShell } from '../../components/recruiter/RecruiterShell';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { ConfirmDialog } from '../../components/common/Modal';
import { ThemeToggle } from '../../components/common/ThemeToggle';
import { FormField, inputClassName } from '../../components/common/FormField';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function RecruiterSettingsPage() {
  useDocumentTitle('Recruiter Settings');
  const { currentUser } = useAuth();
  const { updateRecruiter, resetAllDemoData } = useData();
  const { isDark } = useTheme();
  const { toast } = useToast();

  const [form, setForm] = useState({
    name: currentUser?.name || '',
    company: currentUser?.company || '',
    email: currentUser?.email || '',
    designation: currentUser?.designation || '',
    location: currentUser?.location || '',
  });
  const [resetOpen, setResetOpen] = useState(false);

  if (!currentUser) return null;

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.company.trim()) {
      toast.error('Recruiter name and company are required.');
      return;
    }
    updateRecruiter(currentUser.id, {
      name: form.name.trim(),
      company: form.company.trim(),
      email: form.email.trim(),
      designation: form.designation.trim(),
      location: form.location.trim(),
    });
    toast.success('Recruiter organization profile updated!');
  };

  return (
    <RecruiterShell
      title="Recruiter Settings"
      subtitle="Update organization details, appearance, and prototype storage."
    >
      <div className="space-y-6">
        <Card className="p-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Recruiter &amp; Company Profile
          </h2>
          <form onSubmit={handleSave} className="mt-4 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Recruiter Name" required>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClassName}
                />
              </FormField>
              <FormField label="Company Name" required>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className={inputClassName}
                />
              </FormField>
              <FormField label="Official Work Email">
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={inputClassName}
                />
              </FormField>
              <FormField label="Designation">
                <input
                  type="text"
                  value={form.designation}
                  onChange={(e) => setForm({ ...form, designation: e.target.value })}
                  className={inputClassName}
                />
              </FormField>
              <FormField label="Office Location">
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className={inputClassName}
                />
              </FormField>
            </div>
            <Button type="submit" variant="secondary" size="sm">
              <Save className="h-4 w-4" />
              Save Recruiter Profile
            </Button>
          </form>
        </Card>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card className="p-6">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Theme Mode</h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Active theme: <strong>{isDark ? 'Dark Mode' : 'Light Mode'}</strong>
            </p>
            <div className="mt-4 flex items-center gap-3">
              <ThemeToggle />
              <span className="text-xs text-slate-600 dark:text-slate-300">
                Toggle Light / Dark appearance
              </span>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Reset Prototype Storage
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Restore default sample students, projects, certifications, and shortlists.
            </p>
            <Button
              size="sm"
              variant="outline"
              className="mt-4 border-rose-200 text-rose-600 hover:bg-rose-50 dark:border-rose-900 dark:text-rose-400"
              onClick={() => setResetOpen(true)}
            >
              <RotateCcw className="h-4 w-4" />
              Reset Demo Data
            </Button>
          </Card>
        </div>
      </div>

      <ConfirmDialog
        isOpen={resetOpen}
        onClose={() => setResetOpen(false)}
        title="Reset Demo Data?"
        message="This resets all sample students, shortlists, and notes stored in localStorage back to initial defaults."
        confirmLabel="Reset Everything"
        onConfirm={() => resetAllDemoData()}
      />
    </RecruiterShell>
  );
}
