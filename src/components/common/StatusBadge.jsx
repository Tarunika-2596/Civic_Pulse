import { classNames } from '../../utils/helpers';
import { getStatusMeta } from '../../utils/statusUtils';

const StatusBadge = ({ status, className = '' }) => {
  const meta = getStatusMeta(status);
  return (
    <span
      className={classNames(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
        meta.className,
        className
      )}
    >
      {meta.label}
    </span>
  );
};

export default StatusBadge;
