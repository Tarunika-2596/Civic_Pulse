import { MapPin, ThumbsUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatDate } from '../../utils/dateUtils';
import { truncateText } from '../../utils/helpers';
import SeverityBadge from '../common/SeverityBadge';
import StatusBadge from '../common/StatusBadge';

const IssueCard = ({ issue }) => {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#0D9488]/40">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#0D9488]">{issue.id}</span>
          <div className="flex items-center gap-1.5">
            <SeverityBadge severity={issue.severity} />
            <StatusBadge status={issue.status} />
          </div>
        </div>
        <Link to={`/issues/${issue.id}`} className="mt-3 block">
          <h3 className="text-base font-semibold text-[#0F172A] hover:text-[#0D9488]">
            {issue.title}
          </h3>
        </Link>
        <p className="mt-1.5 text-sm text-slate-600">{truncateText(issue.description, 110)}</p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
        <span className="flex items-center gap-1 truncate">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          <span className="truncate">{issue.location?.address || 'Location pinned'}</span>
        </span>
        <div className="flex items-center gap-3 shrink-0">
          <span className="flex items-center gap-1">
            <ThumbsUp className="h-3.5 w-3.5" />
            {issue.upvotes ?? 0}
          </span>
          <span>{formatDate(issue.createdAt)}</span>
        </div>
      </div>
    </div>
  );
};

export default IssueCard;
