# Kleos Workflow README

## Project Overview

Kleos is an AI Search Visibility and Answer Engine Optimization (AEO) audit workflow. It checks whether a business website is structured in a way that AI answer engines can understand, trust, and potentially recommend.

The workflow accepts a website URL, scans the homepage, checks important AEO-related signals, calculates a deterministic AI Visibility Score, and generates a structured audit report.

The core principle of the workflow is:

> **Code calculates the score. AI explains the score.**

This means the LLM does not guess the audit score. The score is calculated first using rule-based checks, and the AI is only used to turn the results into a readable report.

---

## Problem

Customers are increasingly using AI tools to ask for direct business recommendations, such as:

- “Best restaurant near me”
- “Top clinic in Cebu”
- “Best service provider for this problem”

However, many business websites are not structured for AI answer engines. They may lack schema markup, FAQ content, contact pages, reviews, social links, local business signals, or clear service information.

Because of this, AI systems may struggle to understand:

- What the business offers
- Where the business operates
- Whether the business is trustworthy
- What information should be recommended or cited

---

## Solution

The workflow audits a business website for AI-readiness signals and returns:

- AI Visibility Score
- Score label
- Category scores
- Technical checks
- Evidence found
- Missing signals
- Priority fixes
- 7-day quick wins
- 30-day strategic fixes
- AI-generated audit report

The current version performs a **homepage-level audit**.

---

## Workflow Diagram

```text
User enters website URL
        ↓
Frontend sends POST request
        ↓
n8n Webhook receives request
        ↓
Normalize Input
        ↓
Validate URL
        ↓
Firecrawl scrapes homepage
        ↓
Clean Firecrawl output
        ↓
Run AEO Signal Checks
        ↓
Calculate Deterministic AEO Score
        ↓
Build Groq JSON Request
        ↓
Groq generates audit report
        ↓
Parse Groq Response
        ↓
Validate JSON
        ↓
Respond to Frontend
```

---

## Tech Stack

| Layer | Tool |
|---|---|
| Frontend | React / Next.js |
| Automation Backend | n8n |
| Website Extraction | Firecrawl |
| LLM Report Writer | Groq |
| Model Used | Llama 3.1 8B Instant |
| Hosting | Self-hosted n8n on DigitalOcean |
| Communication | Public n8n production webhook |

---

## API Input Contract

The frontend sends a `POST` request to the n8n webhook.

### Preferred Request Body

```json
{
  "url": "https://example.com",
  "plan": "free",
  "user_id": "demo-user"
}
```

### Also Supported

```json
{
  "input_url": "https://example.com",
  "plan": "free",
  "user_id": "demo-user"
}
```

---

## API Output Contract

The workflow returns structured JSON to the frontend.

```json
{
  "success": true,
  "website_url": "https://example.com",
  "audit_scope": "homepage_only",
  "overall_score": 51,
  "score_label": "Fair",
  "category_scores": {},
  "technical_checks": {},
  "evidence": {
    "positive": [],
    "missing": []
  },
  "report": {}
}
```

---

## n8n Workflow Nodes

### 1. Webhook Trigger

Receives the website audit request from the frontend.

The webhook is configured to respond using the final **Respond to Webhook** node so the frontend receives the complete audit result after the workflow finishes.

---

### 2. Normalize Input

Standardizes the incoming request body.

The workflow supports both:

- `url`
- `input_url`

This makes the workflow flexible if the frontend sends slightly different field names.

Example normalized output:

```json
{
  "input_url": "https://example.com",
  "plan": "free",
  "user_id": "demo-user"
}
```

---

### 3. Validate URL

Checks and prepares the submitted URL.

This step:

- Adds `https://` if missing
- Rejects empty URLs
- Rejects invalid URL formats
- Rejects localhost/internal URLs
- Outputs a normalized URL

Example output:

```json
{
  "valid": true,
  "normalized_url": "https://example.com"
}
```

---

### 4. Firecrawl Homepage Scrape

Uses Firecrawl to scrape the homepage of the submitted website.

For the MVP, only the homepage is scanned.

Firecrawl returns:

- Markdown content
- Links
- Metadata
- Page title
- Meta description
- Source URL
- Status code

---

### 5. Clean Firecrawl Output

Extracts and prepares the useful Firecrawl data for analysis.

This step keeps useful fields such as:

- Page title
- Meta description
- Markdown content
- Links
- Metadata

---

### 6. Run AEO Signal Checks

Runs rule-based checks against the scraped homepage.

The workflow checks for:

- Title tag
- Meta description
- Schema markup
- LocalBusiness or Restaurant schema
- FAQPage schema
- FAQ content
- Phone number
- Email address
- Address or location terms
- Contact page
- About page
- Services or menu page
- Pricing or menu information
- Reviews or testimonials
- Social links
- Location/service area terms
- Word count

Example output:

```json
{
  "has_title": true,
  "has_meta_description": true,
  "has_schema": false,
  "has_local_business_schema": false,
  "has_faq_schema": false,
  "has_faq": false,
  "has_phone": true,
  "has_email": false,
  "has_address": true,
  "has_contact_page": false,
  "has_about_page": false,
  "has_services_page": true,
  "has_pricing_or_menu": true,
  "has_reviews_or_testimonials": false,
  "has_social_links": false,
  "mentions_location": true,
  "word_count_total": 917
}
```

---

## Audit Scoring System

The workflow calculates a deterministic AI Visibility Score out of 100.

