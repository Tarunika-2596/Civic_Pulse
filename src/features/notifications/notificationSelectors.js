export const selectNotifications = (state) => state.notifications.items;
export const selectNotificationPanelOpen = (state) => state.notifications.panelOpen;
export const selectUnreadNotificationsCount = (state) =>
  state.notifications.items.filter((item) => !item.read).length;
