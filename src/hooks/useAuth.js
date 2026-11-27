import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  selectAuthError,
  selectAuthLoading,
  selectCurrentUser,
  selectIsAuthenticated,
  selectUserRole,
} from '../features/auth/authSelectors';
import { loginSuccess, logout, updateProfile } from '../features/auth/authSlice';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectCurrentUser);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const role = useAppSelector(selectUserRole);
  const loading = useAppSelector(selectAuthLoading);
  const error = useAppSelector(selectAuthError);

  const signIn = useCallback(
    (payload) => {
      dispatch(loginSuccess(payload));
    },
    [dispatch]
  );

  const signOut = useCallback(() => {
    dispatch(logout());
  }, [dispatch]);

  const editProfile = useCallback(
    (payload) => {
      dispatch(updateProfile(payload));
    },
    [dispatch]
  );

  return {
    user,
    isAuthenticated,
    role,
    loading,
    error,
    signIn,
    signOut,
    editProfile,
  };
};

export default useAuth;
