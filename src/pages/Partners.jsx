import { ArrowRight } from 'lucide-react';
import SEOHead from '../lib/seo';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import PageHero from '../components/layout/PageHero';
import RenoldProgram from '../components/partners/RenoldProgram';
import PartnerLogoGrid from '../components/partners/PartnerLogoGrid';
import SectionHeading from '../components/ui/SectionHeading';
import Container from '../components/ui/Container';
import { company } from '../data/company';

export default function Partners() {
  return (
    <>
      <SEOHead
        title="Partneri"
        description="Zvanični RENOLD distributer za Srbiju. Partneri uključuju RENOLD, Filip Kljajić i Sedis."
      />
      <Navbar />
      <main>
        <PageHero title="Partneri i RENOLD program" breadcrumb={['Početna', 'Partneri']} />

        <section className="py-20 md:py-28 bg-white">
          <Container>
            <RenoldProgram />
          </Container>
        </section>

        <section className="py-20 md:py-28 bg-neutral-100">
          <Container>
            <SectionHeading
              eyebrow="Naša mreža"
              title="Pouzdani proizvodni partneri"
              subtitle="Sarađujemo sa vodećim evropskim proizvođačima lanaca kako bismo vam doneli najbolje proizvode."
            />
            <div className="mt-12">
              <PartnerLogoGrid />
            </div>
          </Container>
        </section>

        <section className="py-20 md:py-28 bg-brand-blue-700 text-white text-center">
          <Container>
            <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-tight">
              Zainteresovani za partnerstvo?
            </h2>
            <p className="mt-4 text-blue-200 max-w-xl mx-auto">
              Uvek tražimo partnere orijentisane na kvalitet u regionu.
            </p>
            <a
              href={`mailto:${company.email}`}
              className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-accent-yellow-500 text-brand-blue-900 font-semibold text-sm hover:bg-accent-yellow-400 transition-colors"
            >
              Kontaktirajte nas <ArrowRight size={18} />
            </a>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
