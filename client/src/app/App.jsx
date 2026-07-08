import React, { useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { fetchMe } from '../shared/store/auth/authThunks';

import { router } from './router.jsx';

export default function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchMe());
  }, [dispatch]);

  return <RouterProvider router={router} />;
}
