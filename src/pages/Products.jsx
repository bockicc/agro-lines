import SEOHead from '../lib/seo';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import PageHero from '../components/layout/PageHero';
import CategoryCard from '../components/products/CategoryCard';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';

const categories = [
  {
    title: 'Standardni lanci',
    description: 'DIN 8187, ANSI 8188 i lanci za prikolice za industrijski prenos snage i transportne primene.',
    image: '/src/assets/images/products/standard/din-8187.jpg',
    href: '/products/standard-chains',
  },
  {
    title: 'RENOLD LTD proizvodi',
    description: 'Ravna lamela, sa dodacima, šuplja osovina, pločasti i zupčasti lanci — kompletan RENOLD asortiman.',
    image: '/src/assets/images/products/renold/flat-lamella.jpg',
    href: '/products/renold',
  },
  {
    title: 'Poljoprivredni lanci',
    description: 'Pogonski lanci, transportni lanci i lanci za kombajne izrađeni za zahtevne poljoprivredne uslove.',
    image: '/src/assets/images/products/agricultural/agricultural-chains.jpg',
    href: '/products/agricultural-chains',
  },
];

export default function Products() {
  return (
    <>
      <SEOHead title="Proizvodi" description="Istražite naš asortiman standardnih, poljoprivrednih i RENOLD LTD lanaca." />
      <Navbar />
      <main>
        <PageHero title="Proizvodi" breadcrumb={['Početna', 'Proizvodi']} />

        <section className="py-20 md:py-28">
          <Container>
            <SectionHeading
              eyebrow="Naš katalog"
              title="Rešenja za lance za svaku potrebu"
              subtitle="Od evropskih standardnih industrijskih lanaca do specijalizovanih poljoprivrednih i RENOLD LTD proizvoda — isporučujemo pravi lanac za svaku primenu."
            />

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              {categories.map((cat) => (
                <CategoryCard key={cat.href} {...cat} />
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
