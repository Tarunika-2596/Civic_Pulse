import { Link } from 'react-router-dom';
import { formatDate } from '../../utils/dateUtils';
import SeverityBadge from '../common/SeverityBadge';
import StatusBadge from '../common/StatusBadge';

const IssueTable = ({ issues = [] }) => {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
          <tr>
            <th className="px-4 py-3">ID</th>
            <th className="px-4 py-3">Issue</th>
            <th className="px-4 py-3">Category</th>
            <th className="px-4 py-3">Severity</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Reported</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {issues.map((issue) => (
            <tr key={issue.id} className="hover:bg-slate-50">
              <td className="px-4 py-3 font-medium text-[#0D9488]">{issue.id}</td>
              <td className="px-4 py-3">
                <Link
                  to={`/issues/${issue.id}`}
                  className="font-medium text-slate-900 hover:text-[#0D9488]"
                >
                  {issue.title}
                </Link>
              </td>
              <td className="px-4 py-3 text-slate-600">{issue.category}</td>
              <td className="px-4 py-3">
                <SeverityBadge severity={issue.severity} />
              </td>
              <td className="px-4 py-3">
                <StatusBadge status={issue.status} />
              </td>
              <td className="px-4 py-3 text-slate-500">{formatDate(issue.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default IssueTable;
