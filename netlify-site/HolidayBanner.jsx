// Seasonal: remove this component (and its line in index.html) after the holidays.
function HolidayBanner() {
  React.useEffect(() => {
    if (document.getElementById('holiday-banner-styles')) return;
    const style = document.createElement('style');
    style.id = 'holiday-banner-styles';
    style.textContent = `
      .holiday-banner-cta:hover { background: transparent !important; color: var(--sfh-gold-300) !important; }
      @media (max-width: 760px) {
        .holiday-banner-inner { flex-direction: column; text-align: center; padding: 28px 16px !important; }
        .holiday-banner-holly { display: none; }
      }
    `;
    document.head.appendChild(style);
  }, []);

  return (
    <section style={{ background: 'var(--sfh-navy-900)', borderBottom: '4px solid #9e1b22' }}>
      <div className="holiday-banner-inner" style={{
        maxWidth: 1080, margin: '0 auto', padding: '28px 32px',
        display: 'flex', alignItems: 'center', gap: 28,
      }}>
        <svg className="holiday-banner-holly" width="44" height="28" viewBox="0 0 44 28" aria-hidden="true" style={{ flex: 'none' }}>
          <path d="M22 16 C14 4, 4 6, 1 10 C5 11, 6 14, 4 17 C9 16, 12 19, 12 22 C16 19, 19 19, 22 16 Z" fill="#2f6b45" />
          <path d="M22 16 C30 4, 40 6, 43 10 C39 11, 38 14, 40 17 C35 16, 32 19, 32 22 C28 19, 25 19, 22 16 Z" fill="#2f6b45" />
          <circle cx="19" cy="17" r="3.2" fill="#c8202b" /><circle cx="25" cy="17" r="3.2" fill="#c8202b" /><circle cx="22" cy="21.5" r="3.2" fill="#c8202b" />
        </svg>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '0.24em', textTransform: 'uppercase', fontWeight: 600, color: 'var(--sfh-gold-400)', marginBottom: 6 }}>
            Holiday Gifts
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 2.6vw, 30px)', color: 'var(--sfh-cream)', lineHeight: 1.2, marginBottom: 6 }}>
            Give the Gift of the Hunt
          </div>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, lineHeight: 1.6, color: 'rgba(250,246,238,0.8)' }}>
            Sponsor a hound, give a day in the field, shop hunt gear, or browse gift ideas for the riders on your list.
          </div>
        </div>
        <a href="/holiday-gifts" className="holiday-banner-cta" style={{
          flex: 'none', fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 12,
          letterSpacing: '0.18em', textTransform: 'uppercase', textDecoration: 'none',
          padding: '14px 26px', background: 'var(--sfh-gold-400)', color: 'var(--sfh-navy-900)',
          border: '2px solid var(--sfh-gold-400)', borderRadius: 2, transition: 'all 200ms',
        }}>See Holiday Gifts →</a>
      </div>
    </section>
  );
}

window.HolidayBanner = HolidayBanner;
