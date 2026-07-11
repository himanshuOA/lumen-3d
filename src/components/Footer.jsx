export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border)', padding: '48px 0', marginTop: 100 }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 20 }}>Lumen</div>
          <p style={{ fontSize: 13, marginTop: 6, color: 'var(--text-muted)' }}>by Ocularity Analytics</p>
        </div>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', alignSelf: 'center' }}>
          You cannot have Ocularity without Lumen.
        </p>
      </div>
    </footer>
  );
}
