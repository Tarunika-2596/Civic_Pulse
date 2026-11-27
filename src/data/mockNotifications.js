export const mockNotifications = [
  {
    id: 'notif-1',
    title: 'Issue CP-1001 is In Progress',
    message: 'Public Works & Roads has scheduled a repair crew for 100 Feet Road.',
    type: 'info',
    read: false,
    issueId: 'CP-1001',
    createdAt: '2026-11-21T09:05:00Z',
  },
  {
    id: 'notif-2',
    title: 'Issue CP-1003 Resolved',
    message: 'Solid Waste Management marked your sanitation report as resolved.',
    type: 'success',
    read: false,
    issueId: 'CP-1003',
    createdAt: '2026-11-18T11:35:00Z',
  },
  {
    id: 'notif-3',
    title: 'New Comment on CP-1001',
    message: 'Moderator Priya Nair added an update to your report.',
    type: 'update',
    read: true,
    issueId: 'CP-1001',
    createdAt: '2026-11-20T10:16:00Z',
  },
];

export default mockNotifications;
