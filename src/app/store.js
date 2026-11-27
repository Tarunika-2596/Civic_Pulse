import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import issuesReducer from '../features/issues/issuesSlice';
import usersReducer from '../features/users/usersSlice';
import departmentsReducer from '../features/departments/departmentsSlice';
import notificationsReducer from '../features/notifications/notificationsSlice';
import uiReducer from '../features/ui/uiSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    issues: issuesReducer,
    users: usersReducer,
    departments: departmentsReducer,
    notifications: notificationsReducer,
    ui: uiReducer,
  },
});

export default store;
