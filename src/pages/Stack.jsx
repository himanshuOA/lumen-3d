import { motion } from 'framer-motion';
import { Suspense, lazy } from 'react';
import PageWrap from '../components/PageWrap';
const FloatBlob = lazy(() => import('../components/FloatBlob'));

const integrations = [
  { n: 'Shopify', c: 'Storefront', d: 'Orders, products, inventory, customer data — read live, never re-entered.' },
  { n: 'Razorpay', c: 'Payments', d: 'Settlement timing, payment success rates, and where money is actually stuck.' },
  { n: 'Shiprocket', c: 'Logistics', d: 'RTO rates, delivery delays, courier performance by pincode.' },
  { n: 'Blinkit', c: 'Quick commerce', d: 'Dark-store sell-through and stock-out windows, in near real time.' },
  { n: 'Meesho', c: 'Marketplace', d: 'Marketplace order volume next to your D2C numbers — one picture, not two tabs.' },
  { n: 'Unicommerce', c: 'Order management', d: 'Multi-channel fulfilment status without switching between five logins.' },
];

export default function Stack() {
  return (
    <PageWrap>
      <section className="container two-col" style={{ padding: '52px 0 0', display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 30, alignItems: 'center' }}>
        <div>
          <div className="eyebrow">The Indian D2C stack</div>
          <h1 style={{ fontSize: 'clamp(32px, 4.4vw, 48px)', marginTop: 14, maxWidth: 680 }}>
            Triple Whale was built for Shopify + Meta. Indian founders run on a completely different stack.
          </h1>
          <p style={{ marginTop: 18, maxWidth: 600, fontSize: 16 }}>
            Razorpay for payments. Shiprocket for logistics. Blinkit and Meesho for distribution.
            Unicommerce to hold it together. We built Lumen to speak all of it fluently — because no
            US-built tool ever will.
          </p>
        </div>
        <Suspense fallback={null}>
          <FloatBlob height={380} />
        </Suspense>
      </section>

      <section className="container" style={{ padding: '48px 0 90px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {integrations.map((it, i) => (
            <motion.div key={it.n}
              initial={{ opacity: 0, y: 24, rotateX: -8 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
              whileHover={{ y: -6, borderColor: 'var(--accent)' }}
              className="card" style={{ padding: 26, transformStyle: 'preserve-3d', perspective: 800 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 24 }}>{it.n}</div>
                <span style={{
                  fontSize: 11, color: 'var(--success)', border: '1px solid var(--success)',
                  padding: '3px 9px', borderRadius: 999
                }}>{it.c}</span>
              </div>
              <p style={{ fontSize: 14 }}>{it.d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section style={{ borderTop: '1px solid var(--border)', padding: '70px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(24px, 3vw, 32px)', maxWidth: 620, margin: '0 auto 12px' }}>
            One data stack. One conversation. No dashboard tabs.
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>More integrations rolling out as founders ask for them.</p>
        </div>
      </section>
    </PageWrap>
  );
}
