import { useAppDispatch, useAppSelector } from '../../app/hooks';
import {
  selectNotificationPanelOpen,
  selectNotifications,
} from '../../features/notifications/notificationSelectors';
import {
  markAllAsRead,
  markAsRead,
  setNotificationPanelOpen,
} from '../../features/notifications/notificationsSlice';
import NotificationItem from './NotificationItem';

const NotificationPanel = () => {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector(selectNotificationPanelOpen);
  const notifications = useAppSelector(selectNotifications);

  if (!isOpen) return null;

  return (
    <div className="absolute right-0 top-12 z-40 w-80 rounded-xl border border-slate-200 bg-white shadow-lg">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
        <h3 className="text-sm font-semibold text-slate-900">Notifications</h3>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => dispatch(markAllAsRead())}
            className="text-xs font-medium text-[#0D9488] hover:underline"
          >
            Mark all read
          </button>
          <button
            type="button"
            onClick={() => dispatch(setNotificationPanelOpen(false))}
            className="text-xs text-slate-400 hover:text-slate-600"
          >
            Close
          </button>
        </div>
      </div>
      <div className="max-h-80 divide-y divide-slate-100 overflow-y-auto p-2">
        {notifications.length === 0 ? (
          <p className="py-6 text-center text-sm text-slate-500">No notifications yet.</p>
        ) : (
          notifications.map((item) => (
            <NotificationItem
              key={item.id}
              notification={item}
              onRead={(id) => dispatch(markAsRead(id))}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationPanel;
