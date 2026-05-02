'use client';

import React from 'react';
import { Icon } from './icons';
import { useReveal, useCountUp, useParallax, useTilt, Reveal } from './motion';
import type { AuditResult, CategoryScores, CategoryBarItem } from '@/types/audit';

// ── Category mapping ─────────────────────────────────────────────────────────

const CATEGORY_MAP: Array<{ key: keyof CategoryScores; label: string }> = [
  { key: 'business_clarity',            label: 'Business Clarity' },
  { key: 'local_discoverability',       label: 'Local Discoverability' },
  { key: 'trust_signals',               label: 'Trust Signals' },
  { key: 'content_structure',           label: 'Content Structure' },
  { key: 'schema_readiness',            label: 'Schema Readiness' },
  { key: 'ai_recommendation_readiness', label: 'AI Recommendation Readiness' },
  { key: 'entity_consistency',          label: 'Entity Consistency' },
];

export function buildBars(scores: CategoryScores): CategoryBarItem[] {
  return CATEGORY_MAP.map(({ key, label }) => {
    const { score, max_score } = scores[key];
    const ratio = score / max_score;
    const tone: CategoryBarItem['tone'] = ratio < 0.4 ? 'low' : ratio < 0.65 ? 'mid' : '';
    return { label, score, max_score, pct: (score / max_score) * 100, tone };
  });
}

const DEMO_BARS: CategoryBarItem[] = [
  { label: 'Business Clarity',            score: 72, max_score: 100, pct: 72, tone: '' },
  { label: 'Local Discoverability',       score: 48, max_score: 100, pct: 48, tone: 'mid' },
  { label: 'Trust Signals',               score: 31, max_score: 100, pct: 31, tone: 'low' },
  { label: 'Content Structure',           score: 64, max_score: 100, pct: 64, tone: '' },
  { label: 'Schema Readiness',            score: 18, max_score: 100, pct: 18, tone: 'low' },
  { label: 'AI Recommendation Readiness', score: 55, max_score: 100, pct: 55, tone: 'mid' },
];

// ── ChromeOrb ────────────────────────────────────────────────────────────────

function ChromeOrb() {
  return (
    <svg className="chrome-orb" viewBox="0 0 600 600" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="orbCore" cx="0.35" cy="0.3" r="0.9">
          <stop offset="0%" stopColor="#dbe4ff" />
          <stop offset="20%" stopColor="#8b9ec7" />
          <stop offset="50%" stopColor="#2a3553" />
          <stop offset="78%" stopColor="#0e1320" />
          <stop offset="100%" stopColor="#000" />
        </radialGradient>
        <radialGradient id="orbGloss" cx="0.3" cy="0.18" r="0.45">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="orbBlue" cx="0.7" cy="0.7" r="0.6">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.18" />
          <stop offset="60%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="orbViolet" cx="0.85" cy="0.35" r="0.4">
          <stop offset="0%" stopColor="#dadada" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#dadada" stopOpacity="0" />
        </radialGradient>
        <filter id="orbBlur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="0.8" />
        </filter>
      </defs>
      <circle cx="300" cy="300" r="280" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
      <circle cx="300" cy="300" r="240" fill="none" stroke="rgba(255,255,255,0.06)" strokeDasharray="2 6" />
      <circle cx="300" cy="300" r="220" fill="url(#orbCore)" filter="url(#orbBlur)" />
      <circle cx="300" cy="300" r="220" fill="url(#orbBlue)" />
      <circle cx="300" cy="300" r="220" fill="url(#orbViolet)" />
      <circle cx="300" cy="300" r="220" fill="url(#orbGloss)" />
      <circle cx="300" cy="300" r="219" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
      <g opacity="0.35">
        <path d="M120 320 Q 250 200 480 280" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" fill="none" />
        <path d="M140 380 Q 280 290 470 360" stroke="rgba(255,255,255,0.3)" strokeWidth="1" fill="none" />
        <path d="M160 440 Q 300 380 460 430" stroke="rgba(255,255,255,0.2)" strokeWidth="1" fill="none" />
      </g>
      <ellipse cx="220" cy="200" rx="40" ry="18" fill="rgba(255,255,255,0.5)" filter="url(#orbBlur)" />
    </svg>
  );
}

// ── ScoreRing ────────────────────────────────────────────────────────────────

interface ScoreRingProps {
  score: number;
  size?: number;
}

export function ScoreRing({ score, size = 96 }: ScoreRingProps) {
  const radius = 38;
  const c = 2 * Math.PI * radius;
  const [ref, visible] = useReveal({ threshold: 0.4 });
  const drawn = useCountUp(score, { duration: 1600, when: visible });
  const offset = c - (drawn / 100) * c;
  return (
    <div ref={ref} className="score-ring" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100">
        <defs>
          <linearGradient id="scoreGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#a1a1aa" />
          </linearGradient>
        </defs>
        <circle className="score-ring-bg" cx="50" cy="50" r={radius} />
        <circle
          className="score-ring-fg"
          cx="50" cy="50" r={radius}
          strokeDasharray={c}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="score-ring-num">
        <div>
          <span>{Math.round(drawn)}</span>
          <small>/100</small>
        </div>
      </div>
    </div>
  );
}

// ── CategoryBars ─────────────────────────────────────────────────────────────

interface CategoryBarsProps {
  items: CategoryBarItem[];
  animate?: boolean;
  delay?: number;
}