| Category | Points |
|---|---:|
| Business Clarity | 20 |
| Local Discoverability | 15 |
| Trust Signals | 15 |
| Content Structure | 15 |
| Entity Consistency | 10 |
| Schema Readiness | 10 |
| AI Recommendation Readiness | 15 |
| **Total** | **100** |

---

## Scoring Categories

### Business Clarity — 20 points

Checks whether the homepage clearly communicates what the business is and what it offers.

Signals include:

- Title tag
- Meta description
- Services or menu page
- Enough homepage content
- Clear business context

### Local Discoverability — 15 points

Checks whether AI systems can understand where the business operates.

Signals include:

- Location terms
- Address/location information
- Contact page
- Phone number

### Trust Signals — 15 points

Checks whether the homepage provides credibility signals.

Signals include:

- Reviews
- Testimonials
- Social links
- About page
- Contact information

### Content Structure — 15 points

Checks whether the site has structured, answer-friendly content.

Signals include:

- FAQ content
- Services/menu page
- Pricing/menu information
- Enough readable content

### Entity Consistency — 10 points

Checks whether the business has consistent identity signals.

Signals include:

- Phone number
- Email address
- Address/location information
- Social links

### Schema Readiness — 10 points

Checks whether the site has machine-readable structured data.

Signals include:

- Any schema
- LocalBusiness schema
- Restaurant schema
- FAQPage schema

### AI Recommendation Readiness — 15 points

Checks whether the website has enough combined signals for AI systems to confidently interpret the business.

This category depends on the strength of:

- Business clarity
- Local discoverability
- Trust signals
- Content structure
- Schema readiness

---

## Score Labels

| Score Range | Label |
|---:|---|
| 0–39 | Poor |
| 40–54 | Fair |
| 55–69 | Good |
| 70–84 | Strong |
| 85–100 | Excellent |

---

## Evidence System

The workflow creates two evidence lists:

### Positive Evidence

Signals that were detected.

Example:

```json
[
  "Title tag detected.",
  "Meta description detected.",
  "Services/menu page detected.",
  "Location/service area terms detected."
]
```

### Missing Evidence

Signals that were not detected.

Example:

```json
[
  "No structured data schema detected.",
  "No LocalBusiness/Restaurant schema detected.",
  "No FAQ content detected.",
  "No reviews or testimonials detected.",
  "No social links detected."
]
```

This makes the audit explainable because the system can show why a website received a specific score.

---

## Groq Report Writer

After the deterministic score is calculated, the workflow sends a cleaned audit payload to Groq.

Groq does not create the score. It only explains the score using the provided evidence.

The payload includes:

- Website URL
- Audit scope
- Overall score
- Score label
- Deterministic category scores
- Technical checks
- Positive evidence
- Missing evidence
- Guardrails

---

## Prompt Engineering Guardrails

The AI is instructed to:

- Do not change the score
- Do not invent facts
- Do not claim live rankings in ChatGPT, Perplexity, Gemini, Claude, Copilot, or Google AI Overviews
- Only use the provided evidence
- If something is missing, say it is missing
- If a signal already exists, do not recommend adding it again
- Return valid JSON only
- Write in a professional AEO/GEO consultant tone

The prompt also includes a recommendation playbook.

Example rules:

- If schema is missing, recommend relevant schema
- If FAQ content is missing, recommend answer-first FAQ content
- If reviews are missing, recommend trust proof
- If contact/about pages are missing, recommend entity-support pages
- If social links are missing, recommend `sameAs` links and official profiles

---

## Final Report Structure

The AI-generated report contains:

- Report title
- Executive summary
- Score snapshot
- Visibility diagnosis
- Top priority fixes
- 7-day quick wins
- 30-day strategic fixes
- Final consultant note
- Guardrail notes

Example report structure:

```json
{
  "report_title": "AEO Audit Report for Example Business",
  "executive_summary": "This homepage-level scan identifies how clearly AI systems can understand the business.",
  "score_snapshot": {
    "overall_score": 51,
    "score_label": "Fair",
    "interpretation": "The homepage has some readable business signals, but missing structured data reduces confidence.",
    "audit_scope_note": "This is a homepage-level scan, not a full-site crawl."
  },
  "visibility_diagnosis": {
    "strengths": [],
    "confidence_gaps": [],
    "business_impact": ""
  },
  "top_priority_fixes": [],
  "quick_wins_7_days": [],
  "strategic_fixes_30_days": [],
  "final_consultant_note": "",
  "guardrail_notes": []
}
```

---

## Current Limitations

The current MVP has the following limitations:

- Homepage-only scan
- No full-site crawl yet
- No user accounts yet
- No saved audit history yet
- No competitor comparison yet
- No PDF export yet
- No RAG knowledge base yet
- Uses a free-tier LLM, so recommendations may still sound somewhat generic

---

## Future Improvements

Potential future improvements:

- Full-site crawl
- PDF report export
- Supabase database for saved reports
- User accounts
- Monthly re-audits
- Competitor comparison
- AI citation tracking
- Stronger LLM model
- RAG knowledge base
- Industry-specific scoring
- Agency dashboard
- White-label reports

---

## Summary

Kleos is a working AI Search Visibility audit workflow that helps businesses understand how ready their websites are for AI answer engines.

It combines:

- Website extraction
- Rule-based AEO checks
- Deterministic scoring
- Evidence generation
- AI report writing
- Frontend integration

The key idea is:

> **Businesses need to become understandable, trustworthy, and machine-readable before AI systems can confidently recommend them.**
