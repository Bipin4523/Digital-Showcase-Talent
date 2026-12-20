import {
  LayoutDashboard,
  Compass,
  Search,
  Bookmark,
  Star,
  Settings,
} from 'lucide-react';
import { DashboardLayout } from '../layout/DashboardLayout';
import { useAuth } from '../../context/AuthContext';

export function RecruiterShell({ title, subtitle = '', headerAction = null, children }) {
  const { currentUser } = useAuth();
  const savedCount = (currentUser?.savedStudentIds || []).length;
  const shortlistCount = (currentUser?.shortlist || []).length;

  const navItems = [
    { to: '/recruiter-dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/recruiter-dashboard/discover', label: 'Discover Students', icon: Compass },
    { to: '/recruiter-dashboard/search', label: 'Search Candidates', icon: Search },
    {
      to: '/recruiter-dashboard/saved',
      label: 'Saved Profiles',
      icon: Bookmark,
      badge: savedCount > 0 ? savedCount : undefined,
    },
    {
      to: '/recruiter-dashboard/shortlisted',
      label: 'Shortlisted Candidates',
      icon: Star,
      badge: shortlistCount > 0 ? shortlistCount : undefined,
    },
    { to: '/recruiter-dashboard/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <DashboardLayout
      portalType="recruiter"
      navItems={navItems}
      pageTitle={title}
      pageSubtitle={subtitle}
      headerAction={headerAction}
    >
      {children}
    </DashboardLayout>
  );
}
