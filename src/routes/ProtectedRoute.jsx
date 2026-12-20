import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function ProtectedRoute({ requiredRole, children }) {
  const { isAuthenticated, role } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to={requiredRole === 'recruiter' ? '/login/recruiter' : '/login/student'} replace />;
  }

  if (requiredRole && role !== requiredRole) {
    return (
      <Navigate
        to={role === 'recruiter' ? '/recruiter-dashboard' : '/student-dashboard'}
        replace
      />
    );
  }

  return children;
}
