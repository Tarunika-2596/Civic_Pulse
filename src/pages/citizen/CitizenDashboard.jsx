import { CheckCircle2, Clock, FileText, TrendingUp } from 'lucide-react';
import IssueStatusChart from '../../components/charts/IssueStatusChart';
import ChartCard from '../../components/dashboard/ChartCard';
import DashboardGreeting from '../../components/dashboard/DashboardGreeting';
import QuickActions from '../../components/dashboard/QuickActions';
import RecentIssues from '../../components/dashboard/RecentIssues';
import StatsGrid from '../../components/dashboard/StatsGrid';
import useAuth from '../../hooks/useAuth';
import useIssues from '../../hooks/useIssues';
import { ISSUE_STATUSES } from '../../utils/constants';

const CitizenDashboard = () => {
  const { user } = useAuth();
  const { issues } = useIssues();

  const stats = [
    { title: 'Total Reports', value: issues.length, subtitle: 'Community wide', icon: FileText },
    {
      title: 'Pending Review',
      value: issues.filter((i) => i.status === ISSUE_STATUSES.PENDING).length,
      subtitle: 'Awaiting verification',
      icon: Clock,
    },
    {
      title: 'In Progress',
      value: issues.filter((i) => i.status === ISSUE_STATUSES.IN_PROGRESS).length,
      subtitle: 'Assigned to crews',
      icon: TrendingUp,
    },
    {
      title: 'Resolved',
      value: issues.filter((i) => i.status === ISSUE_STATUSES.RESOLVED).length,
      subtitle: 'Completed fixes',
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="space-y-6">
      <DashboardGreeting user={user} />
      <StatsGrid stats={stats} />
      <QuickActions />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <RecentIssues issues={issues} />
        <ChartCard title="Issue Status Breakdown" subtitle="Current distribution across statuses">
          <IssueStatusChart />
        </ChartCard>
      </div>
    </div>
  );
};

export default CitizenDashboard;
