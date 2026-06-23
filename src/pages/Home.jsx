import SEOHead from '../lib/seo';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/home/Hero';
import TrustStrip from '../components/home/TrustStrip';
import RenoldSpotlight from '../components/home/RenoldSpotlight';
import CategoryTeasers from '../components/home/CategoryTeasers';
import AboutTeaser from '../components/home/AboutTeaser';
import PartnerLogoGrid from '../components/partners/PartnerLogoGrid';
import CtaBanner from '../components/home/CtaBanner';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      <SEOHead title="Početna" />
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <RenoldSpotlight />
        <CategoryTeasers />
        <AboutTeaser />

        <section className="bg-white py-20 md:py-28">
          <Container>
            <SectionHeading
              eyebrow="Naši partneri"
              title="Pouzdani od strane industrijskih lidera"
              subtitle="Sarađujemo sa najboljim svetskim proizvođačima lanaca kako bismo vam doneli originalne, sertifikovane proizvode."
            />
            <div className="mt-10">
              <PartnerLogoGrid />
            </div>
            <div className="mt-8 text-center">
              <Link
                to="/partners"
                className="text-brand-blue-600 font-medium text-sm hover:underline"
              >
                Pogledajte sve partnere →
              </Link>
            </div>
          </Container>
        </section>

        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
