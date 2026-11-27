import { AlertCircle } from 'lucide-react';

const ErrorMessage = ({ message = 'Something went wrong. Please try again.' }) => {
  if (!message) return null;

  return (
    <div className="flex items-center gap-2.5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
      <AlertCircle className="h-4 w-4 shrink-0" />
      <span>{message}</span>
    </div>
  );
};

export default ErrorMessage;
