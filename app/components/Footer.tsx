// app/components/Footer.tsx

export default function Footer() {
  return (
    <footer>
      <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '16px' }}>
        <a href="mailto:morgunova5018@gmail.com" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>
          📧 morgunova5018@gmail.com
        </a>
        <a href="https://t.me/Saneccka22" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>
          💬 Telegram
        </a>
        <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>
          📞 +375 (29) 756-15-34
        </a>
        <a href="/privacy" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>
          🔒 Политика конфиденциальности
        </a>
      </div>
      <p>© 2026 МебельПроект — чертежи мебели для мастеров и любителей.</p>
    </footer>
  );
}