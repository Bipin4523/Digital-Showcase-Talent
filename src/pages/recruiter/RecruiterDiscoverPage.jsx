import { useMemo, useState } from 'react';
import { Compass } from 'lucide-react';
import { RecruiterShell } from '../../components/recruiter/RecruiterShell';
import { StudentCard } from '../../components/common/StudentCard';
import { EmptyState } from '../../components/common/EmptyState';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const QUICK_SEGMENTS = [
  { id: 'all', label: 'All Students' },
  { id: 'top_coders', label: 'Top Coders (400+ LC)' },
  { id: 'high_cgpa', label: 'High CGPA (9.0+)' },
  { id: 'github_active', label: 'Active GitHub (25+ Repos)' },
  { id: 'saved', label: 'Saved Only' },
  { id: 'shortlisted', label: 'Shortlisted Only' },
];

export function RecruiterDiscoverPage() {
  useDocumentTitle('Discover Students');
  const { currentUser } = useAuth();
  const { students, projects, certifications, toggleSaveStudent, toggleShortlistStudent } = useData();
  const { toast } = useToast();
  const [segment, setSegment] = useState('all');

  const savedSet = useMemo(
    () => new Set(currentUser?.savedStudentIds || []),
    [currentUser?.savedStudentIds]
  );
  const shortlistSet = useMemo(
    () => new Set((currentUser?.shortlist || []).map((i) => i.studentId)),
    [currentUser?.shortlist]
  );

  const filtered = useMemo(() => {
    return students.filter((s) => {
      if (segment === 'top_coders') return (s.codingProfiles?.leetcode?.totalSolved || 0) >= 400;
      if (segment === 'high_cgpa') return Number(s.cgpa || 0) >= 9.0;
      if (segment === 'github_active') return (s.github?.publicRepos || 0) >= 25;
      if (segment === 'saved') return savedSet.has(s.id);
      if (segment === 'shortlisted') return shortlistSet.has(s.id);
      return true;
    });
  }, [students, segment, savedSet, shortlistSet]);

  if (!currentUser) return null;

  const handleToggleSave = (stuId) => {
    const wasSaved = savedSet.has(stuId);
    toggleSaveStudent(currentUser.id, stuId);
    toast.success(wasSaved ? 'Removed from Saved Profiles' : 'Saved candidate profile!');
  };

  const handleToggleShortlist = (stuId) => {
    const wasShortlisted = shortlistSet.has(stuId);
    toggleShortlistStudent(currentUser.id, stuId);
    toast.success(wasShortlisted ? 'Removed from Shortlisted Candidates' : 'Candidate shortlisted!');
  };

  return (
    <RecruiterShell
      title="Discover Students"
      subtitle="Browse curated student segments and save or shortlist promising candidates."
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {QUICK_SEGMENTS.map((seg) => (
            <button
              key={seg.id}
              type="button"
              onClick={() => setSegment(seg.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                segment === seg.id
                  ? 'bg-violet-600 text-white shadow-xs'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {seg.label}
            </button>
          ))}
        </div>
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {filtered.length} candidates shown
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            icon={Compass}
            title="No students match this quick segment"
            description="Switch segments or use Search Candidates for custom multi-attribute filtering."
            actionLabel="Show All Students"
            onAction={() => setSegment('all')}
          />
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((stu) => (
            <StudentCard
              key={stu.id}
              student={stu}
              projectCount={projects.filter((p) => p.studentId === stu.id).length}
              certCount={certifications.filter((c) => c.studentId === stu.id).length}
              profileLink={`/recruiter-dashboard/candidate/${stu.slug}`}
              showRecruiterActions
              isSaved={savedSet.has(stu.id)}
              isShortlisted={shortlistSet.has(stu.id)}
              onToggleSave={handleToggleSave}
              onToggleShortlist={handleToggleShortlist}
            />
          ))}
        </div>
      )}
    </RecruiterShell>
  );
}
