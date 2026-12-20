import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Trash2, Save, Download, ExternalLink } from 'lucide-react';
import { RecruiterShell } from '../../components/recruiter/RecruiterShell';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { EmptyState } from '../../components/common/EmptyState';
import { ConfirmDialog } from '../../components/common/Modal';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { formatRelativeTime } from '../../utils/formatters';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const PIPELINE_STATUSES = ['Shortlisted', 'Screening', 'Interviewing', 'Final Review', 'Offer Ready'];

const STATUS_TONE = {
  Shortlisted: 'violet',
  Screening: 'blue',
  Interviewing: 'amber',
  'Final Review': 'emerald',
  'Offer Ready': 'emerald',
};

export function RecruiterShortlistedPage() {
  useDocumentTitle('Shortlisted Candidates');
  const { currentUser } = useAuth();
  const { students, toggleShortlistStudent, updateShortlistEntry } = useData();
  const { toast } = useToast();

  const [noteDrafts, setNoteDrafts] = useState({});
  const [statusFilter, setStatusFilter] = useState('All');
  const [removeTarget, setRemoveTarget] = useState(null);

  if (!currentUser) return null;

  const shortlist = currentUser.shortlist || [];
  const enriched = shortlist
    .map((entry) => ({
      ...entry,
      student: students.find((s) => s.id === entry.studentId),
    }))
    .filter((item) => item.student);

  const visible =
    statusFilter === 'All' ? enriched : enriched.filter((e) => e.status === statusFilter);

  const handleExportCsv = () => {
    const headers = ['Name', 'College', 'Branch', 'Graduation Year', 'CGPA', 'LeetCode Solved', 'Status', 'Notes'];
    const rows = enriched.map(({ student, status, note }) => [
      `"${student.fullName}"`,
      `"${student.college}"`,
      `"${student.branch}"`,
      student.graduationYear,
      student.cgpa,
      student.codingProfiles?.leetcode?.totalSolved || 0,
      `"${status}"`,
      `"${(note || '').replace(/"/g, '""')}"`,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentUser.company.toLowerCase().replace(/\s+/g, '-')}-shortlist.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Exported shortlisted candidates CSV!');
  };

  return (
    <RecruiterShell
      title="Shortlisted Candidates"
      subtitle="Track interview pipeline stages, evaluation notes, and export your shortlist."
      headerAction={
        enriched.length > 0 ? (
          <Button size="sm" variant="outline" onClick={handleExportCsv}>
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </Button>
        ) : null
      }
    >
      {enriched.length === 0 ? (
        <EmptyState
          icon={Star}
          title="Your candidate shortlist is empty"
          description="Shortlist candidates from Discover Students, Search Candidates, or any Student Profile view."
          secondary={
            <Link to="/recruiter-dashboard/search">
              <Button variant="secondary" size="sm">
                Search Candidates
              </Button>
            </Link>
          }
        />
      ) : (
        <>
          <div className="mb-5 flex flex-wrap gap-2">
            {['All', ...PIPELINE_STATUSES].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  statusFilter === st
                    ? 'bg-violet-600 text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {st} (
                {st === 'All' ? enriched.length : enriched.filter((e) => e.status === st).length})
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {visible.map(({ student, status, note, updatedAt }) => {
              const currentNote =
                noteDrafts[student.id] !== undefined ? noteDrafts[student.id] : note || '';

              return (
                <Card key={student.id} className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <img src={student.avatar} alt={student.fullName} className="h-12 w-12 rounded-xl" />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <Link
                            to={`/recruiter-dashboard/candidate/${student.slug}`}
                            className="text-base font-bold text-slate-900 hover:text-violet-600 dark:text-white dark:hover:text-violet-400"
                          >
                            {student.fullName}
                          </Link>
                          <Badge tone={STATUS_TONE[status] || 'violet'}>{status}</Badge>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {student.college} • {student.branch} • CGPA {student.cgpa} • Updated{' '}
                          {formatRelativeTime(updatedAt)}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={status}
                        onChange={(e) => {
                          updateShortlistEntry(currentUser.id, student.id, { status: e.target.value });
                          toast.success(`Moved ${student.fullName} to "${e.target.value}"`);
                        }}
                        aria-label={`Pipeline stage for ${student.fullName}`}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                      >
                        {PIPELINE_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>

                      <Link to={`/recruiter-dashboard/candidate/${student.slug}`}>
                        <Button size="xs" variant="outline">
                          <ExternalLink className="h-3.5 w-3.5" />
                          Profile
                        </Button>
                      </Link>

                      <Button
                        size="xs"
                        variant="ghost"
                        className="text-rose-600 hover:bg-rose-50"
                        onClick={() => setRemoveTarget(student)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-3 sm:flex-row dark:border-slate-800">
                    <input
                      type="text"
                      value={currentNote}
                      onChange={(e) =>
                        setNoteDrafts((prev) => ({ ...prev, [student.id]: e.target.value }))
                      }
                      placeholder="Evaluation notes for hiring committee..."
                      className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 focus:border-violet-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                    <Button
                      size="xs"
                      variant="secondary"
                      onClick={() => {
                        updateShortlistEntry(currentUser.id, student.id, { note: currentNote });
                        toast.success('Shortlist note updated!');
                      }}
                    >
                      <Save className="h-3.5 w-3.5" />
                      Save Note
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </>
      )}

      <ConfirmDialog
        isOpen={Boolean(removeTarget)}
        onClose={() => setRemoveTarget(null)}
        title="Remove from Shortlist"
        message={`Remove ${removeTarget?.fullName} from your Shortlisted Candidates?`}
        confirmLabel="Remove"
        onConfirm={() => {
          toggleShortlistStudent(currentUser.id, removeTarget.id);
          toast.info(`Removed ${removeTarget.fullName} from Shortlist`);
        }}
      />
    </RecruiterShell>
  );
}
