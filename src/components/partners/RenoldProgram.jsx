import { CheckCircle } from 'lucide-react';
import Badge from '../ui/Badge';
import renoldLogo from '../../assets/partners/renold.jpg';

const benefits = [
  'Originalni RENOLD delovi sa punom garancijom proizvođača',
  'Inženjerska podrška za izbor i dimenzionisanje lanaca',
  'Prioritetni rokovi isporuke kroz status ovlašćenog distributera',
  'Pristup kompletnom RENOLD katalogu proizvoda — ne samo artiklima na lageru',
];

export default function RenoldProgram() {
  return (
    <div className="bg-white rounded-2xl border border-neutral-200 p-8 md:p-12">
      <div className="flex flex-wrap items-start gap-4 mb-6">
        <img
          src={renoldLogo}
          alt="RENOLD logo"
          className="h-12 w-auto inline-block mr-4"
        />
        <Badge variant="yellow">Zvanični distributer</Badge>
      </div>

      <p className="text-neutral-700 leading-relaxed max-w-3xl">
        Kao zvanični generalni distributer RENOLD-a u Srbiji, Agro Line pruža direktan
        pristup jednom od vodećih svetskih proizvođača transmisionih i transportnih
        lanaca. Ovo partnerstvo znači da je svaki RENOLD lanac koji isporučujemo
        originalan, sa punom garancijom i podržan tehničkom ekspertizom.
      </p>

      <ul className="mt-6 space-y-3">
        {benefits.map((benefit) => (
          <li key={benefit} className="flex items-start gap-3">
            <CheckCircle size={20} className="text-success-600 shrink-0 mt-0.5" />
            <span className="text-sm text-neutral-700">{benefit}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
