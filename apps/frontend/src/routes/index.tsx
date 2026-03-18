import { Navigate, Route, Routes } from 'react-router-dom';

import { DashboardLayout } from '@/layouts/DashboardLayout';
import { AuthLayout } from '@/layouts/AuthLayout';
import { LoginPage } from '@/pages/auth/LoginPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';
import { ForgotPasswordPage } from '@/pages/auth/ForgotPasswordPage';
import VerifyEmailPage from '@/pages/auth/VerifyEmailPage';
import ResetPasswordPage from '@/pages/auth/ResetPasswordPage';
import GoogleCallbackPage from '@/pages/auth/GoogleCallbackPage';
import { DashboardPage } from '@/pages/dashboard/DashboardPage';
import { StudentsPage } from '@/pages/dashboard/StudentsPage';
import { TeachersPage } from '@/pages/dashboard/TeachersPage';
import { CentersPage } from '@/pages/dashboard/CentersPage';
import { BatchesPage } from '@/pages/dashboard/BatchesPage';
import { AttendancePage } from '@/pages/dashboard/AttendancePage';
import { FeesPage } from '@/pages/dashboard/FeesPage';
import { InvoicesPage } from '@/pages/dashboard/InvoicesPage';
import { PaymentsPage } from '@/pages/dashboard/PaymentsPage';
import { NotificationsPage } from '@/pages/dashboard/NotificationsPage';
import { SettingsPage } from '@/pages/dashboard/SettingsPage';
import { AdminsPage } from '@/pages/dashboard/AdminsPage';
import { useAuthStore } from '@/stores/authStore';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore();
  return !isAuthenticated ? <>{children}</> : <Navigate to="/dashboard" replace />;
}

export function AppRoutes() {
  return (
    <Routes>
      {/* Auth Routes */}
      <Route
        path="/login"
        element={
          <PublicRoute>
            <AuthLayout>
              <LoginPage />
            </AuthLayout>
          </PublicRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicRoute>
            <AuthLayout>
              <RegisterPage />
            </AuthLayout>
          </PublicRoute>
        }
      />
      <Route
        path="/forgot-password"
        element={
          <PublicRoute>
            <AuthLayout>
              <ForgotPasswordPage />
            </AuthLayout>
          </PublicRoute>
        }
      />
      <Route path="/verify-email/:token" element={<VerifyEmailPage />} />
      <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
      <Route path="/auth/google" element={<GoogleCallbackPage />} />

      {/* Dashboard Routes */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <DashboardLayout>
              <DashboardPage />
            </DashboardLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/students"
        element={
          <PrivateRoute>
            <DashboardLayout>
              <StudentsPage />
            </DashboardLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/teachers"
        element={
          <PrivateRoute>
            <DashboardLayout>
              <TeachersPage />
            </DashboardLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/batches"
        element={
          <PrivateRoute>
            <DashboardLayout>
              <BatchesPage />
            </DashboardLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/centers"
        element={
          <PrivateRoute>
            <DashboardLayout>
              <CentersPage />
            </DashboardLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/attendance"
        element={
          <PrivateRoute>
            <DashboardLayout>
              <AttendancePage />
            </DashboardLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/fees"
        element={
          <PrivateRoute>
            <DashboardLayout>
              <FeesPage />
            </DashboardLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/invoices"
        element={
          <PrivateRoute>
            <DashboardLayout>
              <InvoicesPage />
            </DashboardLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/payments"
        element={
          <PrivateRoute>
            <DashboardLayout>
              <PaymentsPage />
            </DashboardLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/notifications"
        element={
          <PrivateRoute>
            <DashboardLayout>
              <NotificationsPage />
            </DashboardLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <PrivateRoute>
            <DashboardLayout>
              <SettingsPage />
            </DashboardLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/admins"
        element={
          <PrivateRoute>
            <DashboardLayout>
              <AdminsPage />
            </DashboardLayout>
          </PrivateRoute>
        }
      />

      {/* Default redirect */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
