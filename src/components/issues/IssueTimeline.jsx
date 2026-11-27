import { formatDateTime } from '../../utils/dateUtils';
import StatusBadge from '../common/StatusBadge';

const IssueTimeline = ({ timeline = [] }) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="mb-4 text-base font-semibold text-[#0F172A]">Status Timeline</h3>
      {timeline.length === 0 ? (
        <p className="text-sm text-slate-500">No timeline entries yet.</p>
      ) : (
        <ol className="space-y-4 border-l-2 border-slate-200 pl-4">
          {timeline.map((entry, index) => (
            <li key={index} className="relative">
              <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#0D9488]" />
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={entry.status} />
                <span className="text-xs text-slate-400">{formatDateTime(entry.timestamp)}</span>
              </div>
              <p className="mt-1 text-sm text-slate-700">{entry.note}</p>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
};

export default IssueTimeline;
