import { AlertTriangle, CheckCircle, Shield } from 'lucide-react';
import StatsGrid from '../../components/dashboard/StatsGrid';
import IssueTable from '../../components/issues/IssueTable';
import PageHeader from '../../components/layout/PageHeader';
import useIssues from '../../hooks/useIssues';
import { ISSUE_STATUSES } from '../../utils/constants';

const ModeratorDashboard = () => {
  const { issues } = useIssues();

  const stats = [
    {
      title: 'Awaiting Verification',
      value: issues.filter((i) => i.status === ISSUE_STATUSES.PENDING).length,
      icon: AlertTriangle,
    },
    {
      title: 'Verified Issues',
      value: issues.filter((i) => i.status === ISSUE_STATUSES.VERIFIED).length,
      icon: CheckCircle,
    },
    {
      title: 'Total Monitored',
      value: issues.length,
      icon: Shield,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Moderator Desk"
        subtitle="Review incoming reports, verify authenticity, and route to departments."
      />
      <StatsGrid stats={stats} />
      <IssueTable issues={issues} />
    </div>
  );
};

export default ModeratorDashboard;
