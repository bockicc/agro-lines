import { partners } from '../../data/partners';

export default function PartnerLogoGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 items-center">
      {partners.map((partner) => (
        <a
          key={partner.name}
          href={partner.website ?? '#'}
          target={partner.website ? '_blank' : undefined}
          rel={partner.website ? 'noopener noreferrer' : undefined}
          className="group flex items-center justify-center p-8 min-h-[180px] rounded-2xl bg-white border border-neutral-200 hover:border-brand-blue-100 hover:shadow-md transition-all"
        >
          <img
            src={partner.logo}
            alt={`${partner.name} logo`}
            className="h-20 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
            loading="lazy"
          />
        </a>
      ))}
    </div>
  );
}
