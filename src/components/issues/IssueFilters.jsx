import { ISSUE_SEVERITIES, ISSUE_STATUSES } from '../../utils/constants';
import FilterDropdown from '../common/FilterDropdown';
import SearchBar from '../common/SearchBar';

const STATUS_OPTIONS = [
  { value: 'all', label: 'All Statuses' },
  { value: ISSUE_STATUSES.PENDING, label: 'Pending' },
  { value: ISSUE_STATUSES.VERIFIED, label: 'Verified' },
  { value: ISSUE_STATUSES.IN_PROGRESS, label: 'In Progress' },
  { value: ISSUE_STATUSES.RESOLVED, label: 'Resolved' },
];

const SEVERITY_OPTIONS = [
  { value: 'all', label: 'All Severities' },
  { value: ISSUE_SEVERITIES.LOW, label: 'Low' },
  { value: ISSUE_SEVERITIES.MEDIUM, label: 'Medium' },
  { value: ISSUE_SEVERITIES.HIGH, label: 'High' },
  { value: ISSUE_SEVERITIES.CRITICAL, label: 'Critical' },
];

const IssueFilters = ({ filters, onChange }) => {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <SearchBar
        value={filters.search}
        onChange={(search) => onChange?.({ search })}
        placeholder="Search issues by title or address..."
        className="w-full sm:max-w-xs"
      />
      <div className="flex flex-wrap items-center gap-3">
        <FilterDropdown
          label="Status"
          value={filters.status}
          onChange={(status) => onChange?.({ status })}
          options={STATUS_OPTIONS}
        />
        <FilterDropdown
          label="Severity"
          value={filters.severity}
          onChange={(severity) => onChange?.({ severity })}
          options={SEVERITY_OPTIONS}
        />
      </div>
    </div>
  );
};

export default IssueFilters;
