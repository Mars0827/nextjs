export interface CategoryScore {
  score: number;
  max_score: number;
}

export interface CategoryScores {
  business_clarity: CategoryScore;
  local_discoverability: CategoryScore;
  trust_signals: CategoryScore;
  content_structure: CategoryScore;
  entity_consistency: CategoryScore;
  schema_readiness: CategoryScore;
  ai_recommendation_readiness: CategoryScore;
}

export interface TechnicalChecks {
  has_title: boolean;
  has_meta_description: boolean;
  has_schema: boolean;
  has_local_business_schema: boolean;
  has_faq_schema: boolean;
  has_faq: boolean;
  has_phone: boolean;
  has_email: boolean;
  has_address: boolean;
  has_contact_page: boolean;
  has_about_page: boolean;
  has_services_page: boolean;
  has_pricing_or_menu: boolean;
  has_reviews_or_testimonials: boolean;
  has_social_links: boolean;
  mentions_location: boolean;
  word_count_total: number;
  [key: string]: boolean | number;
}

export interface Evidence {
  positive: string[];
  missing: string[];
}

export interface Fix {
  priority: number;
  title: string;
  severity: string;
  impact: string;
  effort: string;
  evidence: string;
  why_this_matters: string;
  recommended_fix: string;
  implementation_hint: string;
  expected_outcome: string;
}

export interface QuickWin {
  title: string;
  action: string;
  why_it_helps: string;
}

export interface StrategicFix {
  title: string;
  action: string;
  why_it_helps: string;
}

export interface ScoreSnapshot {
  overall_score: number;
  score_label: string;
  interpretation: string;
  audit_scope_note: string;
}

export interface VisibilityDiagnosis {
  strengths: string[];
  confidence_gaps: string[];
  business_impact: string;
}

export interface Report {
  report_title: string;
  executive_summary: string;
  score_snapshot: ScoreSnapshot;
  visibility_diagnosis: VisibilityDiagnosis;
  top_priority_fixes: Fix[];
  quick_wins_7_days: QuickWin[];
  strategic_fixes_30_days: StrategicFix[];
  final_consultant_note: string;
  guardrail_notes: string[];
}

export interface AuditResult {
  success: true;
  website_url: string;
  audit_scope: string;
  overall_score: number;
  score_label: string;
  category_scores: CategoryScores;
  technical_checks: TechnicalChecks;
  evidence: Evidence;
  report: Report;
}

export interface AuditError {
  success: false;
  error: string;
}

export type AuditResponse = AuditResult | AuditError;

export interface CategoryBarItem {
  label: string;
  score: number;
  max_score: number;
  pct: number;
  tone: '' | 'mid' | 'low';
}
