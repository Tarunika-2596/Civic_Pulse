import { Bell, CheckCircle2, Info } from 'lucide-react';
import { formatRelativeTime } from '../../utils/dateUtils';
import { classNames } from '../../utils/helpers';

const NotificationItem = ({ notification, onRead }) => {
  const Icon = notification.type === 'success' ? CheckCircle2 : Info;

  return (
    <button
      type="button"
      onClick={() => onRead?.(notification.id)}
      className={classNames(
        'flex w-full items-start gap-3 rounded-lg p-3 text-left transition hover:bg-slate-50',
        !notification.read && 'bg-teal-50/50'
      )}
    >
      <span className="mt-0.5 rounded-full bg-[#0D9488]/10 p-1.5 text-[#0D9488]">
        {notification.type ? <Icon className="h-4 w-4" /> : <Bell className="h-4 w-4" />}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-sm font-medium text-slate-900">{notification.title}</p>
          {!notification.read && <span className="h-2 w-2 shrink-0 rounded-full bg-[#0D9488]" />}
        </div>
        <p className="mt-0.5 text-xs text-slate-600">{notification.message}</p>
        <p className="mt-1 text-[11px] text-slate-400">
          {formatRelativeTime(notification.createdAt)}
        </p>
      </div>
    </button>
  );
};

export default NotificationItem;
