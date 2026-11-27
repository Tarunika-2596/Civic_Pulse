import { Bell } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { selectUnreadNotificationsCount } from '../../features/notifications/notificationSelectors';
import { toggleNotificationPanel } from '../../features/notifications/notificationsSlice';
import NotificationPanel from './NotificationPanel';

const NotificationBell = () => {
  const dispatch = useAppDispatch();
  const unreadCount = useAppSelector(selectUnreadNotificationsCount);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => dispatch(toggleNotificationPanel())}
        className="relative rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
        aria-label="Toggle notifications"
      >
        <Bell className="h-5 w-5" />
        {unreadCount > 0 && (
          <span className="absolute right-1.5 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#0D9488] px-1 text-[10px] font-bold text-white">
            {unreadCount}
          </span>
        )}
      </button>
      <NotificationPanel />
    </div>
  );
};

export default NotificationBell;