export function CategoryBars({ items, animate = true, delay = 0 }: CategoryBarsProps) {
  const [ref, visible] = useReveal({ threshold: 0.25 });
  const [drawn, setDrawn] = React.useState(animate ? 0 : 1);
  React.useEffect(() => {
    if (!animate || !visible) return;
    const t = setTimeout(() => setDrawn(1), delay);
    return () => clearTimeout(t);
  }, [animate, delay, visible]);
  return (
    <div ref={ref} className="cat-bars">
      {items.map((c, i) => (
        <div className="cat-bar" key={c.label}>
          <div className="cat-bar-row">
            <div className="cat-bar-label">{c.label}</div>
            <div className="cat-bar-val">{Math.round(c.score * drawn)}</div>
          </div>
          <div className="cat-bar-track">
            <div
              className={`cat-bar-fill ${c.tone}`}
              style={{ width: `${c.pct * drawn}%`, transitionDelay: `${i * 80}ms` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

// ── DashCard ─────────────────────────────────────────────────────────────────

interface DashCardProps {
  loading: boolean;
  result?: AuditResult | null;
  error?: string | null;
  animate?: boolean;
}

function DashCard({ loading, result, error, animate }: DashCardProps) {
  const ref = useTilt(5);

  const score = result ? result.overall_score : 51;
  const scoreLabel = result ? result.score_label : 'Fair';
  const scoreGrade = scoreLabel.toLowerCase();
  const headline = result
    ? result.report.score_snapshot.interpretation
    : 'AI can identify the brand, but recommendation confidence is reduced by missing schema and trust signals.';
  const displayUrl = result
    ? result.website_url.replace(/^https?:\/\/(www\.)?/, '')
    : 'jollibee.com.ph';
  const bars = result ? buildBars(result.category_scores) : DEMO_BARS;
  const statusPill = loading ? 'SCANNING' : error ? 'ERROR' : result ? 'COMPLETE' : 'DEMO';

  return (
    <div ref={ref} className="dash-card">
      <div className="dash-card-head">
        <div>
          <div className="dash-card-title">
            <Icon name="globe" size={14} /> Homepage Audit
          </div>
          <div className="dash-card-url">{displayUrl}</div>
        </div>
        <div className="dash-status-pill">{statusPill}</div>
      </div>

      <div className="score-row">
        <ScoreRing score={score} />
        <div className="score-meta">
          <div className="score-label" data-grade={scoreGrade}>
            <span style={{ width: 5, height: 5, borderRadius: 5, background: 'currentColor' }} />
            {scoreLabel}
          </div>
          {error ? (
            <div className="dash-error-msg">{error}</div>
          ) : (
            <div className="score-headline">{headline}</div>
          )}
        </div>
      </div>

      <CategoryBars items={bars} animate={!!animate} delay={400} />

      {loading && (
        <div className="dash-loading">
          <div className="scan-rings">
            <div className="scan-ring" />
            <div className="scan-ring" />
            <div className="scan-ring" />
            <div className="scan-dot" />
          </div>
          <div className="scan-status">Extracting signals…</div>
        </div>
      )}
    </div>
  );
}

// ── UrlInput ─────────────────────────────────────────────────────────────────

interface UrlInputProps {
  onSubmit: (url: string) => void;
  loading: boolean;
}

function UrlInput({ onSubmit, loading }: UrlInputProps) {
  const [url, setUrl] = React.useState('https://www.jollibee.com.ph');
  return (
    <form
      className="url-form"
      onSubmit={(e) => { e.preventDefault(); onSubmit(url); }}
    >
      <div className="url-field">
        <Icon name="globe" size={18} className="url-icon" />
        <input
          type="text"
          placeholder="Enter your website URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          disabled={loading}
        />
        <button type="submit" className="btn btn-accent" disabled={loading}>
          {loading ? 'Analyzing…' : 'Analyze Website'}
          {!loading && <Icon name="arrow" size={16} />}
        </button>
      </div>
    </form>
  );
}

// ── Hero ─────────────────────────────────────────────────────────────────────

interface HeroProps {
  onAnalyze: (url: string) => void;
  loading: boolean;
  scanState: 'idle' | 'scanning' | 'done' | 'error';
  result?: AuditResult | null;
  error?: string | null;
}

export function Hero({ onAnalyze, loading, scanState, result, error }: HeroProps) {
  const orbRef = useParallax(-0.08);
  const animate = scanState !== 'idle';
  return (
    <section className="hero" id="hero">
      <div className="hero-glow" />
      <div className="hero-glow-2" />
      <div className="container hero-inner">
        <Reveal delay={0}>
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            AI Search Visibility · AEO Audit
          </div>
        </Reveal>
        <Reveal delay={120} as="h1">
          Get discovered by<br />AI <span className="accent-word">answer engines.</span>
        </Reveal>
        <Reveal delay={240}>
          <p className="lead">
            Kleos audits your website and shows whether AI systems can understand,
            trust, and recommend your business — with the signals to fix first.
          </p>
        </Reveal>

        <Reveal delay={360}><UrlInput onSubmit={onAnalyze} loading={loading} /></Reveal>

        <Reveal delay={460}>
          <div className="hero-cta-row">
            <a className="btn btn-ghost btn-lg" href="#sample-report">View sample report</a>
            <a className="btn btn-ghost btn-lg" href="#how-it-works" style={{ borderColor: 'transparent', background: 'transparent' }}>
              How it works <Icon name="arrow" size={14} />
            </a>
          </div>
        </Reveal>

        <Reveal delay={560}>
          <div className="hero-trust">
            <div className="hero-trust-dots">
              <span /><span /><span /><span />
            </div>
            Trusted by agencies, restaurants, clinics &amp; local service brands
          </div>
        </Reveal>

        <div className="hero-visual">
          <div className="orb-stage">
            <div ref={orbRef} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
              <ChromeOrb />
            </div>
            <DashCard
              loading={scanState === 'scanning'}
              result={result}
              error={scanState === 'error' ? error : null}
              animate={animate}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
