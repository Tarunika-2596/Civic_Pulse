import { ISSUE_STATUSES } from '../../utils/constants';
import FilterDropdown from '../common/FilterDropdown';

const STATUS_OPTIONS = [
  { value: 'all', label: 'All Issues' },
  { value: ISSUE_STATUSES.PENDING, label: 'Pending' },
  { value: ISSUE_STATUSES.VERIFIED, label: 'Verified' },
  { value: ISSUE_STATUSES.IN_PROGRESS, label: 'In Progress' },
  { value: ISSUE_STATUSES.RESOLVED, label: 'Resolved' },
];

const MapFilters = ({ status = 'all', onStatusChange }) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-medium text-slate-700">Filter Map Pins</p>
      <FilterDropdown
        label="Status"
        value={status}
        onChange={onStatusChange}
        options={STATUS_OPTIONS}
      />
    </div>
  );
};

export default MapFilters;
