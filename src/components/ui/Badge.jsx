import { cn } from '../../lib/cn';

export default function Badge({ children, variant = 'yellow', className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide',
        variant === 'yellow' && 'bg-accent-yellow-100 text-accent-yellow-500',
        variant === 'blue' && 'bg-brand-blue-100 text-brand-blue-700',
        className,
      )}
    >
      {children}
    </span>
  );
}
