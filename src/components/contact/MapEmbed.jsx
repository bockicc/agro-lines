import { company } from '../../data/company';

export default function MapEmbed() {
  return (
    <div className="rounded-2xl overflow-hidden border border-neutral-200">
      <iframe
        title="Agro Line location"
        src={company.mapEmbedUrl}
        width="100%"
        height="400"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
