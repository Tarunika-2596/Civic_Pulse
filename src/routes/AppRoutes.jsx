import { Route, Routes } from 'react-router-dom';
import AuthLayout from '../components/layout/AuthLayout';
import DashboardLayout from '../components/layout/DashboardLayout';
import PublicLayout from '../components/layout/PublicLayout';
import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminManagementPage from '../pages/admin/AdminManagementPage';
import CitizenDashboard from '../pages/citizen/CitizenDashboard';
import CommunityMapPage from '../pages/citizen/CommunityMapPage';
import IssueDetailsPage from '../pages/citizen/IssueDetailsPage';
import MyIssuesPage from '../pages/citizen/MyIssuesPage';
import ProfilePage from '../pages/citizen/ProfilePage';
import ReportIssuePage from '../pages/citizen/ReportIssuePage';
import DepartmentDashboard from '../pages/department/DepartmentDashboard';
import NotFoundPage from '../pages/errors/NotFoundPage';
import UnauthorizedPage from '../pages/errors/UnauthorizedPage';
import ModeratorDashboard from '../pages/moderator/ModeratorDashboard';
import LandingPage from '../pages/public/LandingPage';
import LoginPage from '../pages/public/LoginPage';
import RegisterPage from '../pages/public/RegisterPage';
import { ROLES } from '../utils/constants';
import ProtectedRoute from './ProtectedRoute';
import RoleProtectedRoute from './RoleProtectedRoute';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/map" element={<CommunityMapPage />} />
      </Route>

      {/* Auth Routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<CitizenDashboard />} />
          <Route path="/report" element={<ReportIssuePage />} />
          <Route path="/my-issues" element={<MyIssuesPage />} />
          <Route path="/issues/:id" element={<IssueDetailsPage />} />
          <Route path="/profile" element={<ProfilePage />} />

          {/* Moderator Routes */}
          <Route element={<RoleProtectedRoute allowedRoles={[ROLES.MODERATOR, ROLES.ADMIN]} />}>
            <Route path="/moderator" element={<ModeratorDashboard />} />
          </Route>

          {/* Department Routes */}
          <Route element={<RoleProtectedRoute allowedRoles={[ROLES.DEPARTMENT, ROLES.ADMIN]} />}>
            <Route path="/department" element={<DepartmentDashboard />} />
          </Route>

          {/* Admin Routes */}
          <Route element={<RoleProtectedRoute allowedRoles={[ROLES.ADMIN]} />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/management" element={<AdminManagementPage />} />
          </Route>
        </Route>
      </Route>

      {/* Error Routes */}
      <Route path="/unauthorized" element={<UnauthorizedPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRoutes;
