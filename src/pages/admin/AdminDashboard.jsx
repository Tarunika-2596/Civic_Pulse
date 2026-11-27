import { Building2, FileText, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppSelector } from '../../app/hooks';
import CategoryChart from '../../components/charts/CategoryChart';
import MonthlyIssuesChart from '../../components/charts/MonthlyIssuesChart';
import Button from '../../components/common/Button';
import ChartCard from '../../components/dashboard/ChartCard';
import StatsGrid from '../../components/dashboard/StatsGrid';
import PageHeader from '../../components/layout/PageHeader';
import { selectAllDepartments } from '../../features/departments/departmentSelectors';
import { selectAllIssues } from '../../features/issues/issueSelectors';
import { selectAllUsers } from '../../features/users/userSelectors';

const AdminDashboard = () => {
  const issues = useAppSelector(selectAllIssues);
  const users = useAppSelector(selectAllUsers);
  const departments = useAppSelector(selectAllDepartments);

  const stats = [
    { title: 'Total Issues', value: issues.length, icon: FileText },
    { title: 'Registered Users', value: users.length, icon: Users },
    { title: 'Active Departments', value: departments.length, icon: Building2 },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin Overview"
        subtitle="Platform-wide analytics, departments, and user governance."
        actions={
          <Link to="/admin/management">
            <Button>Manage Users & Departments</Button>
          </Link>
        }
      />
      <StatsGrid stats={stats} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ChartCard title="Issues by Category" subtitle="Volume across civic categories">
          <CategoryChart />
        </ChartCard>
        <ChartCard title="Monthly Reporting Trend" subtitle="Reports submitted over recent months">
          <MonthlyIssuesChart />
        </ChartCard>
      </div>
    </div>
  );
};

export default AdminDashboard;
