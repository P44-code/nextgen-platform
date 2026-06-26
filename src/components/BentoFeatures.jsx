import { useState, useEffect, useCallback, useRef } from 'react';

const MOBILE_BP = 768;

const FEATURES = [
  {
    id:    'ingest',
    label: 'Universal Ingestion',
    sub:   'Any source. Zero connectors to write.',
    desc:  'Point NexGen at a database, S3 bucket, Kafka topic, or any of 150+ APIs. Schema is inferred. Pipeline is live in under 60 seconds.',
    stat:  '150+ sources',
    code:  `nexgen.ingest("s3://prod-bucket/**")`,
    color: '#FFC801',
    icon:  (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M11 6v10M6 11h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    gridArea: 'a',
    wide: true,
  },
  {
    id:    'transform',
    label: 'AI Transformations',
    sub:   'English in. Optimized SQL out.',
    desc:  'Write transforms in plain language. The engine produces, validates, and versions the SQL. Full lineage and one-click rollback included.',
    stat:  'p99 < 50ms',
    code:  `transform.ai("dedupe + normalize emails")`,
    color: '#FF9932',
    icon:  (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M4 11h14M14 7l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    gridArea: 'b',
    wide: false,
  },
  {
    id:    'monitor',
    label: 'Pipeline Observability',
    sub:   'Catch anomalies before users do.',
    desc:  'Row counts, schema drift, SLA breaches, freshness checks — all surfaced automatically. No dashboards to build.',
    stat:  '99.99% SLA',
    code:  `monitor.alert({ metric: "row_count", drift: ">5%" })`,
    color: '#60a5fa',
    icon:  (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M3 15L7 9l4 4 4-6 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    gridArea: 'c',
    wide: false,
  },
  {
    id:    'govern',
    label: 'Data Governance',
    sub:   'GDPR. HIPAA. SOC 2. Out of the box.',
    desc:  'Automatic PII tagging, field-level masking, retention enforcement, and audit trails. Compliance is not an afterthought — it is the default.',
    stat:  'ISO 27001 certified',
    code:  `policy.apply("GDPR").mask(["email","ssn"])`,
    color: '#a78bfa',
    icon:  (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M11 3L4 7v5c0 4.5 3.1 8 7 9 3.9-1 7-4.5 7-9V7L11 3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
        <path d="M8 11l2.5 2.5L14 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    gridArea: 'd',
    wide: false,
  },
  {
    id:    'deliver',
    label: 'Intelligent Delivery',
    sub:   'Push anywhere. Arrive correctly.',
    desc:  'Deliver to warehouses, BI tools, or custom webhooks with adaptive throttling and format conversion. Your destination\'s format, not ours.',
    stat:  '2.4M rows/sec',
    code:  `deliver.to("snowflake").as("parquet")`,
    color: '#34d399',
    icon:  (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <circle cx="11" cy="11" r="8.5" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M8 11l2.5 2.5L14.5 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    gridArea: 'e',
    wide: true,
  },
];

// Individual bento cell component for desktop layout
function BentoCell({ feature, isActive, idx, onActivate }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    ref.current.animate(
      [
        { opacity: 0, transform: 'translateY(16px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      { duration: 400, delay: idx * 60, easing: 'cubic-bezier(0.22,1,0.36,1)', fill: 'both' }
    );
  }, [idx]);

  return (
    <article
      ref={ref}
      role="button"
      tabIndex={0}
      aria-pressed={isActive}
      aria-label={feature.label}
      onClick={onActivate}
      onMouseEnter={onActivate}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onActivate(); } }}
      style={{
        gridArea:     feature.gridArea,
        padding:      '28px 26px',
        borderRadius: 14,
        border:       `1px solid ${isActive ? feature.color + '50' : 'rgba(241,246,244,0.08)'}`,
        background:   isActive
          ? `radial-gradient(ellipse at top left, ${feature.color}0c, transparent 65%), rgba(17,76,90,0.35)`
          : 'rgba(17,76,90,0.2)',
        cursor:     'pointer',
        transition: 'border-color 0.25s ease, background 0.3s ease, transform 0.25s ease',
        transform:  isActive ? 'translateY(-2px)' : 'translateY(0)',
        display:    'flex',
        flexDirection: 'column',
        gap: 16,
        position: 'relative',
        overflow: 'hidden',
        willChange: 'transform',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
        <div style={{
          width:  42,
          height: 42,
          borderRadius: 10,
          background: `${feature.color}12`,
          border: `1px solid ${feature.color}28`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: feature.color,
          flexShrink: 0,
        }}>
          {feature.icon}
        </div>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          fontWeight: 600,
          color: feature.color,
          background: `${feature.color}12`,
          border: `1px solid ${feature.color}22`,
          borderRadius: 5,
          padding: '3px 7px',
          letterSpacing: '0.4px',
          whiteSpace: 'nowrap',
        }}>
          {feature.stat}
        </span>
      </div>

      <div style={{ flex: 1 }}>
        <h3 style={{
          fontFamily: 'var(--font-inter)',
          fontSize: 17,
          fontWeight: 700,
          color: '#F1F6F4',
          marginBottom: 4,
          letterSpacing: '-0.3px',
          lineHeight: 1.2,
        }}>
          {feature.label}
        </h3>
        <p style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 11,
          color: feature.color,
          fontWeight: 500,
          marginBottom: 10,
          letterSpacing: '0.2px',
        }}>
          {feature.sub}
        </p>
        <p style={{
          fontFamily: 'var(--font-inter)',
          fontSize: 13,
          lineHeight: 1.65,
          color: 'rgba(217,232,226,0.65)',
        }}>
          {feature.desc}
        </p>
      </div>

      <div style={{
        overflow: 'hidden',
        maxHeight: isActive ? 40 : 0,
        opacity: isActive ? 1 : 0,
        transition: 'max-height 0.32s cubic-bezier(0.22,1,0.36,1), opacity 0.25s ease',
      }}>
        <code style={{
          display: 'block',
          fontFamily: 'var(--font-mono)',
          fontSize: 11,
          color: feature.color,
          background: `${feature.color}0d`,
          border: `1px solid ${feature.color}1e`,
          borderRadius: 7,
          padding: '7px 11px',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}>
          {'› '}{feature.code}
        </code>
      </div>
    </article>
  );
}

// Mobile-specific accordion item component
function AccordionItem({ feature, isOpen, onToggle }) {
  const regionRef = useRef(null);
  const innerRef  = useRef(null);
  const rafRef    = useRef(null);

  useEffect(() => {
    const el    = regionRef.current;
    const inner = innerRef.current;
    if (!el || !inner) return;

    cancelAnimationFrame(rafRef.current);
    const target = isOpen ? inner.scrollHeight : 0;

    el.animate(
      [
        { maxHeight: `${el.scrollHeight}px`, opacity: isOpen ? 0 : 1 },
        { maxHeight: `${target}px`,          opacity: isOpen ? 1 : 0 },
      ],
      { duration: 330, easing: 'cubic-bezier(0.22,1,0.36,1)', fill: 'forwards' }
    );
  }, [isOpen]);

  return (
    <div style={{
      borderRadius: 12,
      border: `1px solid ${isOpen ? feature.color + '40' : 'rgba(241,246,244,0.08)'}`,
      background: isOpen ? 'rgba(17,76,90,0.35)' : 'rgba(17,76,90,0.18)',
      transition: 'border-color 0.25s ease, background 0.25s ease',
      overflow: 'hidden',
    }}>
      <button
        id={`acc-btn-${feature.id}`}
        aria-expanded={isOpen}
        aria-controls={`acc-panel-${feature.id}`}
        onClick={onToggle}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: 13,
          padding: '16px 18px',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <div style={{
          width: 38, height: 38,
          borderRadius: 10,
          background: `${feature.color}12`,
          border: `1px solid ${feature.color}28`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: feature.color, flexShrink: 0,
        }}>
          {feature.icon}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{
            fontFamily: 'var(--font-inter)',
            fontSize: 14, fontWeight: 700,
            color: '#F1F6F4', letterSpacing: '-0.2px',
          }}>{feature.label}</div>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10, color: feature.color, fontWeight: 500, marginTop: 2,
          }}>{feature.sub}</div>
        </div>
        <div style={{
          width: 24, height: 24, borderRadius: '50%',
          background: isOpen ? feature.color : 'rgba(241,246,244,0.06)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
          transition: 'background 0.2s ease, transform 0.28s ease',
          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
        }}>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
            <path d="M2 4l3 3 3-3" stroke={isOpen ? '#172836' : '#D9E8E2'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </button>

      <div
        ref={regionRef}
        id={`acc-panel-${feature.id}`}
        role="region"
        aria-labelledby={`acc-btn-${feature.id}`}
        style={{ maxHeight: 0, overflow: 'hidden', opacity: 0 }}
      >
        <div ref={innerRef} style={{ padding: '0 18px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <p style={{
            fontFamily: 'var(--font-inter)',
            fontSize: 13, lineHeight: 1.65,
            color: 'rgba(217,232,226,0.7)',
          }}>{feature.desc}</p>
          <code style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            color: feature.color,
            background: `${feature.color}0d`,
            border: `1px solid ${feature.color}1e`,
            borderRadius: 7,
            padding: '7px 11px',
            display: 'block',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}>
            {'› '}{feature.code}
          </code>
        </div>
      </div>
    </div>
  );
}

