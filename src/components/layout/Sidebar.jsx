import {
  Building2,
  FileText,
  LayoutDashboard,
  MapPin,
  PlusCircle,
  Settings,
  Shield,
  User,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { ROLES } from '../../utils/constants';
import { classNames } from '../../utils/helpers';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Citizen Dashboard', icon: LayoutDashboard, roles: [ROLES.CITIZEN, ROLES.MODERATOR, ROLES.DEPARTMENT, ROLES.ADMIN] },
  { to: '/report', label: 'Report Issue', icon: PlusCircle, roles: [ROLES.CITIZEN, ROLES.ADMIN] },
  { to: '/my-issues', label: 'My Issues', icon: FileText, roles: [ROLES.CITIZEN, ROLES.MODERATOR, ROLES.DEPARTMENT, ROLES.ADMIN] },
  { to: '/map', label: 'Community Map', icon: MapPin, roles: [ROLES.CITIZEN, ROLES.MODERATOR, ROLES.DEPARTMENT, ROLES.ADMIN] },
  { to: '/moderator', label: 'Moderator Desk', icon: Shield, roles: [ROLES.MODERATOR, ROLES.ADMIN] },
  { to: '/department', label: 'Department Panel', icon: Building2, roles: [ROLES.DEPARTMENT, ROLES.ADMIN] },
  { to: '/admin', label: 'Admin Overview', icon: LayoutDashboard, roles: [ROLES.ADMIN] },
  { to: '/admin/management', label: 'User & Dept Mgmt', icon: Settings, roles: [ROLES.ADMIN] },
  { to: '/profile', label: 'Profile', icon: User, roles: [ROLES.CITIZEN, ROLES.MODERATOR, ROLES.DEPARTMENT, ROLES.ADMIN] },
];

const Sidebar = ({ onNavigate }) => {
  const { role } = useAuth();

  const visibleItems = NAV_ITEMS.filter((item) => !role || item.roles.includes(role));

  return (
    <aside className="flex h-full w-64 flex-col border-r border-slate-200 bg-[#0F172A] text-slate-200">
      <div className="border-b border-slate-800 px-5 py-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-teal-400">
          Civic Navigation
        </p>
      </div>
      <nav className="flex-1 space-y-1 p-3">
        {visibleItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              className={({ isActive }) =>
                classNames(
                  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition',
                  isActive
                    ? 'bg-[#0D9488] text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                )
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
