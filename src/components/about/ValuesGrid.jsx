import { Shield, Leaf, Globe } from 'lucide-react';
import { values } from '../../data/about';
import Card from '../ui/Card';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';

const iconMap = { Shield, Leaf, Globe };

export default function ValuesGrid() {
  return (
    <section className="bg-white py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Naše vrednosti"
          title="Šta nas pokreće"
          subtitle="Tri principa koja vode svaki lanac koji isporučujemo."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((v) => {
            const Icon = iconMap[v.icon];
            return (
              <Card key={v.title} className="p-8 text-center">
                <div className="w-14 h-14 rounded-xl bg-brand-blue-100 flex items-center justify-center mx-auto">
                  <Icon size={28} className="text-brand-blue-600" />
                </div>
                <h3 className="mt-5 font-heading text-xl font-semibold text-neutral-900">
                  {v.title}
                </h3>
                <p className="mt-3 text-sm text-neutral-700 leading-relaxed">
                  {v.description}
                </p>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
