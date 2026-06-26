// Infinite partner logo marquee — dual rows, opposite directions
// Implemented with hardware-accelerated CSS transforms only (no JS scroll)

const PARTNERS_ROW1 = [
  { name: 'Snowflake',      icon: '❄️' },
  { name: 'Databricks',     icon: '🔷' },
  { name: 'AWS S3',         icon: '🟠' },
  { name: 'Google BigQuery',icon: '🔵' },
  { name: 'Kafka',          icon: '🌊' },
  { name: 'dbt Labs',       icon: '🔧' },
  { name: 'Fivetran',       icon: '⚡' },
  { name: 'Airflow',        icon: '🌬️' },
  { name: 'Spark',          icon: '✨' },
  { name: 'PostgreSQL',     icon: '🐘' },
];

const PARTNERS_ROW2 = [
  { name: 'Salesforce',     icon: '☁️' },
  { name: 'HubSpot',        icon: '🟠' },
  { name: 'Stripe',         icon: '💳' },
  { name: 'MongoDB',        icon: '🌿' },
  { name: 'Redis',          icon: '🔴' },
  { name: 'Kubernetes',     icon: '⚙️' },
  { name: 'Terraform',      icon: '🏗️' },
  { name: 'Looker',         icon: '📊' },
  { name: 'Segment',        icon: '🟢' },
  { name: 'Amplitude',      icon: '📈' },
];

function PartnerLogo({ name, icon }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        padding: '10px 22px',
        background: 'rgba(17,76,90,0.4)',
        border: '1px solid rgba(217,232,226,0.1)',
        borderRadius: 50,
        marginRight: 16,
        whiteSpace: 'nowrap',
        flexShrink: 0,
        transition: 'border-color 0.2s ease, background 0.2s ease',
        cursor: 'default',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'rgba(255,200,1,0.35)';
        e.currentTarget.style.background  = 'rgba(255,200,1,0.06)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'rgba(217,232,226,0.1)';
        e.currentTarget.style.background  = 'rgba(17,76,90,0.4)';
      }}
    >
      <span style={{ fontSize: 18 }} role="img" aria-label={name}>{icon}</span>
      <span style={{
        fontFamily: 'var(--font-inter)',
        fontSize: 13,
        fontWeight: 600,
        color: 'rgba(241,246,244,0.75)',
        letterSpacing: '-0.1px',
      }}>{name}</span>
    </div>
  );
}

function MarqueeRow({ partners, reverse = false }) {
  // Duplicate list to create seamless loop
  const doubled = [...partners, ...partners];
  return (
    <div
      style={{
        overflow: 'hidden',
        position: 'relative',
        padding: '6px 0',
      }}
    >
      {/* Fade masks */}
      <div aria-hidden="true" style={{
        position: 'absolute',
        inset: 0,
        zIndex: 2,
        pointerEvents: 'none',
        background: `linear-gradient(to right,
          #172836 0%,
          transparent 8%,
          transparent 92%,
          #172836 100%)`,
      }}/>
      <div
        style={{
          display: 'flex',
          willChange: 'transform',
          animation: reverse
            ? 'marquee-reverse 28s linear infinite'
            : 'marquee 32s linear infinite',
        }}
      >
        {doubled.map((p, i) => (
          <PartnerLogo key={`${p.name}-${i}`} {...p} />
        ))}
      </div>
    </div>
  );
}

export default function PartnerMarquee() {
  return (
    <section
      id="marquee"
      aria-label="Trusted integration partners and data connectors"
      style={{
        padding: '80px 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle separator line */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: '10%',
        right: '10%',
        height: 1,
        background: 'linear-gradient(to right, transparent, rgba(217,232,226,0.1), transparent)',
      }}/>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', marginBottom: 40 }}>
        <div style={{ textAlign: 'center' }}>
          <p className="section-label" style={{ marginBottom: 12 }}>150+ Native Integrations</p>
          <h2 style={{
            fontFamily: 'var(--font-inter)',
            fontSize: 'clamp(22px, 3vw, 32px)',
            fontWeight: 700,
            color: '#F1F6F4',
            letterSpacing: '-0.5px',
            lineHeight: 1.25,
          }}>
            Plug into your existing stack instantly.
          </h2>
          <p style={{
            fontFamily: 'var(--font-inter)',
            fontSize: 15,
            color: 'rgba(217,232,226,0.6)',
            marginTop: 10,
          }}>
            No custom connectors needed. NexGen Flow speaks your data's language natively.
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <MarqueeRow partners={PARTNERS_ROW1} reverse={false} />
        <MarqueeRow partners={PARTNERS_ROW2} reverse={true}  />
      </div>
    </section>
  );
}
