import { motion } from 'framer-motion';
import PageWrap from '../components/PageWrap';

const steps = [
  { t: 'Connect your stores', d: 'Link Shopify, Razorpay and Shiprocket in a few taps. Lumen reads your real data — nothing is typed in manually.' },
  { t: 'Say hello on WhatsApp', d: 'Lumen messages you from a business number. No app to download, no dashboard login to remember.' },
  { t: 'Ask in plain language', d: '"What were my best sellers last month?" "Is my ad spend working?" Ask the way you\u2019d ask a smart employee.' },
  { t: 'Get a straight answer', d: 'Lumen pulls the real number, explains what it means, and never invents data it doesn\u2019t have.' },
  { t: 'Act on one suggestion', d: 'Every answer ends with a single, specific next step — not ten metrics to interpret yourself.' },
];

const examples = [
  { q: 'Is my ad spend working?', a: 'Yes — every ₹100 spent on Meta brought back ₹340 in sales this week, up from ₹260 last week. Your Diwali creative is carrying most of it.' },
  { q: 'Kal kitna order aaya?', a: 'Kal 34 orders aaye, ₹1.2L ka revenue. Peeche wale Mangalwar se 18% zyada.' },
  { q: 'Do I have enough stock for the festive rush?', a: 'At this sell-through rate, Personalised Pillow runs out in 9 days. Everything else is covered through the month.' },
];

export default function HowItWorks() {
  return (
    <PageWrap>
      <section className="container" style={{ padding: '72px 0 40px' }}>
        <div className="eyebrow">How it works</div>
        <h1 style={{ fontSize: 'clamp(32px, 4.4vw, 48px)', marginTop: 14, maxWidth: 640 }}>
          Five steps between "I have no idea" and knowing exactly what's happening in your business.
        </h1>
      </section>

      <section className="container" style={{ padding: '20px 0 80px' }}>
        <div style={{ position: 'relative', paddingLeft: 34 }}>
          <div style={{ position: 'absolute', left: 8, top: 8, bottom: 8, width: 1, background: 'var(--border)' }} />
          {steps.map((s, i) => (
            <motion.div key={s.t} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5, delay: i * 0.05 }}
              style={{ position: 'relative', marginBottom: 44 }}>
              <div style={{
                position: 'absolute', left: -34, top: 2, width: 17, height: 17, borderRadius: '50%',
                background: 'var(--bg)', border: '2px solid var(--accent)',
                boxShadow: '0 0 0 4px var(--bg)'
              }} />
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, color: 'var(--accent)', marginBottom: 6 }}>
                Step {i + 1}
              </div>
              <h3 style={{ fontSize: 22, marginBottom: 8 }}>{s.t}</h3>
              <p style={{ maxWidth: 520 }}>{s.d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section style={{ borderTop: '1px solid var(--border)', padding: '80px 0' }}>
        <div className="container">
          <h2 style={{ fontSize: 'clamp(26px, 3.2vw, 36px)', marginBottom: 8 }}>Real questions, real answers</h2>
          <p style={{ marginBottom: 36 }}>No jargon. No made-up numbers. Just what's true, and what to do about it.</p>
          <div style={{ display: 'grid', gap: 18 }}>
            {examples.map((e, i) => (
              <motion.div key={e.q} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                className="card" style={{ padding: 24 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 10 }}>
                  "{e.q}"
                </div>
                <p style={{ fontSize: 14.5, color: 'var(--text-secondary)' }}>{e.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageWrap>
  );
}
