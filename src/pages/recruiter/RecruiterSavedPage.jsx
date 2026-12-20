import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Star, Trash2, Save, ExternalLink } from 'lucide-react';
import { RecruiterShell } from '../../components/recruiter/RecruiterShell';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { EmptyState } from '../../components/common/EmptyState';
import { ConfirmDialog } from '../../components/common/Modal';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function RecruiterSavedPage() {
  useDocumentTitle('Saved Profiles');
  const { currentUser } = useAuth();
  const { students, projects, certifications, toggleSaveStudent, toggleShortlistStudent, saveRecruiterNote } =
    useData();
  const { toast } = useToast();

  const [draftNotes, setDraftNotes] = useState({});
  const [removeTarget, setRemoveTarget] = useState(null);

  if (!currentUser) return null;

  const savedIds = currentUser.savedStudentIds || [];
  const savedStudents = students.filter((s) => savedIds.includes(s.id));
  const shortlistSet = new Set((currentUser.shortlist || []).map((i) => i.studentId));

  const getNoteValue = (stuId) =>
    draftNotes[stuId] !== undefined ? draftNotes[stuId] : currentUser.notes?.[stuId] || '';

  const handleSaveNote = (stuId) => {
    saveRecruiterNote(currentUser.id, stuId, getNoteValue(stuId));
    toast.success('Personal evaluation note saved!');
  };

  return (
    <RecruiterShell
      title="Saved Profiles"
      subtitle="Review bookmarked student portfolios and store private evaluation notes."
    >
      {savedStudents.length === 0 ? (
        <EmptyState
          icon={Bookmark}
          title="No saved profiles yet"
          description="Bookmark promising candidates from Discover Students or Search Candidates to review them here."
          secondary={
            <Link to="/recruiter-dashboard/discover">
              <Button variant="secondary" size="sm">
                Discover Students
              </Button>
            </Link>
          }
        />
      ) : (
        <div className="space-y-4">
          {savedStudents.map((stu) => {
            const isShortlisted = shortlistSet.has(stu.id);
            const projCount = projects.filter((p) => p.studentId === stu.id).length;
            const certCount = certifications.filter((c) => c.studentId === stu.id).length;

            return (
              <Card key={stu.id} className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <img src={stu.avatar} alt={stu.fullName} className="h-12 w-12 rounded-xl" />
                    <div className="min-w-0">
                      <Link
                        to={`/recruiter-dashboard/candidate/${stu.slug}`}
                        className="text-base font-bold text-slate-900 hover:text-violet-600 dark:text-white dark:hover:text-violet-400"
                      >
                        {stu.fullName}
                      </Link>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {stu.college} • {stu.branch} • Class of {stu.graduationYear}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        <Badge tone="blue">CGPA {stu.cgpa}</Badge>
                        <Badge tone="slate">
                          {stu.codingProfiles?.leetcode?.totalSolved || 0} LeetCode
                        </Badge>
                        <Badge tone="slate">{projCount} Projects</Badge>
                        <Badge tone="slate">{certCount} Certs</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Link to={`/recruiter-dashboard/candidate/${stu.slug}`}>
                      <Button size="xs" variant="outline">
                        <ExternalLink className="h-3.5 w-3.5" />
                        View Profile
                      </Button>
                    </Link>
                    <Button
                      size="xs"
                      variant={isShortlisted ? 'secondary' : 'outline'}
                      onClick={() => {
                        toggleShortlistStudent(currentUser.id, stu.id);
                        toast.success(
                          isShortlisted ? 'Removed from Shortlist' : 'Added to Shortlisted Candidates!'
                        );
                      }}
                    >
                      <Star className={`h-3.5 w-3.5 ${isShortlisted ? 'fill-current' : ''}`} />
                      {isShortlisted ? 'Shortlisted' : 'Shortlist'}
                    </Button>
                    <Button
                      size="xs"
                      variant="ghost"
                      className="text-rose-600 hover:bg-rose-50"
                      onClick={() => setRemoveTarget(stu)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </Button>
                  </div>
                </div>

                {/* Personal Note */}
                <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Personal Recruiter Notes (Private to your workspace)
                  </label>
                  <div className="mt-1.5 flex flex-col gap-2 sm:flex-row">
                    <input
                      type="text"
                      value={getNoteValue(stu.id)}
                      onChange={(e) =>
                        setDraftNotes((prev) => ({ ...prev, [stu.id]: e.target.value }))
                      }
                      placeholder="Add interview impressions, role fit, or follow-up reminder..."
                      className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 focus:border-violet-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                    <Button size="xs" variant="secondary" onClick={() => handleSaveNote(stu.id)}>
                      <Save className="h-3.5 w-3.5" />
                      Save Note
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(removeTarget)}
        onClose={() => setRemoveTarget(null)}
        title="Remove Saved Profile"
        message={`Remove ${removeTarget?.fullName} from your Saved Profiles list?`}
        confirmLabel="Remove"
        onConfirm={() => {
          toggleSaveStudent(currentUser.id, removeTarget.id);
          toast.info(`Removed ${removeTarget.fullName} from Saved Profiles`);
        }}
      />
    </RecruiterShell>
  );
}
