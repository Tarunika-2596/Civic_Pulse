import { createSlice } from '@reduxjs/toolkit';
import { mockNotifications } from '../../data/mockNotifications';
import { generateId } from '../../utils/helpers';

const initialState = {
  items: mockNotifications,
  panelOpen: false,
};

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addNotification(state, action) {
      state.items.unshift({
        id: generateId('notif'),
        read: false,
        createdAt: new Date().toISOString(),
        ...action.payload,
      });
    },
    markAsRead(state, action) {
      const notification = state.items.find((item) => item.id === action.payload);
      if (notification) {
        notification.read = true;
      }
    },
    markAllAsRead(state) {
      state.items.forEach((item) => {
        item.read = true;
      });
    },
    toggleNotificationPanel(state) {
      state.panelOpen = !state.panelOpen;
    },
    setNotificationPanelOpen(state, action) {
      state.panelOpen = action.payload;
    },
  },
});

export const {
  addNotification,
  markAsRead,
  markAllAsRead,
  toggleNotificationPanel,
  setNotificationPanelOpen,
} = notificationsSlice.actions;

export default notificationsSlice.reducer;
