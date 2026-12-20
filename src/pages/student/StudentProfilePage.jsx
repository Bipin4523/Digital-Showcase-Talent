import { useState } from 'react';
import { Edit3, Save, X, Upload, Globe, Linkedin, Mail, Phone, MapPin, RefreshCw } from 'lucide-react';
import { StudentShell } from '../../components/student/StudentShell';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { FormField, inputClassName } from '../../components/common/FormField';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { generateAvatarDataUri, readFileAsDataUrl } from '../../utils/formatters';
import { isValidEmail, isValidUrl } from '../../utils/validators';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function StudentProfilePage() {
  useDocumentTitle('My Profile');
  const { currentUser } = useAuth();
  const { updateStudent } = useData();
  const { toast } = useToast();

  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(null);
  const [errors, setErrors] = useState({});

  if (!currentUser) return null;

  const startEdit = () => {
    setForm({
      avatar: currentUser.avatar || '',
      fullName: currentUser.fullName || '',
      email: currentUser.email || '',
      phone: currentUser.phone || '',
      college: currentUser.college || '',
      branch: currentUser.branch || '',
      graduationYear: currentUser.graduationYear || 2026,
      location: currentUser.location || '',
      headline: currentUser.headline || '',
      bio: currentUser.bio || '',
      linkedinUrl: currentUser.linkedinUrl || '',
      portfolioUrl: currentUser.portfolioUrl || '',
    });
    setErrors({});
    setIsEditing(true);
  };

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const res = await readFileAsDataUrl(file, 1.2);
      setForm((prev) => ({ ...prev, avatar: res.dataUrl }));
      toast.success('Profile picture loaded! Click Save Changes to persist.');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!isValidEmail(form.email)) nextErrors.email = 'Valid email is required.';
    if (!form.college.trim()) nextErrors.college = 'College name is required.';
    if (!form.branch.trim()) nextErrors.branch = 'Department / branch is required.';
    if (!isValidUrl(form.linkedinUrl)) nextErrors.linkedinUrl = 'Enter a valid https:// LinkedIn URL.';
    if (!isValidUrl(form.portfolioUrl)) nextErrors.portfolioUrl = 'Enter a valid https:// Portfolio URL.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      toast.error('Please fix the highlighted fields.');
      return;
    }

    const res = updateStudent(
      currentUser.id,
      {
        ...form,
        graduationYear: Number(form.graduationYear),
      },
      'Updated personal profile information'
    );

    if (res.ok) {
      setIsEditing(false);
      toast.success('Personal information saved!');
    }
  };

  const display = isEditing && form ? form : currentUser;

  return (
    <StudentShell
      title="My Profile"
      subtitle="Manage your personal information, headline, bio, and external links."
    >
      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
          <div className="flex items-center gap-4">
            <img
              src={display.avatar}
              alt={display.fullName}
              className="h-20 w-20 rounded-2xl border border-slate-200 object-cover dark:border-slate-700"
            />
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {display.fullName}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {display.headline || `${display.branch} • ${display.college}`}
              </p>
              {isEditing && (
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    <Upload className="h-3.5 w-3.5" />
                    Upload Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarUpload}
                      className="hidden"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        avatar: generateAvatarDataUri(prev.fullName, Math.floor(Math.random() * 8)),
                      }))
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Generate Avatar
                  </button>
                </div>
              )}
            </div>
          </div>

          {!isEditing ? (
            <Button onClick={startEdit} variant="primary" size="sm">
              <Edit3 className="h-4 w-4" />
              Edit Personal Info
            </Button>
          ) : (
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setIsEditing(false)}>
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
              <FormField label="Full Name" required error={errors.fullName}>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className={inputClassName}
                />
              </FormField>
              <FormField label="Email" required error={errors.email}>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={inputClassName}
                />
              </FormField>
              <FormField label="Phone Number">
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className={inputClassName}
                />
              </FormField>
              <FormField label="Location">
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="Hyderabad, India"
                  className={inputClassName}
                />
              </FormField>
              <FormField label="College" required error={errors.college}>
                <input
                  type="text"
                  value={form.college}
                  onChange={(e) => setForm({ ...form, college: e.target.value })}
                  className={inputClassName}
                />
              </FormField>
              <FormField label="Department / Branch" required error={errors.branch}>
                <input
                  type="text"
                  value={form.branch}
                  onChange={(e) => setForm({ ...form, branch: e.target.value })}
                  className={inputClassName}
                />
              </FormField>
              <FormField label="Graduation Year">
                <select
                  value={form.graduationYear}
                  onChange={(e) => setForm({ ...form, graduationYear: e.target.value })}
                  className={inputClassName}
                >
                  {[2024, 2025, 2026, 2027, 2028, 2029, 2030].map((yr) => (
                    <option key={yr} value={yr}>
                      {yr}
                    </option>
                  ))}
                </select>
              </FormField>
              <FormField label="Professional Headline">
                <input
                  type="text"
                  value={form.headline}
                  onChange={(e) => setForm({ ...form, headline: e.target.value })}
                  placeholder="Full-Stack Developer & Systems Builder"
                  className={inputClassName}
                />
              </FormField>
              <FormField label="LinkedIn URL" error={errors.linkedinUrl}>
                <input
                  type="url"
                  value={form.linkedinUrl}
                  onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
                  placeholder="https://linkedin.com/in/username"
                  className={inputClassName}
                />
              </FormField>
              <FormField label="Portfolio URL" error={errors.portfolioUrl}>
                <input
                  type="url"
                  value={form.portfolioUrl}
                  onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
                  placeholder="https://yourdomain.dev"
                  className={inputClassName}
                />
              </FormField>
            </div>

            <FormField label="Short Bio" hint="Shown prominently on your public profile header.">
              <textarea
                rows={4}
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                placeholder="Write a concise summary of your technical strengths, interests, and experience..."
                className={inputClassName}
              />
            </FormField>
          </form>
        ) : (
          <div className="mt-6 space-y-6">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Short Bio
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {currentUser.bio || 'No bio added yet. Click "Edit Personal Info" to introduce yourself.'}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { label: 'Email', value: currentUser.email, icon: Mail },
                { label: 'Phone Number', value: currentUser.phone || 'Not provided', icon: Phone },
                { label: 'Location', value: currentUser.location || 'Not provided', icon: MapPin },
                { label: 'College', value: currentUser.college },
                { label: 'Department', value: currentUser.branch },
                { label: 'Graduation Year', value: currentUser.graduationYear },
              ].map((field) => {
                const Icon = field.icon;
                return (
                  <div
                    key={field.label}
                    className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {field.label}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                      {Icon && <Icon className="h-3.5 w-3.5 text-slate-400 shrink-0" />}
                      <span className="truncate">{field.value}</span>
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
              {currentUser.linkedinUrl ? (
                <a
                  href={currentUser.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-600 dark:border-slate-700 dark:text-slate-200"
                >
                  <Linkedin className="h-4 w-4 text-blue-600" />
                  LinkedIn Profile
                </a>
              ) : (
                <span className="text-xs text-slate-400">No LinkedIn URL linked</span>
              )}
              {currentUser.portfolioUrl ? (
                <a
                  href={currentUser.portfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-600 dark:border-slate-700 dark:text-slate-200"
                >
                  <Globe className="h-4 w-4 text-violet-600" />
                  Personal Website
                </a>
              ) : (
                <span className="text-xs text-slate-400">No Portfolio URL linked</span>
              )}
            </div>
          </div>
        )}
      </Card>
    </StudentShell>
  );
}
