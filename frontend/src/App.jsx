import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import AuthPage from './pages/AuthPage';
import StudentDashboard from './pages/StudentDashboard';
import FacultyDashboard from './pages/FacultyDashboard';
import ProblemDetail from './pages/ProblemDetail';
import ModulesPage from './pages/ModulesPage';
import AssignmentsPage from './pages/AssignmentsPage';
import PracticePage from './pages/PracticePage';
import AptitudePage from './pages/AptitudePage';

function ProtectedRoute({ children, role }) {
  const { user } = useAuth();
  const location = window.location.pathname;
  
  if (!user || !user.role) {
    console.log('ProtectedRoute: No user or role, redirecting to login');
    return <Navigate to="/" replace />;
  }
  
  if (role && user.role !== role) {
    const target = user.role === 'faculty' ? '/faculty' : '/dashboard';
    if (location === target) return children; // Prevent self-loop if already there
    console.log(`ProtectedRoute: Role mismatch (${user.role} vs ${role}). Redirecting to ${target}`);
    return <Navigate to={target} replace />;
  }
  
  return children;
}

function AppRoutes() {
  const { user } = useAuth();
  console.log('App Rendering:', { user: !!user, role: user?.role });

  return (
    <Routes>
      <Route path="/" element={
        user && user.role ? (
          <Navigate to={user.role === 'faculty' ? '/faculty' : '/dashboard'} replace />
        ) : (
          <AuthPage />
        )
      } />
      <Route path="/dashboard" element={
        <ProtectedRoute role="student"><StudentDashboard /></ProtectedRoute>
      } />
      <Route path="/faculty" element={
        <ProtectedRoute role="faculty"><FacultyDashboard /></ProtectedRoute>
      } />
      <Route path="/problem/:id" element={
        <ProtectedRoute><ProblemDetail /></ProtectedRoute>
      } />
      <Route path="/modules" element={
        <ProtectedRoute><ModulesPage /></ProtectedRoute>
      } />
      <Route path="/assignments" element={
        <ProtectedRoute><AssignmentsPage /></ProtectedRoute>
      } />
      <Route path="/practice" element={
        <ProtectedRoute><PracticePage /></ProtectedRoute>
      } />
      <Route path="/aptitude" element={
        <ProtectedRoute><AptitudePage /></ProtectedRoute>
      } />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
