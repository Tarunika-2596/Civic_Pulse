import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import LoginForm from '../../components/forms/LoginForm';
import { mockUsers } from '../../data/mockUsers';
import useAuth from '../../hooks/useAuth';
import authService from '../../services/authService';
import { ROLES } from '../../utils/constants';

const ROLE_REDIRECTS = {
  [ROLES.CITIZEN]: '/dashboard',
  [ROLES.MODERATOR]: '/moderator',
  [ROLES.DEPARTMENT]: '/department',
  [ROLES.ADMIN]: '/admin',
};

const LoginPage = () => {
  const navigate = useNavigate();
  const { signIn } = useAuth();

  const handleLogin = async (values) => {
    const result = await authService.login(values);
    signIn(result);
    toast.success(`Signed in as ${result.user.name}`);
    navigate(ROLE_REDIRECTS[result.user.role] || '/dashboard');
  };

  const handleQuickDemo = (user) => {
    signIn({ user, token: `mock-jwt-${user.id}` });
    toast.success(`Signed in as ${user.name} (${user.role})`);
    navigate(ROLE_REDIRECTS[user.role] || '/dashboard');
  };

  return (
    <div>
      <h1 className="text-xl font-bold text-[#0F172A]">Sign in to CivicPulse</h1>
      <p className="mt-1 text-sm text-slate-500">Access your civic reporting workspace.</p>

      <div className="mt-6">
        <LoginForm onSubmit={handleLogin} />
      </div>

      <div className="mt-6 border-t border-slate-200 pt-4">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
          Quick Demo Accounts
        </p>
        <div className="grid grid-cols-2 gap-2">
          {mockUsers.slice(0, 4).map((demoUser) => (
            <button
              key={demoUser.id}
              type="button"
              onClick={() => handleQuickDemo(demoUser)}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium capitalize text-slate-700 transition hover:border-[#0D9488] hover:text-[#0D9488]"
            >
              {demoUser.role}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-center text-sm text-slate-500">
        Don&apos;t have an account?{' '}
        <Link to="/register" className="font-medium text-[#0D9488] hover:underline">
          Register
        </Link>
      </p>
    </div>
  );
};

export default LoginPage;
