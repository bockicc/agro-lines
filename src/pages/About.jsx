import SEOHead from '../lib/seo';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import PageHero from '../components/layout/PageHero';
import StorySection from '../components/about/StorySection';
import Timeline from '../components/about/Timeline';
import ValuesGrid from '../components/about/ValuesGrid';

export default function About() {
  return (
    <>
      <SEOHead
        title="O nama"
        description="20+ godina iskustva. Zvanični RENOLD distributer za Srbiju. DIN 8187 i ANSI 8188 sertifikovani lanci."
      />
      <Navbar />
      <main>
        <PageHero title="O nama" breadcrumb={['Početna', 'O nama']} />
        <StorySection />
        <Timeline />
        <ValuesGrid />
      </main>
      <Footer />
    </>
  );
}
