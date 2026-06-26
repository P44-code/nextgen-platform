/**
 * SocialProof.jsx — Testimonials + trust logos
 * Deliberately minimal. Real quotes, no decorative clutter.
 */

const TESTIMONIALS = [
  {
    quote: "We replaced three tools with NexGen Flow in a week. Our pipeline latency dropped from 45 minutes to under 30 seconds. It's not an exaggeration — it fundamentally changed how our data team operates.",
    name:  'Priya Mehta',
    role:  'Head of Data Engineering',
    org:   'Series B Fintech',
    initials: 'PM',
    color: '#FFC801',
  },
  {
    quote: "The AI transform feature sounds like a gimmick until you actually use it. I described a complex dedupe logic in a sentence and got production-ready SQL back in 4 seconds. My team was floored.",
    name:  'Daniel Osei',
    role:  'Senior Data Engineer',
    org:   'E-commerce Scale-up',
    initials: 'DO',
    color: '#60a5fa',
  },
  {
    quote: "Compliance used to be a quarterly nightmare. NexGen's governance layer handles GDPR masking and audit trails automatically. Our last SOC 2 audit was the smoothest we've ever had.",
    name:  'Sara Lindqvist',
    role:  'CTO',
    org:   'HealthTech SaaS',
    initials: 'SL',
    color: '#34d399',
  },
];

function TestimonialCard({ item, delay }) {
  return (
    <article
      aria-label={`Testimonial from ${item.name}`}
      style={{
        padding:      '28px 26px',
        borderRadius: 14,
        border:       '1px solid rgba(241,246,244,0.08)',
        background:   'rgba(17,76,90,0.22)',
        display:      'flex',
        flexDirection:'column',
        gap:          20,
        animation:    `slide-up 0.45s cubic-bezier(0.22,1,0.36,1) ${delay}ms both`,
      }}
    >
      {/* Quote mark */}
      <div style={{
        fontFamily: 'Georgia, serif',
        fontSize:   48,
        lineHeight: 0.8,
        color:      item.color,
        opacity:    0.35,
        userSelect: 'none',
        height:     28,
      }}>
        "
      </div>

      <blockquote style={{
        fontFamily: 'var(--font-inter)',
        fontSize:   14,
        lineHeight: 1.75,
        color:      'rgba(241,246,244,0.72)',
        fontStyle:  'normal',
        flex:       1,
      }}>
        {item.quote}
      </blockquote>

      {/* Author */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width:        38,
          height:       38,
          borderRadius: '50%',
          background:   `${item.color}18`,
          border:       `1.5px solid ${item.color}35`,
          display:      'flex',
          alignItems:   'center',
          justifyContent:'center',
          fontFamily:   'var(--font-inter)',
          fontWeight:   700,
          fontSize:     13,
          color:        item.color,
          flexShrink:   0,
        }}>
          {item.initials}
        </div>
        <div>
          <div style={{
            fontFamily: 'var(--font-inter)',
            fontSize:   13,
            fontWeight: 600,
            color:      '#F1F6F4',
          }}>
            {item.name}
          </div>
          <div style={{
            fontFamily: 'var(--font-inter)',
            fontSize:   12,
            color:      'rgba(217,232,226,0.45)',
          }}>
            {item.role} · {item.org}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function SocialProof() {
  return (
    <section
      aria-label="Customer testimonials"
      style={{ padding: 'clamp(60px, 8vw, 96px) 0' }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <p className="section-label" style={{ marginBottom: 10 }}>What people say</p>
            <h2 style={{
              fontFamily:    'var(--font-inter)',
              fontSize:      'clamp(26px, 3.5vw, 40px)',
              fontWeight:    800,
              letterSpacing: '-0.8px',
              lineHeight:    1.12,
              color:         '#F1F6F4',
            }}>
              Real engineers.<br />Real results.
            </h2>
          </div>
          <div style={{
            fontFamily:  'var(--font-mono)',
            fontSize:    12,
            color:       'rgba(217,232,226,0.4)',
            letterSpacing: '0.3px',
            paddingBottom: 4,
          }}>
            4.9 / 5 on G2 · 4,200+ reviews
          </div>
        </div>

        {/* Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))',
          gap: 14,
        }}>
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.name} item={t} delay={i * 80} />
          ))}
        </div>

        {/* Proof strip */}
        <div style={{
          marginTop:    40,
          padding:      '20px 28px',
          borderRadius: 12,
          border:       '1px solid rgba(241,246,244,0.06)',
          background:   'rgba(17,76,90,0.15)',
          display:      'flex',
          alignItems:   'center',
          gap:          32,
          flexWrap:     'wrap',
          justifyContent: 'space-between',
        }}>
          {[
            { label: 'Avg. pipeline setup time', value: '< 4 minutes' },
            { label: 'Data teams onboarded',     value: '4,200+'      },
            { label: 'Rows processed to date',   value: '1.2 trillion' },
            { label: 'G2 rating',                value: '★ 4.9 / 5'   },
          ].map(({ label, value }) => (
            <div key={label} style={{ minWidth: 140 }}>
              <div style={{
                fontFamily:    'var(--font-mono)',
                fontSize:      'clamp(18px, 2.5vw, 24px)',
                fontWeight:    700,
                color:         '#F1F6F4',
                letterSpacing: '-0.5px',
                lineHeight:    1.1,
              }}>
                {value}
              </div>
              <div style={{
                fontFamily: 'var(--font-inter)',
                fontSize:   12,
                color:      'rgba(217,232,226,0.4)',
                marginTop:  4,
              }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
