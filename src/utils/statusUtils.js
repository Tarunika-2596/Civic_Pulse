import { ISSUE_SEVERITIES, ISSUE_STATUSES } from './constants';

export const STATUS_CONFIG = {
  [ISSUE_STATUSES.PENDING]: {
    label: 'Pending',
    className: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  [ISSUE_STATUSES.VERIFIED]: {
    label: 'Verified',
    className: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  [ISSUE_STATUSES.IN_PROGRESS]: {
    label: 'In Progress',
    className: 'bg-teal-50 text-teal-700 border-teal-200',
  },
  [ISSUE_STATUSES.RESOLVED]: {
    label: 'Resolved',
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  [ISSUE_STATUSES.REJECTED]: {
    label: 'Rejected',
    className: 'bg-rose-50 text-rose-700 border-rose-200',
  },
};

export const SEVERITY_CONFIG = {
  [ISSUE_SEVERITIES.LOW]: {
    label: 'Low',
    className: 'bg-slate-100 text-slate-700 border-slate-200',
  },
  [ISSUE_SEVERITIES.MEDIUM]: {
    label: 'Medium',
    className: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  [ISSUE_SEVERITIES.HIGH]: {
    label: 'High',
    className: 'bg-orange-50 text-orange-700 border-orange-200',
  },
  [ISSUE_SEVERITIES.CRITICAL]: {
    label: 'Critical',
    className: 'bg-rose-50 text-rose-700 border-rose-200',
  },
};

export const getStatusMeta = (status) =>
  STATUS_CONFIG[status] || {
    label: status || 'Unknown',
    className: 'bg-slate-100 text-slate-700 border-slate-200',
  };

export const getSeverityMeta = (severity) =>
  SEVERITY_CONFIG[severity] || {
    label: severity || 'Unknown',
    className: 'bg-slate-100 text-slate-700 border-slate-200',
  };
