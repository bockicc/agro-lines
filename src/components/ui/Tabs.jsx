import { cn } from '../../lib/cn';

export default function Tabs({ items, activeTab, onChange, className }) {
  return (
    <div
      className={cn(
        'flex flex-wrap gap-2 border-b border-neutral-200 pb-1',
        'overflow-x-auto flex-nowrap md:flex-wrap',
        className,
      )}
    >
      {items.map((item) => {
        const isActive = item.slug === activeTab || item.id === activeTab;
        return (
          <button
            key={item.slug ?? item.id}
            onClick={() => onChange(item.slug ?? item.id)}
            className={cn(
              'relative px-5 py-3 text-sm md:text-base font-medium transition-colors rounded-t-md shrink-0',
              'whitespace-nowrap',
              isActive ? 'text-brand-blue-600' : 'text-neutral-500 hover:text-brand-blue-500',
            )}
          >
            {item.name ?? item.label}
            {isActive && (
              <span className="absolute left-3 right-3 -bottom-[2px] h-[3px] bg-accent-yellow-500 rounded-full" />
            )}
          </button>
        );
      })}
    </div>
  );
}
