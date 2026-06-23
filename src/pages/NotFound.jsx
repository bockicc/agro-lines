import { Link } from 'react-router-dom';
import SEOHead from '../lib/seo';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <>
      <SEOHead title="Stranica nije pronađena" />
      <Navbar />
      <main className="flex items-center justify-center min-h-[60vh] py-20">
        <div className="text-center max-w-md mx-auto px-6">
          <span className="text-8xl font-heading font-bold text-brand-blue-100">404</span>
          <h1 className="mt-4 font-heading text-3xl font-bold text-neutral-900">
            Stranica nije pronađena
          </h1>
          <p className="mt-3 text-neutral-700">
            Stranica koju tražite ne postoji ili je premestena.
          </p>
          <div className="mt-8">
            <Button to="/" variant="primary">
              Nazad na početnu
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
