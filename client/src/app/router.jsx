import { createBrowserRouter } from 'react-router-dom';

import Home from '../pages/Home/Home.jsx';
import NotFound from '../pages/NotFound/NotFound.jsx';
import Unauthorized from '../pages/Unauthorized/Unauthorized.jsx';
import Dashboard from '../pages/Dashboard/Dashboard.jsx';
import PropertiesPage from '../pages/Properties/PropertiesPage.jsx';
import PropertyDetailsPage from '../pages/Properties/PropertyDetailsPage.jsx';
import NewPropertyPage from '../pages/Properties/NewPropertyPage.jsx';
import LoginPage from '../features/auth/pages/LoginPage/LoginPage.jsx';
import RegisterPage from '../features/auth/pages/RegisterPage/RegisterPage.jsx';
import ForgotPasswordPage from '../features/auth/pages/ForgotPasswordPage/ForgotPasswordPage.jsx';
import ResetPasswordPage from '../features/auth/pages/ResetPasswordPage/ResetPasswordPage.jsx';
import VerifyEmailPage from '../features/auth/pages/VerifyEmailPage/VerifyEmailPage.jsx';
import ProtectedRoute from '../features/auth/routes/ProtectedRoute.jsx';
import GuestRoute from '../features/auth/routes/GuestRoute.jsx';
import RoleGuard from '../features/auth/routes/RoleGuard.jsx';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
    errorElement: <NotFound />,
  },
  {
    path: '/auth/login',
    element: (
      <GuestRoute>
        <LoginPage />
      </GuestRoute>
    ),
  },
  {
    path: '/auth/register',
    element: (
      <GuestRoute>
        <RegisterPage />
      </GuestRoute>
    ),
  },
  {
    path: '/auth/forgot-password',
    element: (
      <GuestRoute>
        <ForgotPasswordPage />
      </GuestRoute>
    ),
  },
  {
    path: '/auth/reset-password',
    element: (
      <GuestRoute>
        <ResetPasswordPage />
      </GuestRoute>
    ),
  },
  {
    path: '/auth/verify-email',
    element: (
      <GuestRoute>
        <VerifyEmailPage />
      </GuestRoute>
    ),
  },
  {
    path: '/properties',
    element: <PropertiesPage />,
  },
  {
    path: '/properties/:id',
    element: <PropertyDetailsPage />,
  },
  {
    path: '/properties/new',
    element: (
      <ProtectedRoute>
        <NewPropertyPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/dashboard',
    element: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin',
    element: (
      <ProtectedRoute>
        <RoleGuard allowedRoles={['ADMIN']}>
          <Dashboard />
        </RoleGuard>
      </ProtectedRoute>
    ),
  },
  {
    path: '/seller',
    element: (
      <ProtectedRoute>
        <RoleGuard allowedRoles={['SELLER']}>
          <Dashboard />
        </RoleGuard>
      </ProtectedRoute>
    ),
  },
  {
    path: '/agent',
    element: (
      <ProtectedRoute>
        <RoleGuard allowedRoles={['AGENT']}>
          <Dashboard />
        </RoleGuard>
      </ProtectedRoute>
    ),
  },
  {
    path: '/unauthorized',
    element: <Unauthorized />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);
