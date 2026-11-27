import { Link } from 'react-router-dom';
import SeverityBadge from '../common/SeverityBadge';
import StatusBadge from '../common/StatusBadge';

const MapPopup = ({ issue }) => {
  if (!issue) return null;

  return (
    <div className="min-w-[200px] space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#0D9488]">{issue.id}</span>
        <StatusBadge status={issue.status} />
      </div>
      <p className="text-sm font-semibold text-slate-900">{issue.title}</p>
      <p className="text-xs text-slate-500">{issue.location?.address}</p>
      <div className="flex items-center justify-between pt-1">
        <SeverityBadge severity={issue.severity} />
        <Link to={`/issues/${issue.id}`} className="text-xs font-medium text-[#0D9488] underline">
          View details
        </Link>
      </div>
    </div>
  );
};

export default MapPopup;
