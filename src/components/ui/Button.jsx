import { Link } from 'react-router-dom';
import { cn } from '../../lib/cn';

export default function Button({ children, variant = 'primary', to, className, disabled, ...props }) {
  const styles = cn(
    'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium text-sm transition-all duration-200',
    'focus:outline-none focus:ring-2 focus:ring-brand-blue-500 focus:ring-offset-2',
    variant === 'primary' &&
      'bg-brand-blue-600 text-white hover:bg-brand-blue-700 disabled:opacity-50 disabled:cursor-not-allowed',
    variant === 'secondary' &&
      'border-2 border-brand-blue-600 text-brand-blue-600 hover:bg-brand-blue-600 hover:text-white disabled:opacity-50',
    variant === 'white' &&
      'bg-white text-brand-blue-700 hover:bg-brand-blue-50 disabled:opacity-50',
    variant === 'ghost' && 'text-brand-blue-600 hover:bg-brand-blue-100',
    variant === 'outline-white' &&
      'border-2 border-white text-white hover:bg-white hover:text-brand-blue-900 disabled:opacity-50',
    className,
  );

  if (to) {
    return (
      <Link to={to} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button className={styles} disabled={disabled} {...props}>
      {children}
    </button>
  );
}
