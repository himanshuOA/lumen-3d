import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageWrap from '../components/PageWrap';

const plans = [
  {
    name: 'Starter', price: '₹1,999', period: '/month',
    d: 'For founders running one Shopify store who just want a straight answer, daily.',
    features: ['1 store connected', 'Unlimited WhatsApp questions', 'Daily summary at 9am', 'Shopify + Razorpay'],
  },
  {
    name: 'Growth', price: '₹5,999', period: '/month',
    d: 'For teams selling across channels who need the full Indian stack in one thread.',
    features: ['Up to 3 stores', 'Everything in Starter', 'Shiprocket, Blinkit, Meesho, Unicommerce', 'Weekly founder digest', 'Priority response time'],
    highlight: true,
  },
  {
    name: 'Scale', price: 'Talk to us', period: '',
    d: 'For multi-brand operators and agencies managing several D2C businesses.',
    features: ['Unlimited stores', 'Everything in Growth', 'Team seats on WhatsApp', 'Dedicated onboarding'],
  },
];

export default function Pricing() {
  return (
    <PageWrap>
      <section className="container" style={{ padding: '72px 0 20px', textAlign: 'center' }}>
        <div className="eyebrow">Pricing</div>
        <h1 style={{ fontSize: 'clamp(32px, 4.4vw, 48px)', marginTop: 14 }}>
          Priced like a tool, not like an analyst's salary.
        </h1>
        <p style={{ maxWidth: 480, margin: '16px auto 0' }}>
          No setup fee. No dashboard seat limits. Cancel from WhatsApp any time — just type "cancel".
        </p>
      </section>

      <section className="container" style={{ padding: '48px 0 90px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22 }}>
          {plans.map((p, i) => (
            <motion.div key={p.name}
              initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.55, delay: i * 0.1 }}
              className="card" style={{
                padding: 30,
                borderColor: p.highlight ? 'var(--accent)' : 'var(--border)',
                position: 'relative',
                transform: p.highlight ? 'translateY(-10px)' : 'none',
              }}>
              {p.highlight && (
                <span style={{
                  position: 'absolute', top: -12, left: 30, background: 'var(--accent)',
                  color: '#17130A', fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 999
                }}>MOST FOUNDERS PICK THIS</span>
              )}
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, marginBottom: 6 }}>{p.name}</div>
              <p style={{ fontSize: 13.5, minHeight: 44 }}>{p.d}</p>
              <div style={{ margin: '22px 0 22px' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 38 }}>{p.price}</span>
                <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>{p.period}</span>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 26px', display: 'grid', gap: 10 }}>
                {p.features.map(f => (
                  <li key={f} style={{ fontSize: 13.5, display: 'flex', gap: 8, color: 'var(--text-secondary)' }}>
                    <span style={{ color: 'var(--success)' }}>✓</span>{f}
                  </li>
                ))}
              </ul>
              <Link to="/waitlist" className={p.highlight ? 'btn btn-primary' : 'btn btn-ghost'} style={{ width: '100%', justifyContent: 'center' }}>
                {p.price === 'Talk to us' ? 'Contact us' : 'Join the waitlist'}
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </PageWrap>
  );
}
