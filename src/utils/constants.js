export const APP_NAME = 'CivicPulse';

export const ROLES = {
  CITIZEN: 'citizen',
  MODERATOR: 'moderator',
  DEPARTMENT: 'department',
  ADMIN: 'admin',
};

export const ROLE_LABELS = {
  [ROLES.CITIZEN]: 'Citizen',
  [ROLES.MODERATOR]: 'Moderator',
  [ROLES.DEPARTMENT]: 'Department Officer',
  [ROLES.ADMIN]: 'Administrator',
};

export const ISSUE_STATUSES = {
  PENDING: 'pending',
  VERIFIED: 'verified',
  IN_PROGRESS: 'in_progress',
  RESOLVED: 'resolved',
  REJECTED: 'rejected',
};

export const ISSUE_SEVERITIES = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical',
};

export const DEFAULT_MAP_CENTER = [12.9716, 77.5946];
export const DEFAULT_MAP_ZOOM = 12;

export const STORAGE_KEYS = {
  AUTH_USER: 'civicpulse_auth_user',
  AUTH_TOKEN: 'civicpulse_auth_token',
};
