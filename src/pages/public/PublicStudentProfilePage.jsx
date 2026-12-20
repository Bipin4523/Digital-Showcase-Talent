import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, UserX, Eye } from 'lucide-react';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { StudentPortfolioView } from '../../components/common/StudentPortfolioView';
import { EmptyState } from '../../components/common/EmptyState';
import { Button } from '../../components/common/Button';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function PublicStudentProfilePage() {
  const { slug } = useParams();
  const { students, projects, certifications } = useData();
  const { currentUser, role } = useAuth();

  const student = students.find((s) => s.slug === slug);
  useDocumentTitle(student ? student.fullName : 'Student Not Found');

  if (!student) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120]">
        <Navbar />
        <main className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
          <EmptyState
            icon={UserX}
            title="Student profile not found"
            description={`No public Digital Showcase profile exists at /student/${slug}.`}
            secondary={
              <Link to="/explore">
                <Button>Explore All Students</Button>
              </Link>
            }
          />
        </main>
        <Footer />
      </div>
    );
  }

  const stuProjects = projects.filter((p) => p.studentId === student.id);
  const stuCerts = certifications.filter((c) => c.studentId === student.id);
  const isOwner = role === 'student' && currentUser?.id === student.id;

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120]">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Explore Students
          </Link>

          {isOwner && (
            <div className="flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300">
              <Eye className="h-3.5 w-3.5" />
              <span>Viewing your public profile (respects Settings visibility toggles)</span>
              <Link to="/student-dashboard/settings" className="font-bold underline ml-1">
                Configure
              </Link>
            </div>
          )}
        </div>

        <StudentPortfolioView
          student={student}
          projects={stuProjects}
          certifications={stuCerts}
          respectVisibility={true}
        />
      </main>
      <Footer />
    </div>
  );
}
