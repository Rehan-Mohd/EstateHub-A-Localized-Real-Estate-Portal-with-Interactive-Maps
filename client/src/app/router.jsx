import { createBrowserRouter } from 'react-router-dom';

import Home from '../pages/Home/Home.jsx';
import NotFound from '../pages/NotFound/NotFound.jsx';
import Unauthorized from '../pages/Unauthorized/Unauthorized.jsx';
import Dashboard from '../pages/Dashboard/Dashboard.jsx';
import LoginPage from '../features/auth/pages/LoginPage/LoginPage.jsx';
import RegisterPage from '../features/auth/pages/RegisterPage/RegisterPage.jsx';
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
