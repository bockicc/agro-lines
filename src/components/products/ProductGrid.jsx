import ProductCard from './ProductCard';

export default function ProductGrid({ item }) {
  const list = item.subProducts ?? [item];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {list.map((p) => (
        <ProductCard key={p.slug ?? p.name} {...p} />
      ))}
    </div>
  );
}
