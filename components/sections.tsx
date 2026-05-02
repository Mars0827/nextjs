'use client';

import React from 'react';
import { Icon, KleosLogo } from './icons';
import { Reveal } from './motion';
import { FeatureCarousel3D } from './feature-carousel-3d';

export function ProblemSection() {
  const items = [
    { icon: 'chat', num: '01', title: 'Customers ask AI for answers', body: 'Your future customers are asking ChatGPT, Perplexity and Gemini for recommendations — not typing keywords into Google.' },
    { icon: 'eye', num: '02', title: 'AI chooses sources it understands', body: 'Answer engines cite businesses with clear, machine-readable identity and structured trust signals.' },
    { icon: 'cross', num: '03', title: 'Weak websites get ignored', body: 'Sites without schema, FAQs, reviews or entity-support pages quietly disappear from AI answers.' },
    { icon: 'shield', num: '04', title: 'Structured brands get cited', body: 'When the signals are right, AI systems recognize, trust and recommend your business by name.' },
  ];
  return (
    <section className="section" id="why">
      <div className="container">
        <div className="section-head">
          <Reveal><div className="eyebrow"><span className="eyebrow-dot" />The shift</div></Reveal>
          <Reveal delay={120}><h2>Search is moving from <span style={{ fontStyle: 'italic', fontWeight: 400 }}>links</span> to <span style={{ fontStyle: 'italic', fontWeight: 400 }}>answers.</span></h2></Reveal>
          <Reveal delay={240}><p className="lead">If AI can't read your business, it can't recommend it. Visibility now depends on the signals beneath the surface.</p></Reveal>
        </div>
        <div className="problem-grid">
          {items.map((it, i) => (
            <Reveal delay={i * 90} key={it.num}>
              <div className="problem-card">
                <div className="problem-icon"><Icon name={it.icon} size={18} /></div>
                <div className="problem-num">{it.num}</div>
                <h4>{it.title}</h4>
                <p>{it.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const steps = [
    {
      n: 'STEP 01',
      title: 'Scan your website',
      body: 'Drop your URL. We extract your homepage with a clean, headless crawl and read what AI systems would see.',
      visual: (
        <svg width="180" height="80" viewBox="0 0 180 80" fill="none">
          <rect x="2" y="2" width="176" height="60" rx="6" stroke="rgba(255,255,255,0.15)" />
          <rect x="2" y="2" width="176" height="14" rx="6" fill="rgba(255,255,255,0.04)" />
          <circle cx="10" cy="9" r="1.6" fill="#ff6b8a" />
          <circle cx="16" cy="9" r="1.6" fill="#f0b056" />
          <circle cx="22" cy="9" r="1.6" fill="#5bd6c0" />
          <rect x="14" y="24" width="100" height="4" rx="2" fill="rgba(255,255,255,0.18)" />
          <rect x="14" y="34" width="140" height="3" rx="1.5" fill="rgba(255,255,255,0.08)" />
          <rect x="14" y="42" width="120" height="3" rx="1.5" fill="rgba(255,255,255,0.08)" />
          <rect x="14" y="50" width="80" height="3" rx="1.5" fill="rgba(255,255,255,0.08)" />
          <line x1="0" y1="70" x2="180" y2="70" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="2 4" />
          <circle cx="90" cy="70" r="3" fill="var(--accent)" />
        </svg>
      ),
    },
    {
      n: 'STEP 02',
      title: 'Score AEO readiness',
      body: 'Deterministic checks against schema, FAQs, local signals, reviews, contact clarity and entity consistency — no guesswork.',
      visual: (
        <svg width="180" height="80" viewBox="0 0 180 80" fill="none">
          <circle cx="50" cy="40" r="28" stroke="rgba(255,255,255,0.1)" strokeWidth="4" fill="none" />
          <circle cx="50" cy="40" r="28" stroke="url(#stepGrad)" strokeWidth="4" fill="none"
            strokeDasharray={2 * Math.PI * 28}
            strokeDashoffset={2 * Math.PI * 28 * 0.49}
            transform="rotate(-90 50 40)" strokeLinecap="round" />
          <defs>
            <linearGradient id="stepGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--accent)" />
              <stop offset="100%" stopColor="var(--accent-2)" />
            </linearGradient>
          </defs>
          <text x="50" y="44" textAnchor="middle" fill="#fff" fontFamily="General Sans" fontSize="16" fontWeight="500">51</text>
          <rect x="100" y="20" width="70" height="6" rx="3" fill="rgba(255,255,255,0.06)" />
          <rect x="100" y="20" width="50" height="6" rx="3" fill="var(--accent)" />
          <rect x="100" y="34" width="70" height="6" rx="3" fill="rgba(255,255,255,0.06)" />
          <rect x="100" y="34" width="20" height="6" rx="3" fill="#ff6b8a" />
          <rect x="100" y="48" width="70" height="6" rx="3" fill="rgba(255,255,255,0.06)" />
          <rect x="100" y="48" width="44" height="6" rx="3" fill="#f0b056" />
        </svg>
      ),
    },
    {
      n: 'STEP 03',
      title: 'Get prioritized fixes',
      body: 'Receive 7-day quick wins and 30-day strategic recommendations — ranked by their impact on AI recommendation confidence.',
      visual: (
        <svg width="180" height="80" viewBox="0 0 180 80" fill="none">
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(0 ${i * 22})`}>
              <rect x="2" y="2" width="176" height="18" rx="6" stroke="rgba(255,255,255,0.12)" fill="rgba(255,255,255,0.02)" />
              <circle cx="14" cy="11" r="4" fill={i === 0 ? '#ff6b8a' : i === 1 ? 'var(--accent)' : '#5bd6c0'} opacity="0.3" />
              <circle cx="14" cy="11" r="2.5" fill={i === 0 ? '#ff6b8a' : i === 1 ? 'var(--accent)' : '#5bd6c0'} />
              <rect x="26" y="8" width={[80, 100, 60][i]} height="6" rx="2" fill="rgba(255,255,255,0.18)" />
            </g>
          ))}
        </svg>
      ),
    },
  ];

  return (
    <section className="section" id="how-it-works">
      <div className="container">
        <div className="section-head">
          <Reveal><div className="eyebrow"><span className="eyebrow-dot" />How Kleos works</div></Reveal>
          <Reveal delay={120}><h2>From URL to AI-ready in three steps.</h2></Reveal>
          <Reveal delay={240}><p className="lead">Powered by Firecrawl extraction, deterministic AEO signal checks, and a premium AI-generated report.</p></Reveal>
        </div>
        <div className="steps">
          {steps.map((s, i) => (
            <Reveal delay={i * 140} key={s.n}>
              <div className="step">
                <div className="step-num">{s.n}</div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <div className="step-visual">{s.visual}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeaturesSection() {
  const features = [
    { icon: 'target', title: 'AI Visibility Score', body: 'A single 0–100 score that maps to AI recommendation confidence — Poor through Excellent.' },
    { icon: 'spark', title: 'AEO Signal Detection', body: 'Detects the structured signals AI systems rely on to understand and cite your business.' },
    { icon: 'code', title: 'Schema Readiness Check', body: 'Inspects JSON-LD for LocalBusiness, Restaurant, FAQPage, and Organization markup coverage.' },
    { icon: 'pin', title: 'Local Discoverability Audit', body: 'Checks NAP consistency, location terms, contact clarity, and geographic entity grounding.' },
    { icon: 'shield', title: 'Trust Signal Analysis', body: 'Surfaces reviews, testimonials, social proof, certifications and the absence of each.' },
    { icon: 'layers', title: 'Missing Content Suggestions', body: 'Pinpoints the entity-support pages and FAQ content AI systems are looking for.' },
    { icon: 'bolt', title: '7-Day Quick Wins', body: 'Low-effort fixes you can ship this week to lift machine-readable trust fast.' },
    { icon: 'chart', title: '30-Day Strategic Fixes', body: 'Higher-impact roadmap items to compound your answer-readiness over a month.' },
    { icon: 'diff', title: 'Competitor Comparison', body: 'Benchmark your AEO posture against direct competitors in your category and region.', coming: true },
    { icon: 'crawl', title: 'Full-Site Crawl', body: 'Move beyond the homepage — audit every key page for AI visibility and entity support.', coming: true },
  ];
  return (
    <section className="section features-section-tight" id="features">
      <div className="container">
        <div className="features-head-top">
          <Reveal><div className="eyebrow"><span className="eyebrow-dot" />Features</div></Reveal>
        </div>
        <Reveal delay={80}>
          <FeatureCarousel3D features={features} />
        </Reveal>
        <Reveal delay={160}>
          <p className="features-subtitle">Every signal AI engines use, in one report.</p>
        </Reveal>
      </div>
    </section>
  );
}

export function SampleReport() {
  return (
    <section className="section" id="sample-report">
      <div className="container">
        <div className="section-head">
          <Reveal><div className="eyebrow"><span className="eyebrow-dot" />Sample report</div></Reveal>
          <Reveal delay={120}><h2>What a Kleos audit looks like.</h2></Reveal>
          <Reveal delay={240}><p className="lead">A sample homepage audit, formatted exactly as you&apos;d receive it.</p></Reveal>
        </div>
        <Reveal>
          <div className="report-card">
            <div className="report-grid">
              <div className="report-left">
                <div className="dash-card-title" style={{ marginBottom: 8 }}>
                  <Icon name="globe" size={14} /> Homepage AI Visibility Audit
                </div>
                <h3>jollibee.com.ph</h3>
                <div className="report-meta">
                  <span className="report-meta-item"><Icon name="globe" size={12} /> www.jollibee.com.ph</span>
                  <span className="report-meta-item">·</span>
                  <span className="report-meta-item">Sample audit</span>
                </div>
                <div className="report-score-block">
                  <div className="score-ring" style={{ width: 80, height: 80 }}>
                    <svg viewBox="0 0 100 100">
                      <defs>
                        <linearGradient id="scoreGradSample" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#ffffff" />
                          <stop offset="100%" stopColor="#a1a1aa" />
                        </linearGradient>
                      </defs>
                      <circle className="score-ring-bg" cx="50" cy="50" r="38" />
                      <circle className="score-ring-fg" cx="50" cy="50" r="38"
                        style={{ stroke: 'url(#scoreGradSample)' }}
                        strokeDasharray={2 * Math.PI * 38}
                        strokeDashoffset={2 * Math.PI * 38 * 0.49}
                      />
                    </svg>
                    <div className="score-ring-num"><div><span>51</span><small>/100</small></div></div>
                  </div>
                  <div className="score-meta" style={{ gap: 8 }}>
                    <div className="score-label" data-grade="fair">
                      <span style={{ width: 5, height: 5, borderRadius: 5, background: 'currentColor' }} />
                      Fair
                    </div>
                    <div className="score-headline" style={{ fontSize: 16 }}>AI Visibility Score</div>
                    <div style={{ fontSize: 13, color: 'var(--text-mute)' }}>Confidence: moderate</div>
                  </div>
                </div>
                <p className="report-diagnosis">
                  <strong style={{ color: 'var(--text)', fontWeight: 500 }}>Diagnosis. </strong>
                  AI can understand the brand and services, but recommendation confidence is reduced by missing schema, FAQ content, review proof, and entity-support pages.
                </p>
                <div className="report-evidence-grid" style={{ marginTop: 28 }}>
                  <div className="evidence-col">
                    <h6>Evidence Found</h6>
                    <ul className="evidence-list">
                      <li><Icon name="check" size={14} className="check-icon" /> Title tag detected</li>
                      <li><Icon name="check" size={14} className="check-icon" /> Meta description detected</li>
                      <li><Icon name="check" size={14} className="check-icon" /> Services/menu page detected</li>
                      <li><Icon name="check" size={14} className="check-icon" /> Location terms detected</li>
                    </ul>
                  </div>
                  <div className="evidence-col">
                    <h6>Missing Signals</h6>
                    <ul className="evidence-list missing">
                      <li><Icon name="cross" size={14} className="cross-icon" /> Structured data schema</li>
                      <li><Icon name="cross" size={14} className="cross-icon" /> LocalBusiness / Restaurant schema</li>
                      <li><Icon name="cross" size={14} className="cross-icon" /> FAQ content + FAQPage schema</li>
                      <li><Icon name="cross" size={14} className="cross-icon" /> Reviews / testimonials</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div>
                <h6 style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text-mute)', margin: '0 0 12px', fontWeight: 500 }}>Top Recommendations</h6>
                <div className="report-fixes">
                  <div className="fix-item">
                    <span className="fix-tag priority">Priority</span>
                    <div className="fix-content">
                      <h5>Add Restaurant or LocalBusiness schema</h5>
                      <p>Improves machine-readable entity recognition so AI systems can confidently identify the business.</p>
                    </div>
                  </div>
                  <div className="fix-item">
                    <span className="fix-tag quick">7-Day Win</span>
                    <div className="fix-content">
                      <h5>Create or expose a contact page</h5>
                      <p>Add contact pathways and location signals to strengthen entity grounding.</p>
                    </div>
                  </div>
                  <div className="fix-item">
                    <span className="fix-tag quick">7-Day Win</span>
                    <div className="fix-content">
                      <h5>Add FAQ content + FAQPage schema</h5>
                      <p>Question-answer pairs are the most directly citable content format for AI answer engines.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Pricing() {
  const [annual, setAnnual] = React.useState(false);
  const tiers = [
    {
      name: 'Free',
      price: { m: 0, y: 0 },
      desc: 'One-time homepage scan to see where you stand.',
      features: ['1 homepage scan', 'Basic AI visibility score', 'Top 3 prioritized fixes', 'Homepage-only audit'],
      dim: ['PDF export', 'Monthly re-audit'],
      cta: 'Run free audit',
      ctaClass: 'btn-ghost',
    },
    {
      name: 'Pro',
      price: { m: 19, y: 15 },
      desc: 'Full audit, deeper recommendations, monthly re-runs.',
      features: ['Full AI visibility report', 'Detailed recommendations', 'PDF export', 'Monthly re-audit', 'Stronger AI model'],
      cta: 'Start Pro trial',
      ctaClass: 'btn-primary',
      featured: true,
      tag: 'Most popular',
    },
    {
      name: 'Agency',
      price: { m: 79, y: 63 },
      desc: 'Multi-client audits, white-label reports, full crawls.',
      features: ['Multiple client audits', 'White-label reports', 'Competitor comparison', 'Full-site crawl', 'Priority support'],
      cta: 'Talk to us',
      ctaClass: 'btn-ghost',
    },
  ];
  return (
    <section className="section" id="pricing">
      <div className="container">
        <div className="section-head">
          <Reveal><div className="eyebrow"><span className="eyebrow-dot" />Pricing</div></Reveal>
          <Reveal delay={120}><h2>Simple pricing. Real visibility.</h2></Reveal>
          <Reveal delay={240}><p className="lead">Start with a free scan. Upgrade when you&apos;re ready to ship the fixes.</p></Reveal>
          <div className="pricing-toggle">
            <div className={`pricing-toggle-pill ${annual ? 'right' : ''}`} />
            <button className={!annual ? 'active' : ''} onClick={() => setAnnual(false)}>Monthly</button>
            <button className={annual ? 'active' : ''} onClick={() => setAnnual(true)}>
              Annual <span className="pricing-discount">−20%</span>
            </button>
          </div>
        </div>
        <div className="pricing-grid">
          {tiers.map((t, i) => (
            <Reveal delay={i * 120} key={t.name}>
              <div className={`price-card ${t.featured ? 'featured' : ''}`} style={{ height: '100%' }}>
                <div className="price-card-header">
                  <div className="price-tier">
                    {t.name}
                    {t.tag && <span className="price-tag">{t.tag}</span>}
                  </div>
                  <div className="price-amount">
                    <span className="num">${annual ? t.price.y : t.price.m}</span>
                    <span className="per">{t.price.m === 0 ? 'forever' : '/ month'}</span>
                  </div>
                  <div className="price-desc">{t.desc}</div>
                </div>
                <button className={`btn ${t.ctaClass} btn-lg`} style={{ width: '100%' }}>{t.cta}</button>
                <div className="price-features">
                  {t.features.map((f) => (
                    <div className="price-feature" key={f}>
                      <Icon name="check" size={14} className="check" /> {f}
                    </div>
                  ))}
                  {t.dim?.map((f) => (
                    <div className="price-feature dim" key={f}>
                      <Icon name="cross" size={14} className="check" /> {f}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mvp-note">MVP pricing — final tiers will be calibrated once we open public access.</div>
      </div>
    </section>
  );
}

export function FinalCTA({ onClick }: { onClick: () => void }) {
  return (
    <section className="section" id="cta">
      <div className="container">
        <Reveal>
          <div className="final-cta">
            <div className="final-cta-inner">
              <div className="eyebrow"><span className="eyebrow-dot" />Glory in the age of AI</div>
              <h2>See how visible your business is to AI.</h2>
              <p className="lead" style={{ maxWidth: '52ch' }}>
                Run a free homepage audit. Get your AI visibility score, evidence, and the three fixes that matter most — in under a minute.
              </p>
              <div className="hero-cta-row">
                <button className="btn btn-primary btn-lg" onClick={onClick}>Run free audit <Icon name="arrow" size={16} /></button>
                <a className="btn btn-ghost btn-lg" href="#sample-report">View sample report</a>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-mute)', marginTop: 8 }}>
                No credit card. No claims of guaranteed AI rankings — just clearer signals.
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="row">
          <KleosLogo size={22} />
          <span style={{ fontFamily: 'General Sans', fontWeight: 500, color: 'var(--text)' }}>Kleos</span>
          <span style={{ marginLeft: 12 }}>· κλέος · glory through visibility</span>
        </div>
        <div className="footer-links">
          <a href="#why">Product</a>
          <a href="#how-it-works">How it Works</a>
          <a href="#pricing">Pricing</a>
          <a href="#sample-report">Demo</a>
        </div>
      </div>
    </footer>
  );
}
