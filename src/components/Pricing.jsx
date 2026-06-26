import { useRef, useState, useEffect } from 'react';

const CURRENCIES = {
  USD: { symbol: '$', rate: 1,      label: 'USD' },
  INR: { symbol: '₹', rate: 83.5,  label: 'INR' },
  EUR: { symbol: '€', rate: 0.92,  label: 'EUR' },
};

const PLANS = [
  {
    id:       'starter',
    name:     'Starter',
    sub:      'For small teams getting started.',
    baseUSD:  0,
    badge:    null,
    accent:   '#D9E8E2',
    features: [
      '5 active pipelines',
      '500K rows / month',
      '15 connectors',
      'Community support',
      '7-day data history',
    ],
    cta:      'Start for free',
    ctaStyle: 'ghost',
  },
  {
    id:       'pro',
    name:     'Pro',
    sub:      'For teams shipping data fast.',
    baseUSD:  79,
    badge:    'Most popular',
    accent:   '#FFC801',
    features: [
      'Unlimited pipelines',
      '50M rows / month',
      '80 connectors',
      'Priority email support',
      '90-day data history',
      'AI transformations (50 runs/mo)',
      'SOC 2 audit logs',
    ],
    cta:      'Start 14-day trial',
    ctaStyle: 'primary',
  },
  {
    id:       'enterprise',
    name:     'Enterprise',
    sub:      'For orgs with serious data needs.',
    baseUSD:  299,
    badge:    null,
    accent:   '#FF9932',
    features: [
      'Unlimited everything',
      '10B+ rows / month',
      '150+ connectors',
      'Dedicated Slack channel',
      'Unlimited data history',
      'Unlimited AI transformations',
      'Custom SLA & MSA',
      'SSO + RBAC + SCIM',
    ],
    cta:      'Talk to sales',
    ctaStyle: 'ghost',
  },
];

function PriceDisplay({ plan, priceRef, suffixRef }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, marginBottom: 4 }}>
      {plan.baseUSD === 0 ? (
        <span
          style={{
            fontFamily: 'var(--font-inter)',
            fontSize: 40,
            fontWeight: 800,
            color: '#F1F6F4',
            letterSpacing: '-1.5px',
            lineHeight: 1,
          }}
        >
          Free
        </span>
      ) : (
        <>
          <span
            ref={priceRef}
            aria-live="polite"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 40,
              fontWeight: 700,
              color: '#F1F6F4',
              letterSpacing: '-1.5px',
              lineHeight: 1,
            }}
          />
          <span
            ref={suffixRef}
            style={{
              fontFamily: 'var(--font-inter)',
              fontSize: 13,
              color: 'rgba(217,232,226,0.5)',
              marginBottom: 6,
              fontWeight: 500,
            }}
          />
        </>
      )}
    </div>
  );
}

