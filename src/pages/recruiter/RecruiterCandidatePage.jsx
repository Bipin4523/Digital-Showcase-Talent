import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, Star, Save, ExternalLink, UserX } from 'lucide-react';
import { RecruiterShell } from '../../components/recruiter/RecruiterShell';
import { StudentPortfolioView } from '../../components/common/StudentPortfolioView';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { EmptyState } from '../../components/common/EmptyState';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function RecruiterCandidatePage() {
  const { slug } = useParams();
  const { currentUser } = useAuth();
  const {
    students,
    projects,
    certifications,
    toggleSaveStudent,
    toggleShortlistStudent,
    saveRecruiterNote,
  } = useData();
  const { toast } = useToast();

  const student = students.find((s) => s.slug === slug);
  useDocumentTitle(student ? `Evaluate: ${student.fullName}` : 'Candidate Not Found');

  const [noteInput, setNoteInput] = useState(
    () => (student && currentUser?.notes?.[student.id]) || ''
  );

  useEffect(() => {
    setNoteInput((student && currentUser?.notes?.[student.id]) || '');
  }, [student, currentUser?.notes]);

  if (!currentUser) return null;

  if (!student) {
    return (
      <RecruiterShell title="Candidate Not Found">
        <EmptyState
          icon={UserX}
          title="Student profile not found"
          description={`Could not locate candidate "${slug}".`}
          secondary={
            <Link to="/recruiter-dashboard/discover">
              <Button variant="secondary">Back to Discover Students</Button>
            </Link>
          }
        />
      </RecruiterShell>
    );
  }

  const stuProjects = projects.filter((p) => p.studentId === student.id);
  const stuCerts = certifications.filter((c) => c.studentId === student.id);
  const isSaved = (currentUser.savedStudentIds || []).includes(student.id);
  const isShortlisted = (currentUser.shortlist || []).some((i) => i.studentId === student.id);

  const evaluationBanner = (
    <Card className="no-print border-violet-200 bg-slate-900 p-5 text-white dark:border-violet-800/60">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            to="/recruiter-dashboard/search"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Candidate Search
          </Link>
          <h2 className="mt-1 text-base font-bold">
            Recruiter Evaluation Bar — {currentUser.company}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            className="border-slate-700 bg-slate-800 text-white hover:bg-slate-700 hover:text-white"
            onClick={() => {
              toggleSaveStudent(currentUser.id, student.id);
              toast.success(isSaved ? 'Removed from Saved Profiles' : 'Saved candidate profile!');
            }}
          >
            <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current text-blue-400' : ''}`} />
            {isSaved ? 'Saved' : 'Save Profile'}
          </Button>

          <Button
            size="sm"
            variant={isShortlisted ? 'secondary' : 'primary'}
            onClick={() => {
              toggleShortlistStudent(currentUser.id, student.id);
              toast.success(isShortlisted ? 'Removed from Shortlist' : 'Candidate Shortlisted!');
            }}
          >
            <Star className={`h-4 w-4 ${isShortlisted ? 'fill-current' : ''}`} />
            {isShortlisted ? 'Shortlisted' : 'Shortlist Candidate'}
          </Button>

          <Link to={`/student/${student.slug}`} target="_blank">
            <Button
              size="sm"
              variant="ghost"
              className="text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              <ExternalLink className="h-4 w-4" />
              Public Link
            </Button>
          </Link>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={noteInput}
          onChange={(e) => setNoteInput(e.target.value)}
          placeholder="Write private evaluation notes for this candidate..."
          className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-xs text-white placeholder:text-slate-400 focus:border-violet-500 focus:outline-none"
        />
        <Button
          size="sm"
          variant="secondary"
          onClick={() => {
            saveRecruiterNote(currentUser.id, student.id, noteInput);
            toast.success('Recruiter evaluation note saved!');
          }}
        >
          <Save className="h-3.5 w-3.5" />
          Save Note
        </Button>
      </div>
    </Card>
  );

  return (
    <RecruiterShell
      title={student.fullName}
      subtitle={`${student.college} • ${student.branch}`}
    >
      <StudentPortfolioView
        student={student}
        projects={stuProjects}
        certifications={stuCerts}
        respectVisibility={true}
        topBanner={evaluationBanner}
      />
    </RecruiterShell>
  );
}
