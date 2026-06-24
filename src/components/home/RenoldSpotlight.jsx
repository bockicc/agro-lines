import { ArrowUpRight, Lightbulb, Shield, Headphones } from 'lucide-react';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import SectionHeading from '../ui/SectionHeading';
import Container from '../ui/Container';
import spotlightImg from '../../assets/images/home/sl-pocetna.png';

const points = [
  {
    icon: Lightbulb,
    title: 'Inovacija',
    text: 'Pristup najnovijem RENOLD inženjeringu — precizni pogoni, tihi lanci i teška transportna tehnologija.',
  },
  {
    icon: Shield,
    title: 'Globalni standardi',
    text: 'Svi proizvodi sertifikovani prema ISO 9001, sa punom sledljivošću i garancijom proizvođača.',
  },
  {
    icon: Headphones,
    title: 'Lokalna podrška',
    text: 'Stručna tehnička podrška na srpskom jeziku — pomažemo vam da odaberete, dimenzionišete i održavate pravi lanac za vašu operaciju.',
  },
];

export default function RenoldSpotlight() {
  return (
    <section className="bg-neutral-100 py-20 md:py-28">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeading
              eyebrow="RENOLD Partnerstvo"
              title="Zvanični RENOLD distributer za Srbiju"
              subtitle="Kao ovlašćeni generalni distributer RENOLD-a u Srbiji, donosimo više od jednog veka globalnog inženjeringa lanaca u vašu lokalnu operaciju."
            />
            <div className="mt-8 space-y-6">
              {points.map((point) => (
                <div key={point.title} className="flex gap-4">
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-brand-blue-100 flex items-center justify-center">
                    <point.icon size={20} className="text-brand-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-900">{point.title}</h3>
                    <p className="text-sm text-neutral-700 mt-1">{point.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <Button to="/products/renold" variant="primary">
                Istražite RENOLD proizvode <ArrowUpRight size={18} />
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-brand-blue-100">
              <img 
                src={spotlightImg} 
                alt="Renold Zvanični distributer" 
                className="w-full h-full object-cover rounded-xl shadow-lg"
              />
            </div>
            <Badge className="absolute top-4 left-4">Zvanični distributer</Badge>
          </div>
        </div>
      </Container>
    </section>
  );
}
