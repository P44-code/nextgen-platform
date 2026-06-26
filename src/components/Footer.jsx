const FOOTER_LINKS = {
  Product:   ['Pipelines', 'Transformations', 'Monitoring', 'Governance', 'Changelog'],
  Developers:['Documentation', 'API Reference', 'SDK', 'Status Page', 'Open Source'],
  Company:   ['About', 'Blog', 'Careers', 'Press Kit', 'Security'],
  Legal:     ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'DPA'],
};

export default function Footer() {
  return (
    <footer
      role="contentinfo"
      style={{
        borderTop: '1px solid rgba(241,246,244,0.07)',
        padding:   'clamp(48px, 6vw, 80px) 0 32px',
        position:  'relative',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>

        {/* Top: Brand + Links */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'clamp(200px, 28%, 260px) repeat(4, 1fr)',
          gap: 'clamp(24px, 4vw, 48px)',
          marginBottom: 56,
          flexWrap: 'wrap',
        }}
        className="footer-grid"
        >
          {/* Brand column */}
          <div>
            <a
              href="#hero"
              aria-label="NexGen Flow Home"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 9,
                textDecoration: 'none', marginBottom: 16,
              }}
            >
              <div style={{
                width: 32, height: 32, borderRadius: 9,
                background: 'linear-gradient(135deg, #FFC801 0%, #FF9932 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M4 10 L8 6 L12 10 L16 6" stroke="#172836" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M4 14 L8 10 L12 14 L16 10" stroke="#172836" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.55"/>
                </svg>
              </div>
              <span style={{
                fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 15,
                color: '#F1F6F4',
              }}>
                NexGen<span style={{ color: '#FFC801' }}>Flow</span>
              </span>
            </a>

            <p style={{
              fontFamily: 'var(--font-inter)',
              fontSize: 13,
              color: 'rgba(217,232,226,0.45)',
              lineHeight: 1.65,
              marginBottom: 20,
            }}>
              AI-driven data automation for teams that can't afford downtime.
            </p>

            {/* Social links */}
            <div style={{ display: 'flex', gap: 8 }}>
              {[
                { label: 'GitHub',   href: '#', path: 'M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z' },
                { label: 'Twitter/X', href: '#', path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.736l7.736-8.844-8.107-10.656h6.278l4.259 5.631 4.342-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
                { label: 'LinkedIn',  href: '#', path: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z' },
              ].map(({ label, href, path }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  style={{
                    width: 32, height: 32, borderRadius: 8,
                    background: 'rgba(241,246,244,0.05)',
                    border: '1px solid rgba(241,246,244,0.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'rgba(217,232,226,0.5)',
                    transition: 'color 0.2s ease, border-color 0.2s ease, background 0.2s ease',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = '#FFC801';
                    e.currentTarget.style.borderColor = 'rgba(255,200,1,0.3)';
                    e.currentTarget.style.background = 'rgba(255,200,1,0.06)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = 'rgba(217,232,226,0.5)';
                    e.currentTarget.style.borderColor = 'rgba(241,246,244,0.08)';
                    e.currentTarget.style.background = 'rgba(241,246,244,0.05)';
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d={path}/>
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group}>
              <h4 style={{
                fontFamily: 'var(--font-inter)',
                fontSize: 12,
                fontWeight: 700,
                color: 'rgba(241,246,244,0.4)',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                marginBottom: 16,
              }}>
                {group}
              </h4>
              <ul role="list" style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {links.map(link => (
                  <li key={link}>
                    <a
                      href="#"
                      style={{
                        fontFamily: 'var(--font-inter)',
                        fontSize: 13,
                        color: 'rgba(217,232,226,0.5)',
                        textDecoration: 'none',
                        transition: 'color 0.18s ease',
                        lineHeight: 1.4,
                      }}
                      onMouseEnter={e => { e.currentTarget.style.color = '#F1F6F4'; }}
                      onMouseLeave={e => { e.currentTarget.style.color = 'rgba(217,232,226,0.5)'; }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(241,246,244,0.07)',
          paddingTop: 24,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          flexWrap: 'wrap',
        }}>
          <p style={{
            fontFamily: 'var(--font-inter)',
            fontSize: 12,
            color: 'rgba(217,232,226,0.3)',
          }}>
            © {new Date().getFullYear()} NexGen Flow Inc. All rights reserved.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 6, height: 6, borderRadius: '50%',
              background: '#34d399',
              boxShadow: '0 0 6px #34d399',
            }}/>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              color: 'rgba(217,232,226,0.3)',
              letterSpacing: '0.3px',
            }}>
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
