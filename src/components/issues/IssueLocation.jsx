import { MapPin } from 'lucide-react';

const IssueLocation = ({ location }) => {
  if (!location) return null;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="mb-2 text-base font-semibold text-[#0F172A]">Location</h3>
      <div className="flex items-start gap-2.5 text-sm text-slate-600">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
        <div>
          <p>{location.address}</p>
          {location.lat && location.lng && (
            <p className="mt-1 text-xs text-slate-400">
              Coordinates: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default IssueLocation;
