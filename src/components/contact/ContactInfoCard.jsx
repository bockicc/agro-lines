import { Mail, Phone, MapPin, Facebook, Instagram } from 'lucide-react';
import { company } from '../../data/company';
import Card from '../ui/Card';

export default function ContactInfoCard() {
  return (
    <Card hover={false} className="p-8 bg-brand-blue-900 text-white border-brand-blue-700">
      <h3 className="font-heading text-xl font-semibold mb-6">Kontakt informacije</h3>

      <div className="space-y-5">
        <div className="flex items-start gap-3">
          <MapPin size={20} className="text-accent-yellow-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-blue-200 font-medium">Adresa</p>
            <p className="text-sm">{company.address}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Phone size={20} className="text-accent-yellow-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-blue-200 font-medium">Telefon</p>
            <a href={`tel:${company.phoneLandline}`} className="text-sm block hover:text-accent-yellow-500 transition-colors">
              {company.phoneLandline}
            </a>
            <a href={`tel:${company.phoneMobile}`} className="text-sm block hover:text-accent-yellow-500 transition-colors">
              {company.phoneMobile}
            </a>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Mail size={20} className="text-accent-yellow-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-blue-200 font-medium">Email</p>
            <a href={`mailto:${company.email}`} className="text-sm hover:text-accent-yellow-500 transition-colors break-all">
              {company.email}
            </a>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-brand-blue-700">
        <p className="text-sm text-blue-200 mb-3">Pravne informacije</p>
        <p className="text-xs text-blue-300">{company.legalName}</p>
        <p className="text-xs text-blue-300">PIB: {company.pib} &middot; MB: {company.mb}</p>
      </div>

      <div className="mt-6 flex items-center gap-4">
        <a
          href={company.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-200 hover:text-accent-yellow-500 transition-colors"
          aria-label="Facebook"
        >
          <Facebook size={22} />
        </a>
        <a
          href={company.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-200 hover:text-accent-yellow-500 transition-colors"
          aria-label="Instagram"
        >
          <Instagram size={22} />
        </a>
      </div>
    </Card>
  );
}
