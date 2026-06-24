import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, ArrowUpRight } from 'lucide-react';
import { company } from '../../data/company';
import { productNavGroups } from '../../data/navigation';
import logoSvg from '../../assets/logo/m-logo.svg';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={logoSvg}
                alt="Agro Line"
                className="h-12 md:h-16 w-auto"
              />
            </div>
            <p className="text-sm text-blue-200 leading-relaxed">
              Zvanični RENOLD distributer za Srbiju. 20+ godina iskustva u lancima za poljoprivredu i industriju.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-accent-yellow-500 mb-4">
              Proizvodi
            </h3>
            <ul className="space-y-3">
              {productNavGroups.map((group) => (
                <li key={group.href}>
                  <Link
                    to={group.href}
                    className="text-sm text-blue-200 hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    {group.label}
                    <ArrowUpRight size={14} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-accent-yellow-500 mb-4">
              Kompanija
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/about"
                  className="text-sm text-blue-200 hover:text-white transition-colors"
                >
                  O nama
                </Link>
              </li>
              <li>
                <Link
                  to="/partners"
                  className="text-sm text-blue-200 hover:text-white transition-colors"
                >
                  Partneri
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-sm text-blue-200 hover:text-white transition-colors"
                >
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-accent-yellow-500 mb-4">
              Kontakt
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(company.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-200 hover:text-white transition-colors inline-flex items-start gap-2"
                >
                  <MapPin size={16} className="mt-0.5 shrink-0 text-accent-yellow-500" />
                  <span>{company.address}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${company.phoneLandline}`}
                  className="text-sm text-blue-200 hover:text-white transition-colors inline-flex items-center gap-2"
                >
                  <Phone size={16} className="shrink-0 text-accent-yellow-500" />
                  <span>{company.phoneLandline}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${company.phoneMobile}`}
                  className="text-sm text-blue-200 hover:text-white transition-colors inline-flex items-center gap-2"
                >
                  <Phone size={16} className="shrink-0 text-accent-yellow-500" />
                  <span>{company.phoneMobile}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="text-sm text-blue-200 hover:text-white transition-colors inline-flex items-center gap-2"
                >
                  <Mail size={16} className="shrink-0 text-accent-yellow-500" />
                  <span>{company.email}</span>
                </a>
              </li>
              <li className="flex items-center gap-3 pt-2">
                <a
                  href={company.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-200 hover:text-white transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook size={20} />
                </a>
                <a
                  href={company.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-200 hover:text-white transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram size={20} />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-brand-blue-700">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-blue-300">
          <p>&copy; {year} {company.legalName} — PIB {company.pib} &middot; MB {company.mb}</p>
          <p>Sva prava zadržana.</p>
        </div>
      </div>
    </footer>
  );
}
