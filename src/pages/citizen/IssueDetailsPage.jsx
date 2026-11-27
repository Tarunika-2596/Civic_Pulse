import { Link, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import IssueComments from '../../components/issues/IssueComments';
import IssueImageGallery from '../../components/issues/IssueImageGallery';
import IssueInfo from '../../components/issues/IssueInfo';
import IssueLocation from '../../components/issues/IssueLocation';
import IssueSupport from '../../components/issues/IssueSupport';
import IssueTimeline from '../../components/issues/IssueTimeline';
import ResolutionDetails from '../../components/issues/ResolutionDetails';
import PageHeader from '../../components/layout/PageHeader';
import { selectIssueById } from '../../features/issues/issueSelectors';
import { addIssueComment, upvoteIssue } from '../../features/issues/issuesSlice';
import useAuth from '../../hooks/useAuth';

const IssueDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const { user } = useAuth();
  const issue = useAppSelector(selectIssueById(id));

  if (!issue) {
    return (
      <EmptyState
        title="Issue not found"
        description={`No civic issue found with ID ${id}.`}
        action={
          <Link to="/my-issues">
            <Button variant="outline">Back to Issues</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Issue ${issue.id}`}
        subtitle="Detailed status, location, and community updates."
        actions={
          <Link to="/my-issues">
            <Button variant="outline">Back to List</Button>
          </Link>
        }
      />
      <IssueInfo issue={issue} />
      <IssueSupport upvotes={issue.upvotes} onUpvote={() => dispatch(upvoteIssue(issue.id))} />
      <ResolutionDetails resolution={issue.resolution} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <IssueLocation location={issue.location} />
        <IssueImageGallery images={issue.images} />
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <IssueTimeline timeline={issue.timeline} />
        <IssueComments
          comments={issue.comments}
          onAddComment={(text) =>
            dispatch(
              addIssueComment({
                issueId: issue.id,
                comment: {
                  authorName: user?.name || 'Citizen',
                  role: user?.role || 'citizen',
                  text,
                },
              })
            )
          }
        />
      </div>
    </div>
  );
};

export default IssueDetailsPage;
