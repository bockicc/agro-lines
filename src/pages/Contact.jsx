import SEOHead from '../lib/seo';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import PageHero from '../components/layout/PageHero';
import ContactForm from '../components/contact/ContactForm';
import ContactInfoCard from '../components/contact/ContactInfoCard';
import MapEmbed from '../components/contact/MapEmbed';
import SectionHeading from '../components/ui/SectionHeading';
import Container from '../components/ui/Container';

export default function Contact() {
  return (
    <>
      <SEOHead
        title="Kontakt"
        description="Kontaktirajte Agro Line. Đurđevska 123, 22308 Golubinci, Srbija. Pozovite nas na 022/ 2 382 585."
      />
      <Navbar />
      <main>
        <PageHero title="Kontakt" breadcrumb={['Početna', 'Kontakt']} />

        <section className="py-20 md:py-28 bg-white">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
              <div className="lg:col-span-2">
                <ContactInfoCard />
              </div>
              <div className="lg:col-span-3">
                <SectionHeading
                  eyebrow="Stupite u kontakt"
                  title="Pošaljite nam poruku"
                  subtitle="Popunite formu ispod i javićemo vam se u najkraćem mogućem roku."
                />
                <div className="mt-8">
                  <ContactForm />
                </div>
              </div>
            </div>
          </Container>
        </section>

        <section className="pb-20 md:pb-28">
          <Container>
            <MapEmbed />
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
