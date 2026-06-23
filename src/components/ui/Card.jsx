import { cn } from '../../lib/cn';

export default function Card({ children, className, hover = true, ...props }) {
  return (
    <div
      className={cn(
        'bg-white rounded-2xl border border-neutral-200 overflow-hidden',
        hover && 'hover:shadow-lg hover:-translate-y-1 transition-all duration-300',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
