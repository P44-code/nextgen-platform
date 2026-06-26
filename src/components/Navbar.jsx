import { useState, useEffect } from 'react';

const NAV_LINKS = [
  { label: 'Platform',  href: '#features'  },
  { label: 'Pricing',   href: '#pricing'   },
  { label: 'Integrations', href: '#marquee' },
  { label: 'Docs',      href: '#'          },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      role="banner"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: 'background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
        background: scrolled
          ? 'rgba(23, 40, 54, 0.85)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(24px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(24px)' : 'none',
        borderBottom: scrolled
          ? '1px solid rgba(217, 232, 226, 0.1)'
          : '1px solid transparent',
        boxShadow: scrolled ? '0 4px 32px rgba(0,0,0,0.3)' : 'none',
      }}
    >
      <nav
        aria-label="Main navigation"
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '0 24px',
          height: 68,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 24,
        }}
      >
        {/* Logo */}
        <a
          href="#hero"
          aria-label="NexGen Flow Home"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            textDecoration: 'none',
            flexShrink: 0,
          }}
        >
          {/* SVG Logo Mark */}
          <div style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: 'linear-gradient(135deg, #FFC801 0%, #FF9932 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 14px rgba(255,200,1,0.35)',
          }}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 10 L8 6 L12 10 L16 6" stroke="#172836" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M4 14 L8 10 L12 14 L16 10" stroke="#172836" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.55"/>
            </svg>
          </div>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontWeight: 700,
            fontSize: 17,
            color: '#F1F6F4',
            letterSpacing: '-0.3px',
          }}>
            NexGen<span style={{ color: '#FFC801' }}>Flow</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <ul
          role="list"
          style={{
            display: 'flex',
            listStyle: 'none',
            gap: 4,
            padding: 0,
          }}
          className="hidden md:flex"
        >
          {NAV_LINKS.map(link => (
            <li key={link.label}>
              <a
                href={link.href}
                style={{
                  fontFamily: 'var(--font-inter)',
                  fontSize: 14,
                  fontWeight: 500,
                  color: 'rgba(241,246,244,0.75)',
                  textDecoration: 'none',
                  padding: '8px 14px',
                  borderRadius: 8,
                  transition: 'color 0.2s ease, background 0.2s ease',
                  display: 'block',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = '#F1F6F4';
                  e.currentTarget.style.background = 'rgba(255,200,1,0.07)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = 'rgba(241,246,244,0.75)';
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
          <a
            href="#pricing"
            className="btn-ghost hidden md:inline-flex"
            style={{ padding: '9px 20px', fontSize: 14 }}
          >
            Sign In
          </a>
          <a
            href="#pricing"
            className="btn-primary"
            style={{ padding: '9px 20px', fontSize: 14 }}
          >
            Start Free Trial
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(m => !m)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="md:hidden"
            style={{
              background: 'rgba(17,76,90,0.5)',
              border: '1px solid rgba(217,232,226,0.15)',
              borderRadius: 8,
              width: 36,
              height: 36,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#F1F6F4',
              marginLeft: 4,
            }}
          >
            {menuOpen ? (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div
          style={{
            background: 'rgba(23,40,54,0.97)',
            backdropFilter: 'blur(24px)',
            borderTop: '1px solid rgba(217,232,226,0.1)',
            padding: '16px 24px 24px',
            animation: 'fade-in 0.2s ease-out',
          }}
        >
          <ul role="list" style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4 }}>
            {NAV_LINKS.map(link => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    display: 'block',
                    padding: '12px 16px',
                    borderRadius: 10,
                    fontFamily: 'var(--font-inter)',
                    fontSize: 15,
                    fontWeight: 500,
                    color: '#D9E8E2',
                    textDecoration: 'none',
                    transition: 'background 0.2s ease',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,200,1,0.07)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
