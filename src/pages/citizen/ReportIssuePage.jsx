import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import ReportIssueForm from '../../components/forms/ReportIssueForm';
import PageHeader from '../../components/layout/PageHeader';
import useAuth from '../../hooks/useAuth';
import useIssues from '../../hooks/useIssues';
import { DEFAULT_MAP_CENTER } from '../../utils/constants';

const ReportIssuePage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { createIssue } = useIssues();

  const handleSubmit = (values) => {
    createIssue({
      title: values.title,
      category: values.category,
      severity: values.severity,
      description: values.description,
      reportedBy: user?.id || 'usr-1',
      reporterName: user?.name || 'Citizen',
      location: {
        address: values.address,
        lat: DEFAULT_MAP_CENTER[0],
        lng: DEFAULT_MAP_CENTER[1],
      },
    });
    toast.success('Issue report submitted!');
    navigate('/my-issues');
  };

  return (
    <div>
      <PageHeader
        title="Report a Civic Issue"
        subtitle="Provide accurate details and location so the right department can respond."
      />
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <ReportIssueForm onSubmit={handleSubmit} />
      </div>
    </div>
  );
};

export default ReportIssuePage;