function PlanCard({ plan, priceRef, suffixRef, isHighlighted }) {
  return (
    <article
      aria-label={`${plan.name} pricing plan`}
      style={{
        position:     'relative',
        borderRadius: 16,
        padding:      isHighlighted ? '32px 28px' : '28px 24px',
        border:       `1px solid ${isHighlighted ? plan.accent + '55' : 'rgba(241,246,244,0.08)'}`,
        background:   isHighlighted
          ? `radial-gradient(ellipse at 20% 0%, ${plan.accent}0e, transparent 60%), rgba(17,76,90,0.5)`
          : 'rgba(17,76,90,0.2)',
        display:      'flex',
        flexDirection:'column',
        gap:          24,
        ...(isHighlighted && {
          boxShadow: `0 0 0 1px ${plan.accent}22, 0 24px 48px rgba(0,0,0,0.25)`,
        }),
      }}
    >
      {plan.badge && (
        <div style={{
          position:    'absolute',
          top:         -13,
          left:        '50%',
          transform:   'translateX(-50%)',
          background:  plan.accent,
          color:       '#172836',
          fontFamily:  'var(--font-inter)',
          fontWeight:  700,
          fontSize:    11,
          letterSpacing: '0.5px',
          padding:     '4px 14px',
          borderRadius: 50,
          whiteSpace:  'nowrap',
        }}>
          {plan.badge}
        </div>
      )}

      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          <h3 style={{
            fontFamily: 'var(--font-inter)',
            fontSize:   18,
            fontWeight: 700,
            color:      '#F1F6F4',
            letterSpacing: '-0.3px',
          }}>
            {plan.name}
          </h3>
          <div style={{
            width: 6, height: 6, borderRadius: '50%',
            background: plan.accent,
            boxShadow: `0 0 6px ${plan.accent}`,
          }}/>
        </div>
        <p style={{
          fontFamily: 'var(--font-inter)',
          fontSize: 13,
          color: 'rgba(217,232,226,0.5)',
          lineHeight: 1.5,
        }}>
          {plan.sub}
        </p>
      </div>

      <PriceDisplay plan={plan} priceRef={priceRef} suffixRef={suffixRef} />

      {plan.ctaStyle === 'primary' ? (
        <a
          href="#"
          className="btn-primary"
          style={{ textAlign: 'center', justifyContent: 'center', fontSize: 14 }}
        >
          {plan.cta}
        </a>
      ) : (
        <a
          href="#"
          className="btn-ghost"
          style={{ textAlign: 'center', justifyContent: 'center', fontSize: 14 }}
        >
          {plan.cta}
        </a>
      )}

      <div style={{
        height: 1,
        background: 'linear-gradient(to right, transparent, rgba(217,232,226,0.1), transparent)',
      }}/>

      <ul role="list" style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {plan.features.map(f => (
          <li
            key={f}
            style={{
              display:    'flex',
              alignItems: 'center',
              gap:        10,
              fontFamily: 'var(--font-inter)',
              fontSize:   13,
              color:      'rgba(217,232,226,0.75)',
              lineHeight: 1.4,
            }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
              <circle cx="7" cy="7" r="6" stroke={plan.accent} strokeWidth="1.2" opacity="0.4"/>
              <path d="M4.5 7l2 2 3-3" stroke={plan.accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {f}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function Pricing() {
  const refs = useRef(
    PLANS.reduce((acc, p) => {
      acc[p.id] = { price: null, suffix: null };
      return acc;
    }, {})
  );

  const [currency, setCurrency] = useState('USD');
  const [isAnnual, setIsAnnual] = useState(false);

  const updatePrices = (cur, annual) => {
    const { symbol, rate } = CURRENCIES[cur];
    const discount = annual ? 0.8 : 1;

    PLANS.forEach(plan => {
      if (plan.baseUSD === 0) return;
      const r = refs.current[plan.id];
      if (!r?.price || !r?.suffix) return;

      const rawPrice  = plan.baseUSD * rate * discount;
      const formatted = cur === 'INR'
        ? Math.round(rawPrice).toLocaleString('en-IN')
        : rawPrice.toFixed(2).replace(/\.00$/, '');

      r.price.innerText  = symbol + formatted;
      r.suffix.innerText = annual ? `/${cur}/yr` : `/${cur}/mo`;
    });
  };

  const handleCurrency = (cur) => {
    setCurrency(cur);
    updatePrices(cur, isAnnual);
  };

  const handleBilling = (annual) => {
    setIsAnnual(annual);
    updatePrices(currency, annual);
  };

  // Initialize prices on mount
  useEffect(() => {
    updatePrices(currency, isAnnual);
  }, []);

  return (
    <section
      id="pricing"
      aria-label="Pricing plans"
      style={{ padding: 'clamp(60px, 8vw, 100px) 0' }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <p className="section-label" style={{ marginBottom: 12 }}>Pricing</p>
          <h2 style={{
            fontFamily: 'var(--font-inter)',
            fontSize: 'clamp(28px, 4vw, 44px)',
            fontWeight: 800,
            letterSpacing: '-1px',
            lineHeight: 1.12,
            color: '#F1F6F4',
            marginBottom: 14,
          }}>
            Straightforward pricing.
            <br />No hidden egress fees.
          </h2>
          <p style={{
            fontFamily: 'var(--font-inter)',
            fontSize: 15,
            color: 'rgba(217,232,226,0.55)',
            maxWidth: 420,
            margin: '0 auto',
            lineHeight: 1.6,
          }}>
            Start free. Upgrade when your data does.
          </p>
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 16,
          marginBottom: 40,
          flexWrap: 'wrap',
        }}>
          <div className="toggle-pill" role="group" aria-label="Billing period">
            <button
              id="billing-monthly"
              className={`toggle-btn${!isAnnual ? ' active' : ''}`}
              onClick={() => handleBilling(false)}
              aria-pressed={!isAnnual}
            >
              Monthly
            </button>
            <button
              id="billing-annual"
              className={`toggle-btn${isAnnual ? ' active' : ''}`}
              onClick={() => handleBilling(true)}
              aria-pressed={isAnnual}
            >
              Annual
              <span style={{
                marginLeft: 6,
                fontFamily: 'var(--font-mono)',
                fontSize: 9,
                fontWeight: 700,
                background: 'rgba(255,200,1,0.2)',
                color: '#FFC801',
                border: '1px solid rgba(255,200,1,0.3)',
                borderRadius: 4,
                padding: '1px 5px',
                letterSpacing: '0.3px',
              }}>
                −20%
              </span>
            </button>
          </div>

          <div
            role="group"
            aria-label="Select currency"
            style={{ display: 'flex', gap: 6 }}
          >
            {Object.keys(CURRENCIES).map(cur => (
              <button
                key={cur}
                id={`currency-${cur.toLowerCase()}`}
                onClick={() => handleCurrency(cur)}
                aria-pressed={currency === cur}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                  fontWeight: 600,
                  padding: '7px 14px',
                  borderRadius: 8,
                  border: '1px solid',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  borderColor: currency === cur ? 'rgba(255,200,1,0.5)' : 'rgba(241,246,244,0.1)',
                  background: currency === cur ? 'rgba(255,200,1,0.1)' : 'transparent',
                  color: currency === cur ? '#FFC801' : 'rgba(217,232,226,0.55)',
                  letterSpacing: '0.3px',
                }}
              >
                {cur}
              </button>
            ))}
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))',
          gap: 16,
          alignItems: 'center',
        }}>
          {PLANS.map(plan => (
            <PlanCard
              key={plan.id}
              plan={plan}
              isHighlighted={plan.id === 'pro'}
              priceRef={el => { if (el) refs.current[plan.id].price = el; }}
              suffixRef={el => { if (el) refs.current[plan.id].suffix = el; }}
            />
          ))}
        </div>

        <p style={{
          textAlign: 'center',
          marginTop: 28,
          fontFamily: 'var(--font-inter)',
          fontSize: 12,
          color: 'rgba(217,232,226,0.35)',
          lineHeight: 1.6,
        }}>
          All plans include SSL, 99.9% uptime guarantee, and GDPR-compliant data handling.
          <br />Enterprise plans billed annually. Prices shown exclude applicable taxes.
        </p>
      </div>
    </section>
  );
}
