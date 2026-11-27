import { createSlice } from '@reduxjs/toolkit';
import { STORAGE_KEYS } from '../../utils/constants';
import { getStorageItem, removeStorageItem, setStorageItem } from '../../utils/storageUtils';

const storedUser = getStorageItem(STORAGE_KEYS.AUTH_USER, null);
const storedToken = getStorageItem(STORAGE_KEYS.AUTH_TOKEN, null);

const initialState = {
  user: storedUser,
  token: storedToken,
  isAuthenticated: Boolean(storedUser && storedToken),
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuthLoading(state, action) {
      state.loading = action.payload;
    },
    setAuthError(state, action) {
      state.error = action.payload;
      state.loading = false;
    },
    loginSuccess(state, action) {
      const { user, token } = action.payload;
      state.user = user;
      state.token = token;
      state.isAuthenticated = true;
      state.loading = false;
      state.error = null;
      setStorageItem(STORAGE_KEYS.AUTH_USER, user);
      setStorageItem(STORAGE_KEYS.AUTH_TOKEN, token);
    },
    updateProfile(state, action) {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        setStorageItem(STORAGE_KEYS.AUTH_USER, state.user);
      }
    },
    logout(state) {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
      removeStorageItem(STORAGE_KEYS.AUTH_USER);
      removeStorageItem(STORAGE_KEYS.AUTH_TOKEN);
    },
  },
});

export const { setAuthLoading, setAuthError, loginSuccess, updateProfile, logout } =
  authSlice.actions;

export default authSlice.reducer;
