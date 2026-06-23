import { ShieldCheck, Award, Globe, FileCheck } from 'lucide-react';

const stats = [
  {
    icon: Award,
    label: '20+ Godina iskustva',
    description: 'Pouzdani dobavljač od 2003.',
  },
  {
    icon: ShieldCheck,
    label: 'Zvanični RENOLD distributer',
    description: 'Ovlašćeni partner za Srbiju',
  },
  {
    icon: Globe,
    label: 'Međunarodni partneri',
    description: 'RENOLD, Filip Kljajić, Sedis',
  },
  {
    icon: FileCheck,
    label: 'Sertifikovani standardi',
    description: 'DIN 8187, ANSI 8188',
  },
];

export default function TrustStrip() {
  return (
    <section className="bg-white border-y border-neutral-200">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 md:py-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-start gap-4">
              <div className="shrink-0 w-12 h-12 rounded-xl bg-brand-blue-100 flex items-center justify-center">
                <stat.icon size={24} className="text-brand-blue-600" />
              </div>
              <div>
                <p className="font-heading font-semibold text-neutral-900 text-sm md:text-base">
                  {stat.label}
                </p>
                <p className="text-xs md:text-sm text-neutral-400 mt-0.5">
                  {stat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
