import { cn } from '../../lib/cn';

export default function CategoryTabs({ items, active, onChange }) {
  return (
    <div className="flex overflow-x-auto md:overflow-visible flex-nowrap md:flex-wrap gap-2 border-b border-neutral-200 pb-1">
      {items.map((item) => {
        const isActive = item.slug === active;
        return (
          <button
            key={item.slug}
            onClick={() => onChange(item.slug)}
            className={cn(
              'relative px-5 py-3 text-sm md:text-base font-medium transition-colors rounded-t-md shrink-0 whitespace-nowrap',
              isActive ? 'text-brand-blue-600' : 'text-neutral-500 hover:text-brand-blue-500',
            )}
          >
            {item.name}
            {isActive && (
              <span className="absolute left-3 right-3 -bottom-[2px] h-[3px] bg-accent-yellow-500 rounded-full" />
            )}
          </button>
        );
      })}
    </div>
  );
}
