import { classNames, getInitials } from '../../utils/helpers';

const SIZES = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
};

const Avatar = ({ src, name = '', size = 'md', className = '' }) => {
  if (src) {
    return (
      <img
        src={src}
        alt={name || 'User avatar'}
        className={classNames('rounded-full object-cover', SIZES[size] || SIZES.md, className)}
      />
    );
  }

  return (
    <div
      className={classNames(
        'inline-flex items-center justify-center rounded-full bg-[#0D9488]/15 font-semibold text-[#0D9488]',
        SIZES[size] || SIZES.md,
        className
      )}
    >
      {getInitials(name)}
    </div>
  );
};

export default Avatar;
