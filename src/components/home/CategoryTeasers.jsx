import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Card from '../ui/Card';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import standardTeaser from '../../assets/images/products/standard/slika2.jpg';
import renoldTeaser from '../../assets/images/products/renold/slika2.jpg';
import agriculturalTeaser from '../../assets/images/products/agricultural/pljplanci.jpg';

const categories = [
  {
    title: 'Standardni lanci',
    description: 'DIN 8187, ANSI 8188 i lanci za prikolice za industrijski prenos snage.',
    image: standardTeaser,
    href: '/products/standard-chains',
  },
  {
    title: 'RENOLD LTD proizvodi',
    description: 'Ravna lamela, sa dodacima, šuplja osovina, pločasti i zupčasti lanci.',
    image: renoldTeaser,
    href: '/products/renold',
  },
  {
    title: 'Poljoprivredni lanci',
    description: 'Pogonski, transportni i kombajnerski lanci izrađeni za zahtevne poljoprivredne uslove.',
    image: agriculturalTeaser,
    href: '/products/agricultural-chains',
  },
];

export default function CategoryTeasers() {
  return (
    <section className="bg-white py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Naši proizvodi"
          title="Rešenja za lance za svaku primenu"
          subtitle="Od evropskih standardnih transmisionih lanaca do specijalizovanih poljoprivrednih lanaca — isporučujemo pravi lanac za posao."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <Link key={cat.href} to={cat.href} className="group block">
              <Card className="h-full">
                <div className="aspect-[4/3] bg-neutral-100 overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-lg font-semibold text-neutral-900">
                    {cat.title}
                  </h3>
                  <p className="mt-2 text-sm text-neutral-700 leading-relaxed">
                    {cat.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-brand-blue-600 font-medium text-sm group-hover:gap-2 transition-all">
                    Pogledajte proizvode <ArrowUpRight size={16} />
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
