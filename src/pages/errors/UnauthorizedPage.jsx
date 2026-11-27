import { Link } from 'react-router-dom';
import Button from '../../components/common/Button';

const UnauthorizedPage = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-rose-600">403 Forbidden</p>
      <h1 className="mt-2 text-3xl font-bold text-[#0F172A]">Unauthorized Access</h1>
      <p className="mt-2 max-w-md text-sm text-slate-600">
        You do not have permission to view this page with your current role.
      </p>
      <Link to="/dashboard" className="mt-6">
        <Button>Return to Dashboard</Button>
      </Link>
    </div>
  );
};

export default UnauthorizedPage;
