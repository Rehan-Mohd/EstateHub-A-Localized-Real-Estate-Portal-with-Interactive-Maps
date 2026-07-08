import { createBrowserRouter } from 'react-router-dom';

import Home from '../pages/Home/Home.jsx';
import NotFound from '../pages/NotFound/NotFound.jsx';
import LoginPage from '../features/auth/pages/LoginPage/LoginPage.jsx';
import RegisterPage from '../features/auth/pages/RegisterPage/RegisterPage.jsx';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
    errorElement: <NotFound />,
  },
  {
    path: '/auth/login',
    element: <LoginPage />,
  },
  {
    path: '/auth/register',
    element: <RegisterPage />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);
