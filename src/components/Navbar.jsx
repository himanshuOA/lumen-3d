import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const links = [
  { to: '/', label: 'Home' },
  { to: '/how-it-works', label: 'How it works' },
  { to: '/stack', label: 'The Stack' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/waitlist', label: 'Join Waitlist' },
];

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      style={{
        position: 'sticky', top: 0, zIndex: 50,
        backdropFilter: 'blur(14px)',
        background: 'rgba(15,17,23,0.72)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
        <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <span style={{
            width: 10, height: 10, borderRadius: '50%',
            background: 'var(--accent)', boxShadow: '0 0 14px 3px rgba(245,166,35,0.7)'
          }} />
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, letterSpacing: '0.01em' }}>Lumen</span>
        </NavLink>
        <nav style={{ display: 'flex', gap: 30 }} className="nav-links">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              style={({ isActive }) => ({
                fontSize: 14.5,
                color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                fontWeight: isActive ? 600 : 500,
              })}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}
