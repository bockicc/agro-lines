import Button from '../ui/Button';
import heroImage from '../../assets/images/hero/hero-industrial.jpg';

export default function Hero() {
  return (
    <section className="relative bg-brand-blue-900 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Industrijski lanci i mašine"
          className="w-full h-full object-cover opacity-30"
          loading="eager"
          fetchpriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-blue-900/90 to-brand-blue-900/60" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-36">
        <div className="max-w-3xl">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide bg-accent-yellow-100 text-accent-yellow-500 mb-6">
            Zvanični RENOLD distributer u Srbiji
          </span>

          <h1 className="font-heading text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight">
            Vrhunska rešenja za lance u poljoprivredi i industriji
          </h1>

          <p className="mt-6 text-lg md:text-xl text-blue-200 leading-relaxed max-w-2xl">
            Sa preko 20 godina iskustva, Agro Line je pouzdani izvor za sertifikovane DIN 8187, ANSI 8188 i RENOLD LTD lance u Srbiji.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button to="/products" variant="white">
              Pogledajte proizvode
            </Button>
            <Button to="/contact" variant="outline-white">
              Kontaktirajte nas
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
