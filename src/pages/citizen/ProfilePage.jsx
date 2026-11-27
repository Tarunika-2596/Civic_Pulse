import { toast } from 'sonner';
import Avatar from '../../components/common/Avatar';
import ProfileForm from '../../components/forms/ProfileForm';
import PageHeader from '../../components/layout/PageHeader';
import useAuth from '../../hooks/useAuth';
import { ROLE_LABELS } from '../../utils/constants';

const ProfilePage = () => {
  const { user, editProfile } = useAuth();

  const handleUpdate = (values) => {
    editProfile(values);
    toast.success('Profile updated successfully.');
  };

  return (
    <div className="space-y-6">
      <PageHeader title="My Profile" subtitle="Manage your CivicPulse account details." />
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-4 border-b border-slate-100 pb-6">
          <Avatar name={user?.name} size="lg" />
          <div>
            <h2 className="text-lg font-semibold text-[#0F172A]">{user?.name}</h2>
            <p className="text-sm text-slate-500">{user?.email}</p>
            <span className="mt-1 inline-block rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-[#0D9488]">
              {ROLE_LABELS[user?.role] || user?.role}
            </span>
          </div>
        </div>
        <ProfileForm defaultValues={user} onSubmit={handleUpdate} />
      </div>
    </div>
  );
};

export default ProfilePage;
