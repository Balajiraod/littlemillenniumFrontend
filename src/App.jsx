import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { SnackbarProvider } from 'notistack';
import theme from './theme';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/common/Layout';
import LoginPage from './pages/Login';
import LoadingSpinner from './components/common/LoadingSpinner';

import AdminDashboard from './components/dashboard/AdminDashboard';
import ParentDashboard from './components/dashboard/ParentDashboard';
import ChildList from './components/children/ChildList';
import ChildProfile from './components/children/ChildProfile';
import AdmissionForm from './components/children/AdmissionForm';
import AttendanceMarker from './components/attendance/AttendanceMarker';
import TeacherManagement from './components/teachers/TeacherManagement';
import FeeManagement from './components/fees/FeeManagement';
import ParentPortal from './components/parents/ParentPortal';
import ProgressReport from './components/reports/ProgressReport';

const ProtectedRoute = ({ children, roles }) => {
  const { user, loading, isAuthenticated } = useAuth();
  if (loading) return <LoadingSpinner />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user?.role)) return <Navigate to="/dashboard" replace />;
  return children;
};

const DashboardRouter = () => {
  const { user } = useAuth();
  if (user?.role === 'parent') return <ParentDashboard />;
  return <AdminDashboard />;
};

const AppRoutes = () => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <LoadingSpinner />;

  return (
    <Routes>
      <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" /> : <LoginPage />} />

      <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<Navigate to="/dashboard" />} />
        <Route path="dashboard" element={<DashboardRouter />} />

        <Route path="children" element={
          <ProtectedRoute roles={['super-admin', 'branch-admin', 'teacher']}>
            <ChildList />
          </ProtectedRoute>
        } />
        <Route path="children/new" element={
          <ProtectedRoute roles={['super-admin', 'branch-admin']}>
            <AdmissionForm />
          </ProtectedRoute>
        } />
        <Route path="children/:id" element={<ChildProfile />} />

        <Route path="attendance" element={
          <ProtectedRoute roles={['super-admin', 'branch-admin', 'teacher']}>
            <AttendanceMarker />
          </ProtectedRoute>
        } />

        <Route path="teachers" element={
          <ProtectedRoute roles={['super-admin', 'branch-admin']}>
            <TeacherManagement />
          </ProtectedRoute>
        } />

        <Route path="fees" element={
          <ProtectedRoute roles={['super-admin', 'branch-admin', 'accountant', 'parent']}>
            <FeeManagement />
          </ProtectedRoute>
        } />

        <Route path="parent-portal" element={
          <ProtectedRoute roles={['parent']}>
            <ParentPortal />
          </ProtectedRoute>
        } />

        <Route path="reports" element={<ProgressReport />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SnackbarProvider maxSnack={3} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        autoHideDuration={4000}>
        <BrowserRouter>
          <AuthProvider>
            <AppRoutes />
          </AuthProvider>
        </BrowserRouter>
      </SnackbarProvider>
    </ThemeProvider>
  );
}
