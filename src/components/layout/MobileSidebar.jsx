import { X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { setMobileSidebarOpen } from '../../features/ui/uiSlice';
import Sidebar from './Sidebar';

const MobileSidebar = () => {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.ui.mobileSidebarOpen);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex lg:hidden">
      <div
        className="fixed inset-0 bg-slate-900/50"
        onClick={() => dispatch(setMobileSidebarOpen(false))}
      />
      <div className="relative z-10 flex h-full">
        <Sidebar onNavigate={() => dispatch(setMobileSidebarOpen(false))} />
        <button
          type="button"
          onClick={() => dispatch(setMobileSidebarOpen(false))}
          className="m-2 h-9 w-9 rounded-full bg-white p-2 text-slate-700 shadow"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default MobileSidebar;
