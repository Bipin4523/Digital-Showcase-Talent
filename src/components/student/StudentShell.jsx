import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  GraduationCap,
  Wrench,
  FolderGit2,
  Award,
  Code2,
  Github,
  Trophy,
  FileText,
  Settings,
  ExternalLink,
} from 'lucide-react';
import { DashboardLayout } from '../layout/DashboardLayout';
import { Button } from '../common/Button';
import { useAuth } from '../../context/AuthContext';

const STUDENT_NAV_ITEMS = [
  { to: '/student-dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/student-dashboard/profile', label: 'My Profile', icon: User },
  { to: '/student-dashboard/academics', label: 'Academic Details', icon: GraduationCap },
  { to: '/student-dashboard/skills', label: 'Skills', icon: Wrench },
  { to: '/student-dashboard/projects', label: 'Projects', icon: FolderGit2 },
  { to: '/student-dashboard/certifications', label: 'Certifications', icon: Award },
  { to: '/student-dashboard/coding', label: 'Coding Profiles', icon: Code2 },
  { to: '/student-dashboard/github', label: 'GitHub Activity', icon: Github },
  { to: '/student-dashboard/achievements', label: 'Achievements', icon: Trophy },
  { to: '/student-dashboard/resume', label: 'Resume', icon: FileText },
  { to: '/student-dashboard/settings', label: 'Settings', icon: Settings },
];

export function StudentShell({ title, subtitle = '', children }) {
  const { currentUser } = useAuth();

  return (
    <DashboardLayout
      portalType="student"
      navItems={STUDENT_NAV_ITEMS}
      pageTitle={title}
      pageSubtitle={subtitle}
      headerAction={
        currentUser?.slug ? (
          <Link to={`/student/${currentUser.slug}`} className="hidden sm:inline-flex">
            <Button size="sm" variant="outline">
              <ExternalLink className="h-3.5 w-3.5" />
              Public Profile
            </Button>
          </Link>
        ) : null
      }
    >
      {children}
    </DashboardLayout>
  );
}
