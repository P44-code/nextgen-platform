import { useEffect, useRef } from 'react';

// Live telemetry counter — animates on mount
function TelemetryCounter({ value, label, suffix = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const target = parseInt(value.replace(/,/g, ''), 10);
    const start  = performance.now();
    const dur    = 1800; // ms

    const step = (now) => {
      const pct     = Math.min((now - start) / dur, 1);
      const eased   = 1 - Math.pow(1 - pct, 4);
      const current = Math.round(eased * target);
      if (ref.current) {
        ref.current.textContent = current.toLocaleString() + suffix;
      }
      if (pct < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [value, suffix]);

  return (
    <div style={{ textAlign: 'center' }}>
      <div
        ref={ref}
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'clamp(24px, 4vw, 40px)',
          fontWeight: 700,
          background: 'linear-gradient(135deg, #FFC801 0%, #FF9932 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          lineHeight: 1.1,
        }}
        aria-label={`${value}${suffix} ${label}`}
      >
        0{suffix}
      </div>
      <div style={{
        fontFamily: 'var(--font-inter)',
        fontSize: 13,
        color: 'rgba(217,232,226,0.65)',
        marginTop: 6,
        fontWeight: 500,
        letterSpacing: '0.3px',
      }}>{label}</div>
    </div>
  );
}