export default function BentoFeatures() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile]       = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < MOBILE_BP : false
  );

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${MOBILE_BP - 1}px)`);
    const handle = (e) => setIsMobile(e.matches);
    mq.addEventListener('change', handle);
    return () => mq.removeEventListener('change', handle);
  }, []);

  const activate = useCallback((idx) => setActiveIndex(idx), []);

  return (
    <section
      id="features"
      aria-label="Platform features"
      style={{ padding: 'clamp(60px, 8vw, 96px) 0' }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ marginBottom: 48, maxWidth: 540 }}>
          <p className="section-label" style={{ marginBottom: 12 }}>
            What it does
          </p>
          <h2 style={{
            fontFamily: 'var(--font-inter)',
            fontSize: 'clamp(28px, 4vw, 44px)',
            fontWeight: 800,
            letterSpacing: '-1px',
            lineHeight: 1.12,
            color: '#F1F6F4',
            marginBottom: 14,
          }}>
            One platform.
            <br />
            <span style={{ color: '#FFC801' }}>Five less tools</span> to manage.
          </h2>
          <p style={{
            fontFamily: 'var(--font-inter)',
            fontSize: 15,
            color: 'rgba(217,232,226,0.6)',
            lineHeight: 1.65,
          }}>
            Most data stacks are held together with duct tape. NexGen replaces the tape with a single API surface your whole team can use.
          </p>
        </div>

        {!isMobile && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gridTemplateAreas: `
              "a a b"
              "c d e"
            `,
            gap: 14,
          }}>
            {FEATURES.map((f, i) => (
              <BentoCell
                key={f.id}
                feature={f}
                idx={i}
                isActive={activeIndex === i}
                onActivate={() => activate(i)}
              />
            ))}
          </div>
        )}

        {isMobile && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {FEATURES.map((f, i) => (
              <AccordionItem
                key={f.id}
                feature={f}
                isOpen={activeIndex === i}
                onToggle={() => activate(activeIndex === i ? -1 : i)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
