import { useState } from 'react';
import { Upload, Printer, Download, FileText, Trash2, CheckCircle2 } from 'lucide-react';
import { StudentShell } from '../../components/student/StudentShell';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { formatDate, formatFullDate, readFileAsDataUrl } from '../../utils/formatters';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function StudentResumePage() {
  useDocumentTitle('Resume');
  const { currentUser } = useAuth();
  const { projects, certifications, updateStudent } = useData();
  const { toast } = useToast();
  const [summaryEdit, setSummaryEdit] = useState(false);
  const [summaryText, setSummaryText] = useState(currentUser?.resume?.summary || '');

  if (!currentUser) return null;

  const myProjects = projects.filter((p) => p.studentId === currentUser.id);
  const myCerts = certifications.filter((c) => c.studentId === currentUser.id);
  const resume = currentUser.resume || {};

  const handleUploadPdf = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const res = await readFileAsDataUrl(file, 1.5);
      updateStudent(
        currentUser.id,
        {
          resume: {
            ...resume,
            fileName: res.name,
            uploadedAt: new Date().toISOString(),
            dataUrl: res.dataUrl,
          },
        },
        `Uploaded resume file "${res.name}"`
      );
      toast.success(`Resume "${res.name}" saved!`);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleRemoveUploaded = () => {
    updateStudent(currentUser.id, {
      resume: { ...resume, fileName: '', uploadedAt: '', dataUrl: null },
    });
    toast.info('Removed uploaded resume file. Auto-generated resume remains available.');
  };

  const handleSaveSummary = () => {
    updateStudent(currentUser.id, {
      resume: { ...resume, summary: summaryText.trim() },
    });
    setSummaryEdit(false);
    toast.success('Resume summary saved!');
  };

  return (
    <StudentShell
      title="Resume Builder & Upload"
      subtitle="Upload a PDF resume or print/export a clean ATS-friendly resume generated from your Digital Showcase."
    >
      {/* Top Upload & Actions Card */}
      <Card className="no-print mb-6 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Uploaded Resume PDF
              </h2>
              {resume.fileName ? (
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>
                    {resume.fileName}
                    {resume.uploadedAt ? ` • Updated ${formatFullDate(resume.uploadedAt)}` : ''}
                  </span>
                </p>
              ) : (
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  No custom PDF uploaded yet. You can upload a PDF (up to 1.5 MB) or export the
                  generated resume below.
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800">
              <Upload className="h-4 w-4" />
              {resume.fileName ? 'Replace PDF' : 'Upload PDF'}
              <input
                type="file"
                accept="application/pdf"
                onChange={handleUploadPdf}
                className="hidden"
              />
            </label>

            {resume.dataUrl && (
              <a href={resume.dataUrl} download={resume.fileName || 'resume.pdf'}>
                <Button size="sm" variant="outline">
                  <Download className="h-4 w-4" />
                  Download PDF
                </Button>
              </a>
            )}

            {resume.fileName && (
              <Button size="sm" variant="ghost" onClick={handleRemoveUploaded} className="text-rose-600">
                <Trash2 className="h-4 w-4" />
              </Button>
            )}

            <Button size="sm" onClick={() => window.print()}>
              <Printer className="h-4 w-4" />
              Print / Export PDF
            </Button>
          </div>
        </div>

        {/* Summary Customizer */}
        <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Resume Executive Summary
            </span>
            {!summaryEdit ? (
              <button
                type="button"
                onClick={() => {
                  setSummaryText(resume.summary || currentUser.bio || '');
                  setSummaryEdit(true);
                }}
                className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
              >
                Edit Summary
              </button>
            ) : null}
          </div>
          {summaryEdit ? (
            <div className="mt-2 space-y-2">
              <textarea
                rows={2}
                value={summaryText}
                onChange={(e) => setSummaryText(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              <div className="flex justify-end gap-2">
                <Button size="xs" variant="outline" onClick={() => setSummaryEdit(false)}>
                  Cancel
                </Button>
                <Button size="xs" onClick={handleSaveSummary}>
                  Save Summary
                </Button>
              </div>
            </div>
          ) : (
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {resume.summary || currentUser.bio || 'Uses your profile bio automatically.'}
            </p>
          )}
        </div>
      </Card>

      {/* Auto-Generated Printable Resume Preview */}
      <div className="print-container mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-8 text-slate-900 shadow-sm dark:border-slate-800">
        <div className="border-b border-slate-200 pb-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                {currentUser.fullName}
              </h2>
              <p className="mt-0.5 text-sm font-medium text-blue-700">
                {currentUser.headline || `${currentUser.branch} Candidate`}
              </p>
            </div>
            <div className="text-right text-xs text-slate-600 space-y-0.5">
              <p>{currentUser.email}</p>
              {currentUser.phone && <p>{currentUser.phone}</p>}
              {currentUser.location && <p>{currentUser.location}</p>}
              <p className="font-mono text-blue-700">/student/{currentUser.slug}</p>
            </div>
          </div>
          {(resume.summary || currentUser.bio) && (
            <p className="mt-3 text-xs leading-relaxed text-slate-700">
              {resume.summary || currentUser.bio}
            </p>
          )}
        </div>

        {/* Education */}
        <div className="mt-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Education</h3>
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-sm font-bold text-slate-900">{currentUser.college}</p>
              <p className="text-xs text-slate-700">
                {currentUser.degree || 'B.Tech'} in {currentUser.branch} ({currentUser.semester})
              </p>
            </div>
            <div className="text-right text-xs">
              <p className="font-semibold text-slate-800">Class of {currentUser.graduationYear}</p>
              {currentUser.cgpa !== '' && (
                <p className="font-mono font-bold text-blue-700">CGPA: {currentUser.cgpa} / 10.0</p>
              )}
            </div>
          </div>
        </div>

        {/* Technical Skills */}
        {(currentUser.skills || []).length > 0 && (
          <div className="mt-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Technical Skills
            </h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {currentUser.skills.map((sk) => (
                <span
                  key={sk.id}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-800"
                >
                  {sk.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Experience & Achievements */}
        {(currentUser.achievements || []).length > 0 && (
          <div className="mt-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Experience &amp; Achievements
            </h3>
            <div className="mt-2 space-y-2.5">
              {currentUser.achievements.map((ach) => (
                <div key={ach.id}>
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-sm font-bold text-slate-900">
                      {ach.title} — <span className="font-medium text-slate-700">{ach.organization}</span>
                    </p>
                    <span className="text-xs text-slate-500">{ach.date}</span>
                  </div>
                  {(ach.outcome || ach.description) && (
                    <p className="mt-0.5 text-xs text-slate-600">
                      {ach.outcome ? `${ach.outcome}. ` : ''}
                      {ach.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {myProjects.length > 0 && (
          <div className="mt-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Projects</h3>
            <div className="mt-2 space-y-2.5">
              {myProjects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-bold text-slate-900">{proj.title}</p>
                    <p className="font-mono text-[11px] text-slate-500">
                      {(proj.technologies || []).join(' • ')}
                    </p>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600">{proj.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications & Coding */}
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {myCerts.length > 0 && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Certifications
              </h3>
              <ul className="mt-2 space-y-1 text-xs text-slate-700">
                {myCerts.map((c) => (
                  <li key={c.id}>
                    <strong>{c.title}</strong> ({c.issuer}, {formatDate(c.issueDate)})
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Coding Profiles (Self-Reported)
            </h3>
            <ul className="mt-2 space-y-1 text-xs text-slate-700 font-mono">
              {currentUser.codingProfiles?.leetcode?.username && (
                <li>
                  LeetCode (@{currentUser.codingProfiles.leetcode.username}):{' '}
                  {currentUser.codingProfiles.leetcode.totalSolved} solved · Rating{' '}
                  {currentUser.codingProfiles.leetcode.rating}
                </li>
              )}
              {currentUser.codingProfiles?.codeforces?.username && (
                <li>
                  Codeforces (@{currentUser.codingProfiles.codeforces.username}):{' '}
                  {currentUser.codingProfiles.codeforces.rank} (
                  {currentUser.codingProfiles.codeforces.currentRating})
                </li>
              )}
              {currentUser.github?.username && (
                <li>
                  GitHub (@{currentUser.github.username}): {currentUser.github.publicRepos} public
                  repos
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </StudentShell>
  );
}
