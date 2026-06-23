import { useSearchParams } from 'react-router-dom';
import SEOHead from '../lib/seo';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import PageHero from '../components/layout/PageHero';
import CategoryTabs from '../components/products/CategoryTabs';
import ProductGrid from '../components/products/ProductGrid';
import SectionHeading from '../components/ui/SectionHeading';
import { standardCategories } from '../data/products/standardChains';
import { renoldCategories } from '../data/products/renoldProducts';

const DATASETS = {
  'standard-chains': { title: 'Standardni lanci', items: standardCategories },
  renold: { title: 'RENOLD LTD proizvodi', items: renoldCategories },
};

export default function ProductCategory({ datasetKey }) {
  const [params, setParams] = useSearchParams();
  const dataset = DATASETS[datasetKey];
  const activeSlug = params.get('type') || dataset.items[0].slug;
  const active = dataset.items.find((i) => i.slug === activeSlug);

  return (
    <>
      <SEOHead
        title={dataset.title}
        description={`Pregledajte naš asortiman ${dataset.title.toLowerCase()}.`}
      />
      <Navbar />
      <main>
        <PageHero title={dataset.title} breadcrumb={['Početna', 'Proizvodi', dataset.title]} />

        <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
          <CategoryTabs
            items={dataset.items}
            active={activeSlug}
            onChange={(slug) => setParams({ type: slug })}
          />
          <div className="mt-12">
            <SectionHeading eyebrow={dataset.title} title={active.name} subtitle={active.description} />
            <div className="mt-8">
              <ProductGrid item={active} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
