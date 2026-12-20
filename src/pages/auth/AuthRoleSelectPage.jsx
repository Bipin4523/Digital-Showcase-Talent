import { Link } from 'react-router-dom';
import { GraduationCap, Briefcase, ArrowRight, ShieldAlert } from 'lucide-react';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function AuthRoleSelectPage({ mode = 'login' }) {
  const isRegister = mode === 'register';
  useDocumentTitle(isRegister ? 'Create Account' : 'Sign In');

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120]">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="text-center">
          <Badge tone="blue">Choose Your Workspace</Badge>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {isRegister ? 'Get Started with Digital Showcase' : 'Sign in to Digital Showcase'}
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Students and recruiters use dedicated portals tailored to their workflows.
          </p>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-2.5 text-xs text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300">
          <ShieldAlert className="h-4 w-4 shrink-0" />
          <span>
            Demonstration Authentication: Frontend-only prototype using local mock data and
            localStorage (not real security).
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card hover className="flex flex-col justify-between border-blue-200 p-7 dark:border-blue-900/60">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-sm">
                <GraduationCap className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
                Student Portal
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Build your living digital portfolio, upload projects & certificates, log coding
                platform ratings, and control your public showcase URL.
              </p>
            </div>
            <div className="mt-7 flex flex-col gap-2.5">
              <Link to={isRegister ? '/register/student' : '/login/student'}>
                <Button className="w-full justify-between" variant="primary">
                  <span>{isRegister ? 'Register as Student' : 'Continue to Student Login'}</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link
                to={isRegister ? '/login/student' : '/register/student'}
                className="text-center text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                {isRegister ? 'Already have a student account? Sign in' : 'New student? Create profile'}
              </Link>
            </div>
          </Card>

          <Card hover className="flex flex-col justify-between border-slate-800 bg-slate-900 p-7 text-white dark:border-slate-700">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600 text-white shadow-sm">
                <Briefcase className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-xl font-bold text-white">Recruiter Talent Suite</h2>
              <p className="mt-2 text-sm text-slate-300">
                Search across colleges and branches, filter by skills, CGPA, LeetCode & GitHub
                activity, add evaluation notes, and manage shortlists.
              </p>
            </div>
            <div className="mt-7 flex flex-col gap-2.5">
              <Link to={isRegister ? '/register/recruiter' : '/login/recruiter'}>
                <Button className="w-full justify-between" variant="secondary">
                  <span>{isRegister ? 'Register as Recruiter' : 'Continue to Recruiter Login'}</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link
                to={isRegister ? '/login/recruiter' : '/register/recruiter'}
                className="text-center text-xs font-medium text-violet-300 hover:underline"
              >
                {isRegister
                  ? 'Already have a recruiter account? Sign in'
                  : 'Hiring for your team? Create recruiter account'}
              </Link>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
