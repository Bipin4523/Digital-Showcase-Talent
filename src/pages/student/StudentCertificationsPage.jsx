import { useState } from 'react';
import { Award, Plus, Edit2, Trash2, Upload, ExternalLink, FileText, Eye, Calendar } from 'lucide-react';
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
import { formatFullDate, readFileAsDataUrl } from '../../utils/formatters';
import { isValidUrl } from '../../utils/validators';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const EMPTY_CERT = {
  title: '',
  issuer: '',
  issueDate: '',
  credentialId: '',
  verificationUrl: '',
  fileName: '',
  fileType: 'badge',
  fileDataUrl: null,
};

export function StudentCertificationsPage() {
  useDocumentTitle('Certifications');
  const { currentUser } = useAuth();
  const { certifications, addCertification, updateCertification, deleteCertification } = useData();
  const { toast } = useToast();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [previewCert, setPreviewCert] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState(EMPTY_CERT);
  const [errors, setErrors] = useState({});

  if (!currentUser) return null;

  const myCerts = certifications.filter((c) => c.studentId === currentUser.id);

  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY_CERT);
    setErrors({});
    setModalOpen(true);
  };

  const openEdit = (cert) => {
    setEditing(cert);
    setForm({
      title: cert.title || '',
      issuer: cert.issuer || '',
      issueDate: cert.issueDate || '',
      credentialId: cert.credentialId || '',
      verificationUrl: cert.verificationUrl || '',
      fileName: cert.fileName || '',
      fileType: cert.fileType || 'badge',
      fileDataUrl: cert.fileDataUrl || null,
    });
    setErrors({});
    setModalOpen(true);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const res = await readFileAsDataUrl(file, 1.5);
      const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
      setForm((prev) => ({
        ...prev,
        fileName: res.name,
        fileType: isPdf ? 'pdf' : 'image',
        fileDataUrl: res.dataUrl,
      }));
      toast.success(`Attached "${res.name}"`);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.title.trim()) nextErrors.title = 'Certification name is required.';
    if (!form.issuer.trim()) nextErrors.issuer = 'Issuing organization is required.';
    if (!form.issueDate) nextErrors.issueDate = 'Issue date is required.';
    if (!isValidUrl(form.verificationUrl)) {
      nextErrors.verificationUrl = 'Enter a valid https:// verification URL.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const payload = {
      title: form.title.trim(),
      issuer: form.issuer.trim(),
      issueDate: form.issueDate,
      credentialId: form.credentialId.trim(),
      verificationUrl: form.verificationUrl.trim(),
      fileName: form.fileName,
      fileType: form.fileType,
      fileDataUrl: form.fileDataUrl,
    };

    if (editing) {
      const res = updateCertification(editing.id, payload);
      if (res.ok) {
        toast.success(`Updated certification "${payload.title}"`);
        setModalOpen(false);
      }
    } else {
      const res = addCertification(currentUser.id, payload);
      if (res.ok) {
        toast.success(`Added certification "${payload.title}"`);
        setModalOpen(false);
      }
    }
  };

  return (
    <StudentShell
      title="Certifications"
      subtitle="Upload certificates (image or PDF), credential IDs, and verification links."
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Total Credentials:{' '}
          <span className="font-mono font-bold text-slate-900 dark:text-white">{myCerts.length}</span>
        </p>
        <Button size="sm" onClick={openAdd}>
          <Plus className="h-4 w-4" />
          Add Certification
        </Button>
      </div>

      {myCerts.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            icon={Award}
            title="No certifications added yet"
            description="Showcase cloud, specialization, or university credentials along with uploaded certificate files."
            actionLabel="Add Certification"
            onAction={openAdd}
          />
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {myCerts.map((cert) => (
            <Card key={cert.id} hover className="flex flex-col justify-between p-5">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950/60 dark:text-violet-400">
                    <Award className="h-5 w-5" />
                  </div>
                  <Badge tone={cert.fileDataUrl ? 'emerald' : 'slate'}>
                    {cert.fileType === 'pdf'
                      ? 'PDF Attached'
                      : cert.fileType === 'image'
                      ? 'Image Attached'
                      : 'Credential Card'}
                  </Badge>
                </div>

                <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-blue-600 dark:text-blue-400">
                  {cert.issuer}
                </p>

                <div className="mt-3 space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <p className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    Issued {formatFullDate(cert.issueDate)}
                  </p>
                  {cert.credentialId && (
                    <p className="font-mono text-[11px] text-slate-600 dark:text-slate-300">
                      ID: {cert.credentialId}
                    </p>
                  )}
                  {cert.fileName && (
                    <p className="flex items-center gap-1.5 truncate text-[11px]">
                      <FileText className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{cert.fileName}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <Button size="xs" variant="outline" onClick={() => setPreviewCert(cert)}>
                    <Eye className="h-3.5 w-3.5" />
                    Preview
                  </Button>
                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
                    >
                      Verify
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEdit(cert)}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-blue-600 dark:hover:bg-slate-800"
                    aria-label="Edit certification"
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(cert)}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40"
                    aria-label="Delete certification"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Certification' : 'Add Certification'}
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField label="Certification Title" required error={errors.title}>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="AWS Certified Cloud Practitioner"
              className={inputClassName}
            />
          </FormField>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label="Issuing Organization" required error={errors.issuer}>
              <input
                type="text"
                value={form.issuer}
                onChange={(e) => setForm({ ...form, issuer: e.target.value })}
                placeholder="Amazon Web Services"
                className={inputClassName}
              />
            </FormField>

            <FormField label="Issue Date" required error={errors.issueDate}>
              <input
                type="date"
                value={form.issueDate}
                onChange={(e) => setForm({ ...form, issueDate: e.target.value })}
                className={inputClassName}
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label="Credential ID">
              <input
                type="text"
                value={form.credentialId}
                onChange={(e) => setForm({ ...form, credentialId: e.target.value })}
                placeholder="AWS-CCP-994821"
                className={inputClassName}
              />
            </FormField>

            <FormField label="Verification URL" error={errors.verificationUrl}>
              <input
                type="url"
                value={form.verificationUrl}
                onChange={(e) => setForm({ ...form, verificationUrl: e.target.value })}
                placeholder="https://coursera.org/verify/..."
                className={inputClassName}
              />
            </FormField>
          </div>

          <FormField
            label="Upload Certificate Image or PDF"
            hint="Stored locally in browser storage for preview (max 1.5 MB)."
          >
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                <Upload className="h-4 w-4" />
                Select Image or PDF
                <input
                  type="file"
                  accept="image/*,application/pdf"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
              {form.fileName && (
                <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  {form.fileName}
                </span>
              )}
            </div>
          </FormField>

          <div className="flex justify-end gap-2.5 pt-2">
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">{editing ? 'Save Changes' : 'Add Certification'}</Button>
          </div>
        </form>
      </Modal>

      {/* Preview Modal */}
      <Modal
        isOpen={Boolean(previewCert)}
        onClose={() => setPreviewCert(null)}
        title={previewCert?.title || 'Certificate Preview'}
        subtitle={previewCert ? `${previewCert.issuer} • ${formatFullDate(previewCert.issueDate)}` : ''}
        maxWidth="max-w-2xl"
      >
        {previewCert && (
          <div className="space-y-4">
            {previewCert.fileDataUrl ? (
              previewCert.fileType === 'pdf' ? (
                <iframe
                  src={previewCert.fileDataUrl}
                  title={previewCert.title}
                  className="h-96 w-full rounded-xl border border-slate-200 dark:border-slate-700"
                />
              ) : (
                <img
                  src={previewCert.fileDataUrl}
                  alt={previewCert.title}
                  className="max-h-96 w-full rounded-xl border border-slate-200 object-contain dark:border-slate-700"
                />
              )
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-blue-50/40 p-8 text-center dark:border-slate-800 dark:from-slate-900 dark:to-blue-950/30">
                <Award className="mx-auto h-12 w-12 text-blue-600 dark:text-blue-400" />
                <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
                  Certificate Record
                </p>
                <h4 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                  {previewCert.title}
                </h4>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Awarded to <strong>{currentUser.fullName}</strong> by {previewCert.issuer}
                </p>
                {previewCert.credentialId && (
                  <p className="mt-3 font-mono text-xs text-slate-500">
                    Credential ID: {previewCert.credentialId}
                  </p>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              {previewCert.fileDataUrl && (
                <a href={previewCert.fileDataUrl} download={previewCert.fileName || 'certificate'}>
                  <Button size="sm" variant="outline">
                    Download Attached File
                  </Button>
                </a>
              )}
              {previewCert.verificationUrl && (
                <a href={previewCert.verificationUrl} target="_blank" rel="noreferrer" className="ml-auto">
                  <Button size="sm">
                    Open Verification Link
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Button>
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete Certification"
        message={`Remove "${deleteTarget?.title}" from your certifications?`}
        confirmLabel="Delete Certification"
        onConfirm={() => {
          deleteCertification(deleteTarget.id);
          toast.success(`Removed "${deleteTarget.title}"`);
        }}
      />
    </StudentShell>
  );
}
