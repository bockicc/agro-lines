import { ArrowUpRight } from 'lucide-react';
import Card from '../ui/Card';

export default function ProductCard({ name, description, image, specs }) {
  return (
    <Card className="h-full flex flex-col">
      {image && (
        <div className="aspect-[4/3] bg-neutral-100 overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      )}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-heading text-lg font-semibold text-neutral-900">
          {name}
        </h3>
        <p className="mt-2 text-sm text-neutral-700 leading-relaxed flex-1">
          {description}
        </p>
        {specs?.length > 0 && (
          <dl className="mt-4 grid grid-cols-2 gap-y-1 text-sm border-t border-neutral-100 pt-4">
            {specs.map((s) => (
              <div key={s.label} className="contents">
                <dt className="text-neutral-400">{s.label}</dt>
                <dd className="font-medium text-neutral-900 tabular-nums text-right">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        )}
        <button className="mt-5 inline-flex items-center gap-1 text-brand-blue-600 font-medium text-sm hover:gap-2 transition-all group">
          Zatražite ponudu <ArrowUpRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </Card>
  );
}
