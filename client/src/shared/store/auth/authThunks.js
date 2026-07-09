import { setUser, setLoading, setError, clearAuth } from './authSlice';
import { authService } from '../../services/auth.service';
import { axiosInstance } from '../../services/axios';

const extractUser = (payload) => payload?.data?.user || payload?.user || payload?.data || null;

export const fetchMe = () => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const res = await authService.me();
    dispatch(setUser(extractUser(res)));
  } catch (err) {
    dispatch(clearAuth());
  }
};

export const login = (payload) => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const res = await authService.login(payload);
    const token = res?.data?.accessToken;
    if (token) {
      axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
    dispatch(setUser(extractUser(res)));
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
    const token = res?.data?.accessToken;
    if (token) {
      axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
    dispatch(setUser(extractUser(res)));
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
    delete axiosInstance.defaults.headers.common['Authorization'];
    dispatch(clearAuth());
  }
};
