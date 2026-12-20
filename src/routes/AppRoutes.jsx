import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';

// Public Pages
import { LandingPage } from '../pages/public/LandingPage';
import { ExploreStudentsPage } from '../pages/public/ExploreStudentsPage';
import { PublicStudentProfilePage } from '../pages/public/PublicStudentProfilePage';
import {
  AboutPage,
  ContactPage,
  PrivacyPolicyPage,
  TermsPage,
} from '../pages/public/InfoPages';
import { NotFoundPage } from '../pages/public/NotFoundPage';

// Auth Pages
import { AuthRoleSelectPage } from '../pages/auth/AuthRoleSelectPage';
import { StudentLoginPage, StudentRegisterPage } from '../pages/auth/StudentAuthPages';
import { RecruiterLoginPage, RecruiterRegisterPage } from '../pages/auth/RecruiterAuthPages';

// Student Dashboard Pages
import { StudentOverviewPage } from '../pages/student/StudentOverviewPage';
import { StudentProfilePage } from '../pages/student/StudentProfilePage';
import { StudentAcademicsPage } from '../pages/student/StudentAcademicsPage';
import { StudentSkillsPage } from '../pages/student/StudentSkillsPage';
import { StudentProjectsPage } from '../pages/student/StudentProjectsPage';
import { StudentCertificationsPage } from '../pages/student/StudentCertificationsPage';
import { StudentCodingPage } from '../pages/student/StudentCodingPage';
import { StudentGithubPage } from '../pages/student/StudentGithubPage';
import { StudentAchievementsPage } from '../pages/student/StudentAchievementsPage';
import { StudentResumePage } from '../pages/student/StudentResumePage';
import { StudentSettingsPage } from '../pages/student/StudentSettingsPage';

// Recruiter Dashboard Pages
import { RecruiterOverviewPage } from '../pages/recruiter/RecruiterOverviewPage';
import { RecruiterDiscoverPage } from '../pages/recruiter/RecruiterDiscoverPage';
import { RecruiterSearchPage } from '../pages/recruiter/RecruiterSearchPage';
import { RecruiterSavedPage } from '../pages/recruiter/RecruiterSavedPage';
import { RecruiterShortlistedPage } from '../pages/recruiter/RecruiterShortlistedPage';
import { RecruiterCandidatePage } from '../pages/recruiter/RecruiterCandidatePage';
import { RecruiterSettingsPage } from '../pages/recruiter/RecruiterSettingsPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export function AppRoutes() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/explore" element={<ExploreStudentsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/student/:slug" element={<PublicStudentProfilePage />} />

        {/* Auth Routes */}
        <Route path="/login" element={<AuthRoleSelectPage mode="login" />} />
        <Route path="/register" element={<AuthRoleSelectPage mode="register" />} />
        <Route path="/login/student" element={<StudentLoginPage />} />
        <Route path="/register/student" element={<StudentRegisterPage />} />
        <Route path="/login/recruiter" element={<RecruiterLoginPage />} />
        <Route path="/register/recruiter" element={<RecruiterRegisterPage />} />

        {/* Protected Student Dashboard */}
        <Route
          path="/student-dashboard"
          element={
            <ProtectedRoute requiredRole="student">
              <StudentOverviewPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student-dashboard/profile"
          element={
            <ProtectedRoute requiredRole="student">
              <StudentProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student-dashboard/academics"
          element={
            <ProtectedRoute requiredRole="student">
              <StudentAcademicsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student-dashboard/skills"
          element={
            <ProtectedRoute requiredRole="student">
              <StudentSkillsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student-dashboard/projects"
          element={
            <ProtectedRoute requiredRole="student">
              <StudentProjectsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student-dashboard/certifications"
          element={
            <ProtectedRoute requiredRole="student">
              <StudentCertificationsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student-dashboard/coding"
          element={
            <ProtectedRoute requiredRole="student">
              <StudentCodingPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student-dashboard/github"
          element={
            <ProtectedRoute requiredRole="student">
              <StudentGithubPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student-dashboard/achievements"
          element={
            <ProtectedRoute requiredRole="student">
              <StudentAchievementsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student-dashboard/resume"
          element={
            <ProtectedRoute requiredRole="student">
              <StudentResumePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student-dashboard/settings"
          element={
            <ProtectedRoute requiredRole="student">
              <StudentSettingsPage />
            </ProtectedRoute>
          }
        />

        {/* Protected Recruiter Dashboard */}
        <Route
          path="/recruiter-dashboard"
          element={
            <ProtectedRoute requiredRole="recruiter">
              <RecruiterOverviewPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/recruiter-dashboard/discover"
          element={
            <ProtectedRoute requiredRole="recruiter">
              <RecruiterDiscoverPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/recruiter-dashboard/search"
          element={
            <ProtectedRoute requiredRole="recruiter">
              <RecruiterSearchPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/recruiter-dashboard/saved"
          element={
            <ProtectedRoute requiredRole="recruiter">
              <RecruiterSavedPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/recruiter-dashboard/shortlisted"
          element={
            <ProtectedRoute requiredRole="recruiter">
              <RecruiterShortlistedPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/recruiter-dashboard/candidate/:slug"
          element={
            <ProtectedRoute requiredRole="recruiter">
              <RecruiterCandidatePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/recruiter-dashboard/settings"
          element={
            <ProtectedRoute requiredRole="recruiter">
              <RecruiterSettingsPage />
            </ProtectedRoute>
          }
        />

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
