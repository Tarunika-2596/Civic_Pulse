import EmptyState from '../common/EmptyState';
import IssueCard from './IssueCard';

const IssueList = ({ issues = [] }) => {
  if (issues.length === 0) {
    return (
      <EmptyState
        title="No issues found"
        description="Try adjusting your search or filter criteria, or submit a new civic issue."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {issues.map((issue) => (
        <IssueCard key={issue.id} issue={issue} />
      ))}
    </div>
  );
};

export default IssueList;
