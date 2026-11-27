import { ROLE_LABELS } from '../../utils/constants';

const DashboardGreeting = ({ user }) => {
  return (
    <div className="mb-6 rounded-xl bg-gradient-to-r from-[#0F172A] to-[#0D9488] p-6 text-white shadow-sm">
      <p className="text-xs font-medium uppercase tracking-wider text-teal-200">
        {ROLE_LABELS[user?.role] || 'CivicPulse Member'}
      </p>
      <h2 className="mt-1 text-2xl font-bold">Welcome back, {user?.name || 'Citizen'}</h2>
      <p className="mt-1 text-sm text-slate-200">
        Monitor neighborhood reports, track progress, and collaborate on civic improvements.
      </p>
    </div>
  );
};

export default DashboardGreeting;
