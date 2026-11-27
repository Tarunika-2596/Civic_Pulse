import { ShieldCheck } from 'lucide-react';
import { Link, Outlet } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-4 py-10">
      <Link to="/" className="mb-6 flex items-center gap-2 font-bold text-[#0F172A]">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0D9488] text-white">
          <ShieldCheck className="h-6 w-6" />
        </span>
        <span className="text-2xl tracking-tight">CivicPulse</span>
      </Link>
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
