import { Link } from 'react-router-dom';
import Button from '../../components/common/Button';
import IssueFilters from '../../components/issues/IssueFilters';
import IssueList from '../../components/issues/IssueList';
import PageHeader from '../../components/layout/PageHeader';
import useIssues from '../../hooks/useIssues';

const MyIssuesPage = () => {
  const { filteredIssues, filters, updateFilters } = useIssues();

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Issues"
        subtitle="Browse and track submitted civic issue reports."
        actions={
          <Link to="/report">
            <Button>New Report</Button>
          </Link>
        }
      />
      <IssueFilters filters={filters} onChange={updateFilters} />
      <IssueList issues={filteredIssues} />
    </div>
  );
};

export default MyIssuesPage;
