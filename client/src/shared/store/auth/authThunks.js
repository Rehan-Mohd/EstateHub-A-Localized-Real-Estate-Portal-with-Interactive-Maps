import { setUser, setLoading, setError, clearAuth } from './authSlice';
import { authService } from '../../services/auth.service';

export const fetchMe = () => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const res = await authService.me();
    dispatch(setUser(res.data || null));
  } catch (err) {
    dispatch(clearAuth());
  }
};

export const login = (payload) => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const res = await authService.login(payload);
    // server should set httpOnly cookie and provide user in response
    dispatch(setUser(res.data || null));
    return res;
  } catch (err) {
    dispatch(setError(err?.response?.data?.message || err.message));
    throw err;
  }
};

export const register = (payload) => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const res = await authService.register(payload);
    dispatch(setUser(res.data || null));
    return res;
  } catch (err) {
    dispatch(setError(err?.response?.data?.message || err.message));
    throw err;
  }
};

export const logout = () => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    await authService.logout();
  } finally {
    dispatch(clearAuth());
  }
};
