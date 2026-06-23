import { story } from '../../data/about';
import Container from '../ui/Container';

export default function StorySection() {
  return (
    <section className="bg-white py-20 md:py-28">
      <Container>
        <div className="max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-wide text-brand-blue-600">
            Naša priča
          </span>
          <h2 className="mt-2 font-heading text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight">
            Od lokalnog dobavljača do pouzdanog partnera
          </h2>
          <p className="mt-6 text-lg text-neutral-700 leading-relaxed">
            Osnovan {story.foundingYear}. godine u Golubincima, Agro Line je započeo sa
            jednostavnom misijom: obezbediti kvalitetne lance za lokalnu poljoprivredu. Tokom dve decenije,
            izrasli smo u vodećeg distributera lanaca u Srbiji — opslužujući poljoprivrednike,
            proizvođače i industrijske operatere širom regiona.
          </p>
          <p className="mt-4 text-lg text-neutral-700 leading-relaxed">
            Naše partnerstvo sa RENOLD-om, u kombinaciji sa sertifikatima prema DIN 8187 i
            ANSI 8188 standardima, znači da svaki lanac koji isporučujemo ispunjava međunarodne zahteve
            kvaliteta, dok je istovremeno podržan lokalnom tehničkom podrškom.
          </p>
        </div>
      </Container>
    </section>
  );
}
