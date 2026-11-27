import { formatDate } from '../../utils/dateUtils';
import SeverityBadge from '../common/SeverityBadge';
import StatusBadge from '../common/StatusBadge';

const IssueInfo = ({ issue }) => {
  if (!issue) return null;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#0D9488]">{issue.id}</span>
        <div className="flex items-center gap-2">
          <SeverityBadge severity={issue.severity} />
          <StatusBadge status={issue.status} />
        </div>
      </div>
      <h2 className="mt-3 text-xl font-bold text-[#0F172A]">{issue.title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{issue.description}</p>
      <div className="mt-4 grid grid-cols-2 gap-4 border-t border-slate-100 pt-4 text-xs text-slate-500 sm:grid-cols-4">
        <div>
          <p className="font-medium text-slate-400">Category</p>
          <p className="mt-0.5 font-medium text-slate-800">{issue.category}</p>
        </div>
        <div>
          <p className="font-medium text-slate-400">Department</p>
          <p className="mt-0.5 font-medium text-slate-800">{issue.departmentName || 'Unassigned'}</p>
        </div>
        <div>
          <p className="font-medium text-slate-400">Reported By</p>
          <p className="mt-0.5 font-medium text-slate-800">{issue.reporterName}</p>
        </div>
        <div>
          <p className="font-medium text-slate-400">Created On</p>
          <p className="mt-0.5 font-medium text-slate-800">{formatDate(issue.createdAt)}</p>
        </div>
      </div>
    </div>
  );
};

export default IssueInfo;
