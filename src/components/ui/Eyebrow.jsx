import { cn } from '../../lib/cn';

export default function Eyebrow({ children, className }) {
  return (
    <span className={cn('text-sm font-semibold uppercase tracking-wide text-brand-blue-600', className)}>
      {children}
    </span>
  );
}
