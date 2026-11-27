import { Building2, CheckCircle2, Wrench } from 'lucide-react';
import StatsGrid from '../../components/dashboard/StatsGrid';
import IssueTable from '../../components/issues/IssueTable';
import PageHeader from '../../components/layout/PageHeader';
import useIssues from '../../hooks/useIssues';
import { ISSUE_STATUSES } from '../../utils/constants';

const DepartmentDashboard = () => {
  const { issues } = useIssues();

  const stats = [
    { title: 'Assigned Queue', value: issues.length, icon: Building2 },
    {
      title: 'In Progress',
      value: issues.filter((i) => i.status === ISSUE_STATUSES.IN_PROGRESS).length,
      icon: Wrench,
    },
    {
      title: 'Resolved',
      value: issues.filter((i) => i.status === ISSUE_STATUSES.RESOLVED).length,
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Department Dashboard"
        subtitle="Manage assigned field work orders and post resolution updates."
      />
      <StatsGrid stats={stats} />
      <IssueTable issues={issues} />
    </div>
  );
};

export default DepartmentDashboard;
