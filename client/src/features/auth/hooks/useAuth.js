import { useSelector, useDispatch } from 'react-redux';
import { fetchMe, login, logout, register } from '../../../shared/store/auth/authThunks';

export function useAuth() {
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);

  return {
    ...auth,
    login: (payload) => dispatch(login(payload)),
    register: (payload) => dispatch(register(payload)),
    logout: () => dispatch(logout()),
    fetchMe: () => dispatch(fetchMe()),
  };
}

export default useAuth;
