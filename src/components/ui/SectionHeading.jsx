import Eyebrow from './Eyebrow';

export default function SectionHeading({ eyebrow, title, subtitle, className }) {
  return (
    <div className={className}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-2 font-heading text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-3xl text-base md:text-lg text-neutral-700 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
