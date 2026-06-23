import SEOHead from '../lib/seo';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import PageHero from '../components/layout/PageHero';
import ProductGrid from '../components/products/ProductGrid';
import SectionHeading from '../components/ui/SectionHeading';
import { agriculturalCategories } from '../data/products/agriculturalChains';

export default function AgriculturalChains() {
  return (
    <>
      <SEOHead
        title="Poljoprivredni lanci"
        description="Pogonski lanci, transportni lanci i lanci za kombajne izrađeni za zahtevne poljoprivredne uslove."
      />
      <Navbar />
      <main>
        <PageHero title="Poljoprivredni lanci" breadcrumb={['Početna', 'Proizvodi', 'Poljoprivredni lanci']} />

        <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
          <SectionHeading
            eyebrow="Poljoprivredni lanci"
            title="Izrađeni za polje"
            subtitle="Pogonski lanci, transportni lanci i lanci za kombajne dizajnirani da izdrže prljavštinu, prašinu i teška opterećenja."
          />
          <div className="mt-12">
            <ProductGrid item={{ subProducts: agriculturalCategories }} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
