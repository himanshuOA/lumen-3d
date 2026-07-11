import { motion } from 'framer-motion';

const bubbleVariants = {
  hidden: { opacity: 0, y: 16, scale: 0.98 },
  visible: (i) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { delay: 0.3 + i * 0.35, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }
  })
};

export default function ChatMock() {
  return (
    <div className="card" style={{
      padding: 22, width: '100%', maxWidth: 380,
      background: 'linear-gradient(180deg, #1A1B23, #15161D)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
        <div style={{
          width: 34, height: 34, borderRadius: '50%',
          background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--font-display)', color: '#17130A', fontSize: 16
        }}>L</div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600 }}>Lumen</div>
          <div style={{ fontSize: 11.5, color: 'var(--success)' }}>● online on WhatsApp</div>
        </div>
      </div>

      <motion.div custom={0} variants={bubbleVariants} initial="hidden" animate="visible"
        style={{
          alignSelf: 'flex-end', marginLeft: 'auto', maxWidth: '82%',
          background: 'var(--accent)', color: '#17130A', padding: '10px 14px',
          borderRadius: '14px 14px 3px 14px', fontSize: 13.5, marginBottom: 12, fontWeight: 500
        }}>
        What were my best selling products last 30 days?
      </motion.div>

      <motion.div custom={1} variants={bubbleVariants} initial="hidden" animate="visible"
        style={{
          maxWidth: '90%', background: '#242530', color: 'var(--text-primary)',
          padding: '11px 14px', borderRadius: '14px 14px 14px 3px', fontSize: 13.5, marginBottom: 12, lineHeight: 1.55
        }}>
        Your best seller was the <b>Savannah Bedding Set</b> — ₹53,986 revenue from just 2 units.
        Highest volume was <b>Personalised Pillow</b> at 15 units.
        <br /><br />
        Want me to check if you have enough stock to last the month?
      </motion.div>

      <motion.div custom={2} variants={bubbleVariants} initial="hidden" animate="visible"
        style={{
          alignSelf: 'flex-end', marginLeft: 'auto', maxWidth: '60%',
          background: 'var(--accent)', color: '#17130A', padding: '10px 14px',
          borderRadius: '14px 14px 3px 14px', fontSize: 13.5, fontWeight: 500
        }}>
        Yes please
      </motion.div>
    </div>
  );
}
