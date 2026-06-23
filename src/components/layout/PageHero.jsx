import Breadcrumb from '../ui/Breadcrumb';

export default function PageHero({ title, breadcrumb }) {
  return (
    <section className="bg-brand-blue-900 text-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {breadcrumb && (
          <div className="mb-4">
            <Breadcrumb items={breadcrumb} />
          </div>
        )}
        <h1 className="font-heading text-4xl md:text-5xl font-bold tracking-tight">
          {title}
        </h1>
      </div>
    </section>
  );
}
