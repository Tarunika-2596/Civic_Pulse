import { Link } from 'react-router-dom';
import { formatDate } from '../../utils/dateUtils';
import StatusBadge from '../common/StatusBadge';

const RecentIssues = ({ issues = [] }) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold text-[#0F172A]">Recent Issues</h3>
        <Link to="/my-issues" className="text-xs font-medium text-[#0D9488] hover:underline">
          View all
        </Link>
      </div>
      <div className="divide-y divide-slate-100">
        {issues.slice(0, 5).map((issue) => (
          <Link
            key={issue.id}
            to={`/issues/${issue.id}`}
            className="flex items-center justify-between gap-3 py-3 transition hover:bg-slate-50"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-slate-900">{issue.title}</p>
              <p className="text-xs text-slate-500">
                {issue.category} • {formatDate(issue.createdAt)}
              </p>
            </div>
            <StatusBadge status={issue.status} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RecentIssues;
