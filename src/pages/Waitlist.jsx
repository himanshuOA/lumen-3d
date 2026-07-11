import { useState, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import PageWrap from '../components/PageWrap';
const FloatBlob = lazy(() => import('../components/FloatBlob'));

export default function Waitlist() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', store: '', whatsapp: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageWrap>
      <section className="container" style={{ padding: '72px 0 90px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 50, alignItems: 'flex-start' }}>
        <div>
          <Suspense fallback={null}>
            <FloatBlob height={220} size={1.05} distort={0.55} />
          </Suspense>
          <div className="eyebrow">Join the waitlist</div>
          <h1 style={{ fontSize: 'clamp(30px, 4vw, 44px)', marginTop: 14, maxWidth: 440 }}>
            Tell us about your store. We'll message you on WhatsApp when it's your turn.
          </h1>
          <p style={{ marginTop: 18, maxWidth: 420 }}>
            We're onboarding a small number of D2C founders first, so Lumen answers well before it answers fast.
            No spam, no dashboard demo call — just a message when you're in.
          </p>
        </div>

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="card" style={{ padding: 32 }}>
          {submitted ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center', padding: '30px 0' }}>
              <div style={{
                width: 52, height: 52, borderRadius: '50%', background: 'var(--success)', margin: '0 auto 18px',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, color: '#0F1117'
              }}>✓</div>
              <h3 style={{ fontSize: 22, marginBottom: 8 }}>You're on the list, {form.name.split(' ')[0] || 'founder'}.</h3>
              <p>We'll reach out on WhatsApp at {form.whatsapp || 'your number'} when it's your turn.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 18 }}>
              <Field label="Your name" value={form.name} onChange={v => setForm({ ...form, name: v })} placeholder="Priya Sharma" required />
              <Field label="Store name / website" value={form.store} onChange={v => setForm({ ...form, store: v })} placeholder="rainclothing.in" required />
              <Field label="WhatsApp number" value={form.whatsapp} onChange={v => setForm({ ...form, whatsapp: v })} placeholder="+91 98xxxxxxx0" required />
              <button type="submit" className="btn btn-primary" style={{ marginTop: 8, justifyContent: 'center' }}>
                Join the waitlist
              </button>
            </form>
          )}
        </motion.div>
      </section>
    </PageWrap>
  );
}

function Field({ label, value, onChange, placeholder, required }) {
  return (
    <label style={{ display: 'grid', gap: 8 }}>
      <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{label}</span>
      <input
        required={required}
        value={value}
        placeholder={placeholder}
        onChange={e => onChange(e.target.value)}
        style={{
          background: '#111219', border: '1px solid var(--border)', borderRadius: 10,
          padding: '12px 14px', color: 'var(--text-primary)', fontSize: 14.5, outline: 'none'
        }}
        onFocus={e => e.target.style.borderColor = 'var(--accent)'}
        onBlur={e => e.target.style.borderColor = 'var(--border)'}
      />
    </label>
  );
}
