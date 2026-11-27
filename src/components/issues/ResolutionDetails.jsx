import { CheckCircle2 } from 'lucide-react';
import { formatDateTime } from '../../utils/dateUtils';

const ResolutionDetails = ({ resolution }) => {
  if (!resolution) return null;

  return (
    <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5">
      <div className="flex items-center gap-2 text-emerald-700">
        <CheckCircle2 className="h-5 w-5" />
        <h3 className="text-base font-semibold">Resolution Summary</h3>
      </div>
      <p className="mt-2 text-sm text-emerald-900">{resolution.summary}</p>
      <p className="mt-2 text-xs text-emerald-700">
        Resolved by {resolution.resolvedBy} on {formatDateTime(resolution.resolvedAt)}
      </p>
    </div>
  );
};

export default ResolutionDetails;
