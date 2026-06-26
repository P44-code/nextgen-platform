import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PartnerMarquee from './components/PartnerMarquee';
import BentoFeatures from './components/BentoFeatures';
import SocialProof from './components/SocialProof';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <div className="noise-overlay" aria-hidden="true" />
      <Navbar />
      <main id="main-content">
        <Hero />
        <PartnerMarquee />
        <BentoFeatures />
        <SocialProof />
        <Pricing />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}

function CtaBanner() {
  return (
    <section
      aria-label="Call to action — get started"
      style={{ padding: 'clamp(48px, 6vw, 80px) 0' }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <div style={{
          borderRadius: 20,
          padding: 'clamp(40px, 6vw, 72px) clamp(24px, 5vw, 60px)',
          background: 'rgba(17,76,90,0.4)',
          border: '1px solid rgba(255,200,1,0.15)',
          position: 'relative',
          overflow: 'hidden',
          textAlign: 'center',
        }}>
          <div aria-hidden="true" style={{
            position: 'absolute', top: '-50%', left: '50%',
            transform: 'translateX(-50%)',
            width: '60%', height: '200%',
            background: 'radial-gradient(ellipse, rgba(255,200,1,0.07) 0%, transparent 65%)',
            pointerEvents: 'none',
          }} />

          <p className="section-label" style={{ marginBottom: 16 }}>
            Ready to ship faster?
          </p>
          <h2 style={{
            fontFamily: 'var(--font-inter)',
            fontSize: 'clamp(28px, 4.5vw, 50px)',
            fontWeight: 900,
            letterSpacing: '-1.2px',
            lineHeight: 1.1,
            color: '#F1F6F4',
            marginBottom: 16,
            position: 'relative',
          }}>
            Your first pipeline is live
            <br />
            <span style={{
              background: 'linear-gradient(135deg, #FFC801 0%, #FF9932 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              in under 4 minutes.
            </span>
          </h2>
          <p style={{
            fontFamily: 'var(--font-inter)',
            fontSize: 'clamp(14px, 1.5vw, 17px)',
            color: 'rgba(217,232,226,0.6)',
            maxWidth: 480,
            margin: '0 auto 36px',
            lineHeight: 1.65,
            position: 'relative',
          }}>
            No credit card. No sales call. Just connect your first source and watch NexGen do the rest.
          </p>

          <div style={{
            display: 'flex', gap: 12, justifyContent: 'center',
            flexWrap: 'wrap', position: 'relative',
          }}>
            <a href="#pricing" className="btn-primary" style={{ fontSize: 15 }}>
              Start for free
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href="#" className="btn-ghost" style={{ fontSize: 15 }}>
              Book a demo
            </a>
          </div>

          <p style={{
            marginTop: 24,
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            color: 'rgba(217,232,226,0.25)',
            position: 'relative',
          }}>
            {'>'} nexgen.connect("your-stack") — avg setup: 3m 42s
          </p>
        </div>
      </div>
    </section>
  );
}
