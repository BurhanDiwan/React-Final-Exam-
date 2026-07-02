import { createSlice } from '@reduxjs/toolkit';

const initialUser = JSON.parse(localStorage.getItem('user')) || null;
const initialAuth = !!localStorage.getItem('isAuthenticated');

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    isAuthenticated: initialAuth,
    user: initialUser,
    loading: false,
    error: null
  },
  reducers: {
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload;
      state.error = null;
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('user', JSON.stringify(action.payload));
    },
    loginFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.error = null;
      localStorage.removeItem('isAuthenticated');
      localStorage.removeItem('user');
    }
  }
});

export const { loginStart, loginSuccess, loginFailure, logout } = authSlice.actions;

export const loginUser = (credentials) => async (dispatch) => {
  dispatch(loginStart());
  try {
    if (credentials.username === 'admin' && credentials.password === 'admin123') {
      const user = { username: 'admin', name: 'System Administrator', role: 'Admin' };
      dispatch(loginSuccess(user));
      return { success: true };
    } else {
      dispatch(loginFailure('Invalid username or password. (Hint: admin / admin123)'));
      return { success: false, error: 'Invalid username or password' };
    }
  } catch {
    dispatch(loginFailure('Login failed'));
    return { success: false, error: 'Login failed' };
  }
};

export default authSlice.reducer;
