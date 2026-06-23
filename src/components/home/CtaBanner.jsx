import { ArrowRight } from 'lucide-react';
import Button from '../ui/Button';
import Container from '../ui/Container';

export default function CtaBanner() {
  return (
    <section className="bg-brand-blue-700 py-16 md:py-20">
      <Container className="text-center">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-white tracking-tight">
          Potrebni su vam lanci za vaše poslovanje?
        </h2>
        <p className="mt-3 text-lg text-blue-200 max-w-2xl mx-auto">
           Kontaktirajte naš tim za tehničku podršku, ponude ili upite o proizvodima.
        </p>
        <div className="mt-8">
          <Button
            to="/contact"
            variant="white"
            className="bg-accent-yellow-500 text-brand-blue-900 hover:bg-accent-yellow-400 font-semibold"
          >
            Kontaktirajte nas <ArrowRight size={18} />
          </Button>
        </div>
      </Container>
    </section>
  );
}
