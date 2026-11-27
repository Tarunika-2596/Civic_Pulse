import { formatRelativeTime } from '../../utils/dateUtils';

const RecentActivity = ({ activities = [] }) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="mb-4 text-base font-semibold text-[#0F172A]">Recent Activity</h3>
      {activities.length === 0 ? (
        <p className="text-sm text-slate-500">No recent updates available.</p>
      ) : (
        <ul className="space-y-3">
          {activities.map((activity, index) => (
            <li key={activity.id || index} className="flex items-start gap-3 text-sm">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#0D9488]" />
              <div>
                <p className="text-slate-800">{activity.message}</p>
                <p className="text-xs text-slate-400">{formatRelativeTime(activity.timestamp)}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default RecentActivity;
