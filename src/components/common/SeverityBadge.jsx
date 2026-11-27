import { classNames } from '../../utils/helpers';
import { getSeverityMeta } from '../../utils/statusUtils';

const SeverityBadge = ({ severity, className = '' }) => {
  const meta = getSeverityMeta(severity);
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

export default SeverityBadge;
