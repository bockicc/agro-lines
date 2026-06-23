import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function Breadcrumb({ items }) {
  return (
    <nav className="flex items-center gap-1 text-sm text-neutral-400">
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <span key={i} className="flex items-center gap-1">
            {i > 0 && <ChevronRight size={14} />}
            {isLast ? (
              <span className="text-neutral-700 font-medium">{item}</span>
            ) : (
              <Link to={i === 0 ? '/' : `/${item.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-brand-blue-600 transition-colors">
                {item}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
