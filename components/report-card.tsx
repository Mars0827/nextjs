'use client';

import { Icon } from './icons';
import { ScoreRing, CategoryBars, buildBars } from './hero';
import { Reveal } from './motion';
import type { AuditResult } from '@/types/audit';

interface ReportCardProps {
  result: AuditResult;
  onReaudit?: () => void;
}

function stripDomain(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}

export function ReportCard({ result, onReaudit }: ReportCardProps) {
  const bars = buildBars(result.category_scores);
  const domain = stripDomain(result.website_url);
  const grade = result.score_label.toLowerCase();
  const { report } = result;

  const priorityFixes = report.top_priority_fixes.slice(0, 3);
  const quickWins = report.quick_wins_7_days.slice(0, 2);

  return (
    <section className="section" id="sample-report">
      <div className="container">
        <div className="section-head">
          <Reveal><div className="eyebrow"><span className="eyebrow-dot" />Your audit report</div></Reveal>
          <Reveal delay={120}><h2>AI Visibility Report</h2></Reveal>
          <Reveal delay={240}><p className="lead">{report.executive_summary}</p></Reveal>
        </div>

        <Reveal>
          <div className="report-card">
            <div className="report-grid">
              {/* Left column */}
              <div className="report-left">
                <div className="dash-card-title" style={{ marginBottom: 8 }}>
                  <Icon name="globe" size={14} /> Homepage AI Visibility Audit
                </div>
                <h3>{domain}</h3>
                <div className="report-meta">
                  <span className="report-meta-item"><Icon name="globe" size={12} /> {result.website_url}</span>
                  <span className="report-meta-item">·</span>
                  <span className="report-meta-item">{report.score_snapshot.audit_scope_note}</span>
                </div>

                <div className="report-score-block">
                  <ScoreRing score={result.overall_score} />
                  <div className="score-meta" style={{ gap: 8 }}>
                    <div className="score-label" data-grade={grade}>
                      <span style={{ width: 5, height: 5, borderRadius: 5, background: 'currentColor' }} />
                      {result.score_label}
                    </div>
                    <div className="score-headline" style={{ fontSize: 16 }}>AI Visibility Score</div>
                    <div style={{ fontSize: 13, color: 'var(--text-mute)' }}>
                      {report.score_snapshot.interpretation}
                    </div>
                  </div>
                </div>

                <p className="report-diagnosis">
                  <strong style={{ color: 'var(--text)', fontWeight: 500 }}>Diagnosis. </strong>
                  {report.visibility_diagnosis.business_impact}
                </p>

                <div className="report-evidence-grid" style={{ marginTop: 28 }}>
                  <div className="evidence-col">
                    <h6>Evidence Found</h6>
                    <ul className="evidence-list">
                      {result.evidence.positive.map((item) => (
                        <li key={item}>
                          <Icon name="check" size={14} className="check-icon" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="evidence-col">
                    <h6>Missing Signals</h6>
                    <ul className="evidence-list missing">
                      {result.evidence.missing.map((item) => (
                        <li key={item}>
                          <Icon name="cross" size={14} className="cross-icon" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Right column */}
              <div>
                <CategoryBars items={bars} animate={true} delay={200} />

                <div style={{ marginTop: 28 }}>
                  <h6 style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text-mute)', margin: '0 0 12px', fontWeight: 500 }}>
                    Top Recommendations
                  </h6>
                  <div className="report-fixes">
                    {priorityFixes.map((fix) => (
                      <div className="fix-item" key={fix.title}>
                        <span className="fix-tag priority">Priority</span>
                        <div className="fix-content">
                          <h5>{fix.title}</h5>
                          <p>{fix.recommended_fix}</p>
                        </div>
                      </div>
                    ))}
                    {quickWins.map((win) => (
                      <div className="fix-item" key={win.title}>
                        <span className="fix-tag quick">7-Day Win</span>
                        <div className="fix-content">
                          <h5>{win.title}</h5>
                          <p>{win.action}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {report.guardrail_notes.length > 0 && (
                  <p style={{ fontSize: 12, color: 'var(--text-mute)', marginTop: 20, lineHeight: 1.5 }}>
                    {report.guardrail_notes[0]}
                  </p>
                )}

                <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
                  {onReaudit && (
                    <button className="btn btn-ghost" onClick={onReaudit}>
                      Re-audit
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
