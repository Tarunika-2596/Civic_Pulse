import { Upload } from 'lucide-react';

const ImageUploader = ({ onFilesSelect }) => {
  const handleChange = (e) => {
    const files = Array.from(e.target.files || []);
    onFilesSelect?.(files);
  };

  return (
    <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center transition hover:border-[#0D9488]">
      <Upload className="mb-2 h-6 w-6 text-[#0D9488]" />
      <span className="text-sm font-medium text-slate-700">Click to upload issue photos</span>
      <span className="mt-1 text-xs text-slate-400">PNG, JPG up to 5MB each</span>
      <input type="file" multiple accept="image/*" onChange={handleChange} className="hidden" />
    </label>
  );
};

export default ImageUploader;
