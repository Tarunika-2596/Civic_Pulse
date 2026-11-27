import { MapPin, PlusCircle, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../common/Button';

const QuickActions = () => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="mb-4 text-base font-semibold text-[#0F172A]">Quick Actions</h3>
      <div className="flex flex-wrap gap-3">
        <Link to="/report">
          <Button>
            <PlusCircle className="h-4 w-4" />
            Report an Issue
          </Button>
        </Link>
        <Link to="/map">
          <Button variant="outline">
            <MapPin className="h-4 w-4" />
            Explore Map
          </Button>
        </Link>
        <Link to="/profile">
          <Button variant="secondary">
            <User className="h-4 w-4" />
            Update Profile
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default QuickActions;
