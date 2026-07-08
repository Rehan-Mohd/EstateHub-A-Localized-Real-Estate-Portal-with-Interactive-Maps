import { createBrowserRouter } from 'react-router-dom';

import Home from '../pages/Home/Home.jsx';
import NotFound from '../pages/NotFound/NotFound.jsx';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
    errorElement: <NotFound />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);
