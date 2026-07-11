import { useRef, useEffect, useState, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageWrap from '../components/PageWrap';
import ChatMock from '../components/ChatMock';
const Scene3D = lazy(() => import('../components/Scene3D'));

const chapters = [
  {
    eyebrow: 'Chapter 01 — The problem',
    title: <>Your business data is<br />dark, scattered, unreadable.</>,
    body: 'Shopify in one tab. Razorpay in another. Shiprocket somewhere else. Fifteen thousand numbers, and not one straight answer.',
  },
  {
    eyebrow: 'Chapter 02 — The light',
    title: <>Lumen throws<br />light on it.</>,
    body: 'A lumen is the SI unit of light — the measure of what a source emits. We named the product after the physics of seeing clearly.',
  },
  {
    eyebrow: 'Chapter 03 — The stack',
    title: <>The whole Indian stack,<br />woven into one thread.</>,
    body: 'Razorpay. Shiprocket. Blinkit. Meesho. Unicommerce. The platforms US tools will never integrate — connected, and talking to each other.',
  },
  {
    eyebrow: 'Chapter 04 — The clarity',
    title: <>One message.<br />One answer. One next step.</>,
    body: 'No dashboard. No data literacy required. Ask on WhatsApp the way you\u2019d ask a smart employee — and get the number that matters.',
  },
];

export default function Home() {
  const scrollRef = useRef(0);
  const trackRef = useRef(null);
  const [chapter, setChapter] = useState(0);

  useEffect(() => {
    let ticking = false;
    let lastChapter = 0;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        if (!trackRef.current) return;
        const el = trackRef.current;
        const total = el.scrollHeight - window.innerHeight;
        const y = Math.min(Math.max(-el.getBoundingClientRect().top, 0), total);
        const p = total > 0 ? y / total : 0;
        scrollRef.current = p * 3;           // drives the shader morph 0..3 (no React re-render)
        const c = Math.min(3, Math.round(p * 3));
        if (c !== lastChapter) { lastChapter = c; setChapter(c); }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <PageWrap>
      <Suspense fallback={null}>
        <Scene3D scrollRef={scrollRef} />
      </Suspense>

      {/* progress rail */}
      <div style={{
        position: 'fixed', right: 26, top: '50%', transform: 'translateY(-50%)',
        zIndex: 10, display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center'
      }}>
        {chapters.map((_, i) => {
          const active = chapter === i;
          return (
            <div key={i} style={{
              width: active ? 9 : 6, height: active ? 9 : 6, borderRadius: '50%',
              background: active ? 'var(--accent)' : 'var(--border)',
              boxShadow: active ? '0 0 10px 2px rgba(245,166,35,0.6)' : 'none',
              transition: 'all .35s'
            }} />
          );
        })}
      </div>

      {/* hero overlay — chapter 0 */}
      <div ref={trackRef} style={{ position: 'relative', zIndex: 2 }}>
        <Chapter index={0} first>
          <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}>
            <div className="eyebrow" style={{ marginBottom: 18 }}>Lumen · by Ocularity Analytics</div>
            <h1 style={{ fontSize: 'clamp(42px, 6.5vw, 84px)' }}>
              {chapters[0].title}
            </h1>
            <p style={{ fontSize: 18, marginTop: 22, maxWidth: 500 }}>{chapters[0].body}</p>
            <div style={{ display: 'flex', gap: 14, marginTop: 34 }}>
              <Link to="/waitlist" className="btn btn-primary">Join the waitlist</Link>
              <a href="#c1" className="btn btn-ghost">Scroll — watch the light ↓</a>
            </div>
          </motion.div>
        </Chapter>

        <Chapter index={1} id="c1">
          <ChapterText c={chapters[1]} align="right" />
        </Chapter>

        <Chapter index={2}>
          <ChapterText c={chapters[2]} />
        </Chapter>

        <Chapter index={3}>
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr auto', gap: 50,
            alignItems: 'center', width: '100%'
          }} className="final-grid">
            <ChapterText c={chapters[3]} noReveal={false} />
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <ChatMock />
            </motion.div>
          </div>
        </Chapter>

        {/* closing CTA */}
        <section style={{ position: 'relative', zIndex: 2, padding: '10vh 0 16vh' }}>
          <div className="container" style={{ textAlign: 'center' }}>
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <h2 style={{ fontSize: 'clamp(30px, 4.4vw, 52px)', marginBottom: 18 }}>
                Founders blind to their numbers,<br />suddenly see clearly.
              </h2>
              <p style={{ maxWidth: 480, margin: '0 auto 30px' }}>
                We're onboarding a small first batch of Indian D2C founders. WhatsApp number is all you need.
              </p>
              <Link to="/waitlist" className="btn btn-primary" style={{ fontSize: 16, padding: '15px 34px' }}>
                Get early access
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
    </PageWrap>
  );
}

function Chapter({ children, index, first, id }) {
  return (
    <section id={id} style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      position: 'relative', zIndex: 2
    }}>
      <div className="container" style={{ width: '100%' }}>{children}</div>
    </section>
  );
}

function ChapterText({ c, align }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: '-25%' }}
      transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
      style={{
        maxWidth: 560,
        marginLeft: align === 'right' ? 'auto' : 0,
        textAlign: align === 'right' ? 'right' : 'left',
      }}>
      <div className="eyebrow" style={{ marginBottom: 16 }}>{c.eyebrow}</div>
      <h2 style={{ fontSize: 'clamp(34px, 5vw, 62px)' }}>{c.title}</h2>
      <p style={{ fontSize: 17, marginTop: 18 }}>{c.body}</p>
    </motion.div>
  );
}
