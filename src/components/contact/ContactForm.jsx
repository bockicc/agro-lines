import { useState } from 'react';
import Button from '../ui/Button';

const initial = { name: '', email: '', phone: '', message: '' };

function Field({ label, name, type = 'text', value, onChange, required }) {
  const Component = type === 'textarea' ? 'textarea' : 'input';

  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-neutral-700 mb-1.5">
        {label}
        {required && <span className="text-error-600 ml-0.5">*</span>}
      </label>
      <Component
        id={name}
        name={name}
        type={type === 'textarea' ? undefined : type}
        value={value}
        onChange={onChange}
        required={required}
        rows={type === 'textarea' ? 5 : undefined}
        className="w-full rounded-lg border border-neutral-300 px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400
          focus:outline-none focus:ring-2 focus:ring-brand-blue-500 focus:border-brand-blue-500 transition-shadow
          bg-white"
        placeholder={type === 'textarea' ? 'Vaša poruka...' : `Vaš ${label.toLowerCase()}...`}
      />
    </div>
  );
}

export default function ContactForm() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState('idle');

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('submitting');

    try {
      const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
      if (endpoint) {
        await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
      } else {
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }
      setStatus('success');
      setForm(initial);
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <Field label="Ime i prezime" name="name" value={form.name} onChange={handleChange} required />
      <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} required />
      <Field label="Broj telefona" name="phone" type="tel" value={form.phone} onChange={handleChange} />
      <Field label="Poruka" name="message" type="textarea" value={form.message} onChange={handleChange} required />

      <Button type="submit" variant="primary" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Slanje…' : 'Pošaljite poruku'}
      </Button>

      {status === 'success' && (
        <p className="text-success-600 text-sm">Hvala — javićemo vam se uskoro.</p>
      )}
      {status === 'error' && (
        <p className="text-error-600 text-sm">Došlo je do greške. Molimo pokušajte ponovo.</p>
      )}
    </form>
  );
}
