import { ArrowUpRight } from 'lucide-react';
import Button from '../ui/Button';
import Container from '../ui/Container';
import teaserImg from '../../assets/images/home/sl-pocetna2.png';

export default function AboutTeaser() {
  return (
    <section className="bg-neutral-100 py-20 md:py-28">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-brand-blue-100">
            <img
              src={teaserImg}
              alt="Agro Line skladište i tim"
              className="w-full h-full object-cover rounded-xl shadow-lg"
              loading="lazy"
            />
          </div>

          <div>
            <span className="text-sm font-semibold uppercase tracking-wide text-brand-blue-600">
              O Agro Line-u
            </span>
            <h2 className="mt-2 font-heading text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight">
              Više od dve decenije stručnosti u lancima
            </h2>
            <p className="mt-4 text-neutral-700 leading-relaxed">
              Osnovan 2003. godine, Agro Line je izrastao iz lokalnog dobavljača u vodećeg distributera lanaca u Srbiji — opslužujući poljoprivredu, industriju i transport sertifikovanim proizvodima i originalnim partnerstvima sa proizvođačima.
            </p>
            <p className="mt-3 text-neutral-700 leading-relaxed">
              Kao zvanični RENOLD distributer za Srbiju, kombinujemo globalne inženjerske standarde sa lokalnom tehničkom podrškom, osiguravajući da svaki lanac koji isporučujemo ispunjava tačne zahteve vaše operacije.
            </p>
            <div className="mt-8">
              <Button to="/about" variant="secondary">
                Saznajte više <ArrowUpRight size={18} />
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
