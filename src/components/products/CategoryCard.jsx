import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Card from '../ui/Card';

export default function CategoryCard({ title, description, image, href, slug }) {
  const linkTo = href ?? `/products/${slug}`;

  return (
    <Link to={linkTo} className="group block">
      <Card className="h-full">
        {image && (
          <div className="aspect-[16/9] bg-neutral-100 overflow-hidden">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          </div>
        )}
        <div className="p-6">
          <h3 className="font-heading text-xl font-semibold text-neutral-900">
            {title}
          </h3>
          {description && (
            <p className="mt-2 text-sm text-neutral-700 leading-relaxed">
              {description}
            </p>
          )}
          <span className="mt-4 inline-flex items-center gap-1 text-brand-blue-600 font-medium text-sm group-hover:gap-2 transition-all">
            Istražite <ArrowRight size={16} />
          </span>
        </div>
      </Card>
    </Link>
  );
}
