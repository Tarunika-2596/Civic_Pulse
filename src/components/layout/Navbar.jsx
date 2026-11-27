import { Menu, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppDispatch } from '../../app/hooks';
import { setMobileSidebarOpen } from '../../features/ui/uiSlice';
import useAuth from '../../hooks/useAuth';
import Avatar from '../common/Avatar';
import Button from '../common/Button';
import NotificationBell from '../notifications/NotificationBell';

const Navbar = ({ showMenuButton = false }) => {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, signOut } = useAuth();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          {showMenuButton && (
            <button
              type="button"
              onClick={() => dispatch(setMobileSidebarOpen(true))}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          )}
          <Link to="/" className="flex items-center gap-2 font-bold text-[#0F172A]">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0D9488] text-white">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <span className="text-lg tracking-tight">CivicPulse</span>
          </Link>
        </div>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          <Link to="/" className="hover:text-[#0D9488]">
            Home
          </Link>
          <Link to="/map" className="hover:text-[#0D9488]">
            Community Map
          </Link>
          {isAuthenticated && (
            <Link to="/dashboard" className="hover:text-[#0D9488]">
              Dashboard
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <NotificationBell />
              <Link to="/profile" className="flex items-center gap-2">
                <Avatar name={user?.name} size="sm" />
                <span className="hidden text-sm font-medium text-slate-700 sm:inline">
                  {user?.name}
                </span>
              </Link>
              <Button variant="outline" size="sm" onClick={signOut}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button size="sm">Get Started</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
