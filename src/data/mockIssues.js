import { ISSUE_SEVERITIES, ISSUE_STATUSES } from '../utils/constants';

export const mockIssues = [
  {
    id: 'CP-1001',
    title: 'Deep pothole near 100 Feet Road junction',
    description:
      'Large water-filled pothole right before the pedestrian crossing causing traffic slowdowns and two-wheeler skids.',
    category: 'Roads & Potholes',
    status: ISSUE_STATUSES.IN_PROGRESS,
    severity: ISSUE_SEVERITIES.HIGH,
    reportedBy: 'usr-1',
    reporterName: 'Aarav Sharma',
    departmentId: 'dept-1',
    departmentName: 'Public Works & Roads',
    location: {
      address: '100 Feet Road, Indiranagar, Bengaluru',
      lat: 12.9784,
      lng: 77.6408,
    },
    images: [],
    upvotes: 24,
    comments: [
      {
        id: 'cmt-1',
        authorName: 'Priya Nair',
        role: 'moderator',
        text: 'Verified and forwarded to Public Works & Roads.',
        createdAt: '2026-11-20T10:15:00Z',
      },
    ],
    timeline: [
      {
        status: ISSUE_STATUSES.PENDING,
        note: 'Issue reported by citizen.',
        timestamp: '2026-11-19T08:30:00Z',
      },
      {
        status: ISSUE_STATUSES.VERIFIED,
        note: 'Verified by moderator Priya Nair.',
        timestamp: '2026-11-20T10:15:00Z',
      },
      {
        status: ISSUE_STATUSES.IN_PROGRESS,
        note: 'Repair crew scheduled with asphalt patching unit.',
        timestamp: '2026-11-21T09:00:00Z',
      },
    ],
    createdAt: '2026-11-19T08:30:00Z',
    updatedAt: '2026-11-21T09:00:00Z',
  },
  {
    id: 'CP-1002',
    title: 'Streetlights out along 4th Block Park Lane',
    description:
      'Four consecutive LED streetlamp poles have been off for 5 nights, making the walkway unsafe after dusk.',
    category: 'Street Lighting',
    status: ISSUE_STATUSES.PENDING,
    severity: ISSUE_SEVERITIES.MEDIUM,
    reportedBy: 'usr-5',
    reporterName: 'Kabir Verma',
    departmentId: 'dept-2',
    departmentName: 'Electrical & Streetlights',
    location: {
      address: '4th Block, Koramangala, Bengaluru',
      lat: 12.9352,
      lng: 77.6245,
    },
    images: [],
    upvotes: 16,
    comments: [],
    timeline: [
      {
        status: ISSUE_STATUSES.PENDING,
        note: 'Issue submitted and awaiting moderator review.',
        timestamp: '2026-11-22T18:45:00Z',
      },
    ],
    createdAt: '2026-11-22T18:45:00Z',
    updatedAt: '2026-11-22T18:45:00Z',
  },
  {
    id: 'CP-1003',
    title: 'Overflowing community waste bin near market',
    description:
      'Garbage has not been cleared in two days and is spilling onto the footpath near the vegetable market.',
    category: 'Waste & Sanitation',
    status: ISSUE_STATUSES.RESOLVED,
    severity: ISSUE_SEVERITIES.HIGH,
    reportedBy: 'usr-1',
    reporterName: 'Aarav Sharma',
    departmentId: 'dept-3',
    departmentName: 'Solid Waste Management',
    location: {
      address: 'CMH Road Market, Indiranagar, Bengaluru',
      lat: 12.9791,
      lng: 77.6382,
    },
    images: [],
    upvotes: 31,
    comments: [
      {
        id: 'cmt-2',
        authorName: 'Vikram Patel',
        role: 'department',
        text: 'Compactor truck cleared the bin and sanitized the area.',
        createdAt: '2026-11-18T11:30:00Z',
      },
    ],
    resolution: {
      summary: 'Waste cleared and secondary collection bin placed.',
      resolvedBy: 'Solid Waste Management',
      resolvedAt: '2026-11-18T11:30:00Z',
    },
    timeline: [
      {
        status: ISSUE_STATUSES.PENDING,
        note: 'Issue reported by citizen.',
        timestamp: '2026-11-17T07:15:00Z',
      },
      {
        status: ISSUE_STATUSES.IN_PROGRESS,
        note: 'Assigned to sanitation morning shift.',
        timestamp: '2026-11-17T12:00:00Z',
      },
      {
        status: ISSUE_STATUSES.RESOLVED,
        note: 'Area cleaned and bin emptied.',
        timestamp: '2026-11-18T11:30:00Z',
      },
    ],
    createdAt: '2026-11-17T07:15:00Z',
    updatedAt: '2026-11-18T11:30:00Z',
  },
  {
    id: 'CP-1004',
    title: 'Burst water pipeline leaking onto main road',
    description:
      'Continuous clean water leakage from underground valve creating waterlogging.',
    category: 'Water & Drainage',
    status: ISSUE_STATUSES.VERIFIED,
    severity: ISSUE_SEVERITIES.CRITICAL,
    reportedBy: 'usr-5',
    reporterName: 'Kabir Verma',
    departmentId: 'dept-4',
    departmentName: 'Water Supply & Drainage',
    location: {
      address: '80 Feet Road, HAL 2nd Stage, Bengaluru',
      lat: 12.9716,
      lng: 77.6489,
    },
    images: [],
    upvotes: 42,
    comments: [],
    timeline: [
      {
        status: ISSUE_STATUSES.PENDING,
        note: 'Reported with urgent severity.',
        timestamp: '2026-11-24T06:40:00Z',
      },
      {
        status: ISSUE_STATUSES.VERIFIED,
        note: 'Escalated to Water Supply emergency team.',
        timestamp: '2026-11-24T07:20:00Z',
      },
    ],
    createdAt: '2026-11-24T06:40:00Z',
    updatedAt: '2026-11-24T07:20:00Z',
  },
];

export default mockIssues;
