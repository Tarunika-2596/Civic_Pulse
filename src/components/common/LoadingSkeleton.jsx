import { classNames } from '../../utils/helpers';

const LoadingSkeleton = ({ rows = 3, className = '' }) => {
  return (
    <div className={classNames('space-y-3', className)}>
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className="h-14 w-full animate-pulse rounded-xl bg-slate-200/80"
        />
      ))}
    </div>
  );
};

export default LoadingSkeleton;
