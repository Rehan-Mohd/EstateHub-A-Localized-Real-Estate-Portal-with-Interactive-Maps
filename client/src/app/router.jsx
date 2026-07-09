import { createBrowserRouter } from 'react-router-dom';

import Home from '../pages/Home/Home.jsx';
import About from '../pages/About/About.jsx';
import Contact from '../pages/Contact/Contact.jsx';
import NotFound from '../pages/NotFound/NotFound.jsx';
import Unauthorized from '../pages/Unauthorized/Unauthorized.jsx';
import Dashboard from '../pages/Dashboard/Dashboard.jsx';
import PropertiesPage from '../pages/Properties/PropertiesPage.jsx';
import PropertyDetailsPage from '../pages/Properties/PropertyDetailsPage.jsx';
import NewPropertyPage from '../pages/Properties/NewPropertyPage.jsx';
import FavoritesPage from '../pages/Favorites/FavoritesPage.jsx';
import LoginPage from '../features/auth/pages/LoginPage/LoginPage.jsx';
import RegisterPage from '../features/auth/pages/RegisterPage/RegisterPage.jsx';
import ForgotPasswordPage from '../features/auth/pages/ForgotPasswordPage/ForgotPasswordPage.jsx';
import ResetPasswordPage from '../features/auth/pages/ResetPasswordPage/ResetPasswordPage.jsx';
import VerifyEmailPage from '../features/auth/pages/VerifyEmailPage/VerifyEmailPage.jsx';
import ProtectedRoute from '../features/auth/routes/ProtectedRoute.jsx';
import GuestRoute from '../features/auth/routes/GuestRoute.jsx';
import RoleGuard from '../features/auth/routes/RoleGuard.jsx';
import MainLayout from '../layouts/MainLayout/MainLayout.jsx';
import AuthLayout from '../layouts/AuthLayout/AuthLayout.jsx';
import DashboardLayout from '../layouts/DashboardLayout/DashboardLayout.jsx';

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <MainLayout>
        <Home />
      </MainLayout>
    ),
    errorElement: <NotFound />,
  },
  {
    path: '/auth/login',
    element: (
      <AuthLayout>
        <GuestRoute>
          <LoginPage />
        </GuestRoute>
      </AuthLayout>
    ),
  },
  {
    path: '/auth/register',
    element: (
      <AuthLayout>
        <GuestRoute>
          <RegisterPage />
        </GuestRoute>
      </AuthLayout>
    ),
  },
  {
    path: '/auth/forgot-password',
    element: (
      <AuthLayout>
        <GuestRoute>
          <ForgotPasswordPage />
        </GuestRoute>
      </AuthLayout>
    ),
  },
  {
    path: '/auth/reset-password',
    element: (
      <AuthLayout>
        <GuestRoute>
          <ResetPasswordPage />
        </GuestRoute>
      </AuthLayout>
    ),
  },
  {
    path: '/auth/verify-email',
    element: (
      <AuthLayout>
        <GuestRoute>
          <VerifyEmailPage />
        </GuestRoute>
      </AuthLayout>
    ),
  },
  {
    path: '/about',
    element: (
      <MainLayout>
        <About />
      </MainLayout>
    ),
  },
  {
    path: '/contact',
    element: (
      <MainLayout>
        <Contact />
      </MainLayout>
    ),
  },
  {
    path: '/properties',
    element: (
      <MainLayout>
        <PropertiesPage />
      </MainLayout>
    ),
  },
  {
    path: '/properties/:id',
    element: (
      <MainLayout>
        <PropertyDetailsPage />
      </MainLayout>
    ),
  },
  {
    path: '/properties/new',
    element: (
      <MainLayout>
        <ProtectedRoute>
          <NewPropertyPage />
        </ProtectedRoute>
      </MainLayout>
    ),
  },
  {
    path: '/dashboard',
    element: (
      <MainLayout>
        <ProtectedRoute>
          <DashboardLayout>
            <Dashboard />
          </DashboardLayout>
        </ProtectedRoute>
      </MainLayout>
    ),
  },
  {
    path: '/favorites',
    element: (
      <MainLayout>
        <ProtectedRoute>
          <FavoritesPage />
        </ProtectedRoute>
      </MainLayout>
    ),
  },
  {
    path: '/admin',
    element: (
      <MainLayout>
        <ProtectedRoute>
          <RoleGuard allowedRoles={['ADMIN']}>
            <DashboardLayout>
              <Dashboard />
            </DashboardLayout>
          </RoleGuard>
        </ProtectedRoute>
      </MainLayout>
    ),
  },
  {
    path: '/seller',
    element: (
      <MainLayout>
        <ProtectedRoute>
          <RoleGuard allowedRoles={['SELLER']}>
            <DashboardLayout>
              <Dashboard />
            </DashboardLayout>
          </RoleGuard>
        </ProtectedRoute>
      </MainLayout>
    ),
  },
  {
    path: '/agent',
    element: (
      <MainLayout>
        <ProtectedRoute>
          <RoleGuard allowedRoles={['AGENT']}>
            <DashboardLayout>
              <Dashboard />
            </DashboardLayout>
          </RoleGuard>
        </ProtectedRoute>
      </MainLayout>
    ),
  },
  {
    path: '/unauthorized',
    element: (
      <MainLayout>
        <Unauthorized />
      </MainLayout>
    ),
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);
