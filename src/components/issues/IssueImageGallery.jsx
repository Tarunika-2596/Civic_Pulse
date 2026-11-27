import { ImageOff } from 'lucide-react';

const IssueImageGallery = ({ images = [] }) => {
  if (images.length === 0) {
    return (
      <div className="flex h-48 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-slate-400">
        <ImageOff className="mb-2 h-6 w-6" />
        <p className="text-xs">No photos attached to this issue</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {images.map((src, index) => (
        <img
          key={index}
          src={src}
          alt={`Issue attachment ${index + 1}`}
          className="h-40 w-full rounded-xl object-cover"
        />
      ))}
    </div>
  );
};

export default IssueImageGallery;
