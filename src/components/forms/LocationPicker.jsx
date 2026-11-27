import { MapPin } from 'lucide-react';
import { DEFAULT_MAP_CENTER } from '../../utils/constants';
import Input from '../common/Input';

const LocationPicker = ({ address = '', onAddressChange, coordinates }) => {
  const [lat, lng] = coordinates || DEFAULT_MAP_CENTER;

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
        <MapPin className="h-4 w-4 text-[#0D9488]" />
        <span>Location Details</span>
      </div>
      <Input
        id="location-address"
        label="Street Address / Landmark"
        value={address}
        onChange={(e) => onAddressChange?.(e.target.value)}
        placeholder="e.g., 100 Feet Road, Indiranagar"
      />
      <p className="text-xs text-slate-500">
        Selected coordinates: {lat.toFixed(4)}, {lng.toFixed(4)}
      </p>
    </div>
  );
};

export default LocationPicker;