// Animated orbit / grid visual
function HeroVisual() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: 540,
        aspectRatio: '1 / 0.85',
        animation: 'float 6s ease-in-out infinite',
      }}
    >
      {/* Background grid */}
      <svg
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.18 }}
        viewBox="0 0 500 430"
      >
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#D9E8E2" strokeWidth="0.8"/>
          </pattern>
        </defs>
        <rect width="500" height="430" fill="url(#grid)" />
      </svg>

      {/* Main card */}
      <div className="glass-card" style={{
        position: 'absolute',
        inset: '10% 5%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '32px 36px',
        gap: 24,
        borderColor: 'rgba(217,232,226,0.15)',
      }}>
        {/* Header row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div className="telemetry-badge" style={{ marginBottom: 8 }}>LIVE PIPELINE STATUS</div>
            <div style={{ fontFamily: 'var(--font-inter)', fontWeight: 600, fontSize: 15, color: '#F1F6F4' }}>
              Data Ingestion Engine
            </div>
          </div>
          <div style={{
            position: 'relative',
            width: 12,
            height: 12,
          }}>
            <div style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              background: '#22c55e',
              animation: 'ticker-ping 1.5s ease-out infinite',
            }}/>
            <div style={{
              position: 'absolute',
              inset: '2px',
              borderRadius: '50%',
              background: '#22c55e',
            }}/>
          </div>
        </div>

        {/* Pipeline steps */}
        {[
          { step: 'INGEST',    pct: 100, color: '#22c55e' },
          { step: 'TRANSFORM', pct:  78, color: '#FFC801' },
          { step: 'ENRICH',    pct:  52, color: '#FF9932' },
          { step: 'DELIVER',   pct:  31, color: '#60a5fa' },
        ].map(({ step, pct, color }) => (
          <div key={step}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: 6,
            }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 600, color, letterSpacing: '1.5px' }}>
                {step}
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'rgba(217,232,226,0.55)' }}>
                {pct}%
              </span>
            </div>
            <div style={{
              height: 5,
              background: 'rgba(217,232,226,0.1)',
              borderRadius: 10,
              overflow: 'hidden',
            }}>
              <div style={{
                height: '100%',
                width: `${pct}%`,
                background: color,
                borderRadius: 10,
                transition: 'width 0.5s ease',
                boxShadow: `0 0 8px ${color}55`,
              }}/>
            </div>
          </div>
        ))}

        {/* Throughput */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          background: 'rgba(255,200,1,0.06)',
          border: '1px solid rgba(255,200,1,0.15)',
          borderRadius: 10,
          padding: '10px 14px',
        }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M2 8L5 5l3 4 3-5 3 3" stroke="#FFC801" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'rgba(217,232,226,0.8)' }}>
            Throughput:
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, color: '#FFC801' }}>
            2.4M rows/sec
          </span>
          <span style={{
            marginLeft: 'auto',
            fontFamily: 'var(--font-mono)',
            fontSize: 10,
            background: 'rgba(34,197,94,0.15)',
            color: '#22c55e',
            border: '1px solid rgba(34,197,94,0.25)',
            borderRadius: 4,
            padding: '2px 6px',
          }}>↑ 18.3%</span>
        </div>
      </div>

      {/* Floating badge TL */}
      <div className="glass-card" style={{
        position: 'absolute',
        top: '-4%',
        left: '-8%',
        padding: '10px 16px',
        borderRadius: 12,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
        animation: 'float 8s ease-in-out infinite',
        animationDelay: '1.2s',
      }}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="6" stroke="#FFC801" strokeWidth="1.5"/>
          <path d="M8 5v3.5l2.5 1.5" stroke="#FFC801" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#FFC801', fontWeight: 600 }}>LATENCY</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: '#F1F6F4', fontWeight: 700 }}>12ms avg</div>
        </div>
      </div>

      {/* Floating badge BR */}
      <div className="glass-card" style={{
        position: 'absolute',
        bottom: '-4%',
        right: '-6%',
        padding: '10px 16px',
        borderRadius: 12,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
        animation: 'float 7s ease-in-out infinite',
        animationDelay: '0.6s',
      }}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M2 12l4-4 3 3 5-6" stroke="#22c55e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#22c55e', fontWeight: 600 }}>ACCURACY</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: '#F1F6F4', fontWeight: 700 }}>99.97%</div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="Hero section — NexGen Flow AI data automation"
      style={{
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: 80,
      }}
    >
      {/* Background aurora blobs */}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute',
          top: '-20%',
          right: '-10%',
          width: '60vw',
          height: '60vw',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(17,76,90,0.6) 0%, transparent 70%)',
          filter: 'blur(60px)',
          transform: 'translateZ(0)',
        }}/>
        <div style={{
          position: 'absolute',
          bottom: '-15%',
          left: '-5%',
          width: '45vw',
          height: '45vw',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,200,1,0.08) 0%, transparent 70%)',
          filter: 'blur(80px)',
          transform: 'translateZ(0)',
        }}/>
        <div style={{
          position: 'absolute',
          top: '30%',
          left: '20%',
          width: '30vw',
          height: '30vw',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,153,50,0.06) 0%, transparent 70%)',
          filter: 'blur(60px)',
          transform: 'translateZ(0)',
        }}/>
      </div>

      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '80px 24px 60px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(480px, 100%), 1fr))',
        gap: 'clamp(48px, 8vw, 80px)',
        alignItems: 'center',
        position: 'relative',
        zIndex: 1,
        width: '100%',
      }}>
        {/* Left: Copy */}
        <div style={{ animation: 'slide-up 0.5s cubic-bezier(0.22, 1, 0.36, 1) both' }}>
          {/* Label */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 24,
            padding: '6px 14px',
            background: 'rgba(255,200,1,0.08)',
            border: '1px solid rgba(255,200,1,0.25)',
            borderRadius: 50,
          }}>
            <span style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: '#FFC801',
              boxShadow: '0 0 8px rgba(255,200,1,0.8)',
              display: 'inline-block',
            }}/>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              fontWeight: 600,
              color: '#FFC801',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
            }}>
              AI-Powered · Enterprise-Grade
            </span>
          </div>

          {/* H1 */}
          <h1 style={{
            fontFamily: 'var(--font-inter)',
            fontSize: 'clamp(38px, 6.5vw, 72px)',
            fontWeight: 900,
            lineHeight: 1.08,
            letterSpacing: '-2px',
            color: '#F1F6F4',
            marginBottom: 24,
          }}>
            Automate Your
            <br />
            <span style={{
              background: 'linear-gradient(135deg, #FFC801 0%, #FF9932 55%, #ff6b35 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Entire Data Stack
            </span>
            <br />
            in Minutes.
          </h1>

          {/* Subhead */}
          <p style={{
            fontFamily: 'var(--font-inter)',
            fontSize: 'clamp(16px, 2vw, 19px)',
            fontWeight: 400,
            lineHeight: 1.65,
            color: 'rgba(217,232,226,0.75)',
            marginBottom: 36,
            maxWidth: 500,
          }}>
            From raw data ingestion to production-ready insights — NexGen Flow orchestrates your pipelines with zero-code AI that scales to <strong style={{ color: '#D9E8E2', fontWeight: 600 }}>billions of rows</strong> without breaking a sweat.
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 48 }}>
            <a href="#pricing" className="btn-primary" style={{ fontSize: 15 }}>
              Start for Free
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#features" className="btn-ghost" style={{ fontSize: 15 }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M6.5 5.5L10.5 8L6.5 10.5V5.5Z" fill="currentColor"/>
              </svg>
              Watch Demo
            </a>
          </div>

          {/* Social Proof */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            flexWrap: 'wrap',
          }}>
            {/* Avatar stack */}
            <div style={{ display: 'flex' }}>
              {['#FFC801','#FF9932','#60a5fa','#a78bfa','#22c55e'].map((c, i) => (
                <div key={i} style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  background: `radial-gradient(circle at 35% 35%, ${c}88, ${c}33)`,
                  border: '2px solid rgba(23,40,54,0.9)',
                  marginLeft: i === 0 ? 0 : -10,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-inter)',
                  fontWeight: 700,
                  fontSize: 11,
                  color: '#F1F6F4',
                }}>
                  {['A','B','C','D','E'][i]}
                </div>
              ))}
            </div>
            <div>
              <div style={{
                display: 'flex',
                gap: 2,
                marginBottom: 2,
              }}>
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill="#FFC801" aria-hidden="true">
                    <path d="M6 1L7.545 4.09 11 4.636l-2.5 2.436.59 3.437L6 8.91l-3.09 1.6.59-3.437L1 4.636l3.455-.546L6 1z"/>
                  </svg>
                ))}
              </div>
              <span style={{
                fontFamily: 'var(--font-inter)',
                fontSize: 12,
                color: 'rgba(217,232,226,0.6)',
              }}>
                Trusted by <strong style={{ color: '#D9E8E2' }}>4,200+</strong> data engineers
              </span>
            </div>
          </div>
        </div>

        {/* Right: Visual */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          animation: 'fade-in 0.5s ease-out 0.2s both',
        }}>
          <HeroVisual />
        </div>
      </div>

      {/* Stats bar */}
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '0 24px 60px',
        position: 'relative',
        zIndex: 1,
        width: '100%',
        animation: 'slide-up 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.3s both',
      }}>
        <div className="glass-card" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: '24px 0',
          padding: '32px 40px',
          borderRadius: 20,
        }}>
          {[
            { value: '2400000', label: 'Rows/sec peak', suffix: '' },
            { value: '99',      label: 'Uptime SLA',   suffix: '.99%' },
            { value: '150',     label: 'Connectors',   suffix: '+' },
            { value: '4200',    label: 'Data engineers',suffix: '+' },
          ].map(({ value, label, suffix }) => (
            <TelemetryCounter key={label} value={value} label={label} suffix={suffix} />
          ))}
        </div>
      </div>
    </section>
  );
}
