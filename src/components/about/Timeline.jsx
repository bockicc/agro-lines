import { story } from '../../data/about';
import Container from '../ui/Container';

export default function Timeline() {
  return (
    <section className="bg-neutral-100 py-20 md:py-28">
      <Container>
        <span className="text-sm font-semibold uppercase tracking-wide text-brand-blue-600">
          Prekretnice
        </span>
        <h2 className="mt-2 font-heading text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight">
          Naš put
        </h2>

        <div className="mt-12 relative">
          <div className="absolute left-[19px] top-0 bottom-0 w-0.5 bg-brand-blue-200 hidden md:block" />

          <div className="space-y-8 md:space-y-0">
            {story.milestones.map((m, i) => (
              <div key={m.year} className="md:flex md:gap-8 md:items-start">
                <div className="hidden md:flex items-center gap-4 md:w-48 shrink-0">
                  <div className="w-10 h-10 rounded-full bg-brand-blue-600 flex items-center justify-center shrink-0 relative z-10">
                    <span className="text-sm font-bold text-white">{m.year}</span>
                  </div>
                  <span className="text-sm font-semibold text-neutral-400">{m.year}</span>
                </div>

                <div className="md:hidden flex items-center gap-4 mb-2">
                  <div className="w-8 h-8 rounded-full bg-brand-blue-600 flex items-center justify-center shrink-0">
                    <span className="text-xs font-bold text-white">{m.year}</span>
                  </div>
                  <span className="text-sm font-semibold text-brand-blue-600">{m.year}</span>
                </div>

                <div className="ml-12 md:ml-0 pb-8 md:pb-12">
                  <div className="bg-white rounded-xl border border-neutral-200 p-5">
                    <p className="text-neutral-900 font-medium">{m.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
