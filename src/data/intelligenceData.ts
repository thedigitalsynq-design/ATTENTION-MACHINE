export interface EvidenceTier {
  level: number;
  label: string;
  badgeColor: string;
  definition: string;
  permittedClaim: string;
  prohibitedClaim: string;
  requirements: string[];
}

export const EVIDENCE_TIERS: EvidenceTier[] = [
  {
    level: 1,
    label: 'Reported',
    badgeColor: '#94A3B8',
    definition: 'A single first-hand account or isolated observation from one participant.',
    permittedClaim: 'Documents what one person reported experiencing; warrants further inquiry.',
    prohibitedClaim: 'Cannot establish prevalence, industry norms, or systemic causation.',
    requirements: ['Explicit consent', 'De-identified role & sector context', 'Date and provenance'],
  },
  {
    level: 2,
    label: 'Corroborated',
    badgeColor: '#38BDF8',
    definition: 'Multiple independent accounts describing similar friction under comparable conditions.',
    permittedClaim: 'Suggests recurrence within a specific cohort or production setting.',
    prohibitedClaim: 'Does not prove industry-wide frequency or root cause.',
    requirements: ['Multiple non-collusive sources', 'Comparable conditions', 'No duplicate-source clustering'],
  },
  {
    level: 3,
    label: 'Established Pattern',
    badgeColor: '#2DD4BF',
    definition: 'A recurring pattern documented across a defined sample, method, and timeframe.',
    permittedClaim: 'Pattern holds within the stated population and observation window.',
    prohibitedClaim: 'Generalizing beyond the studied sample or equating correlation with cause.',
    requirements: ['Defined population boundaries', 'Stated sampling limits', 'Counterevidence reviewed'],
  },
  {
    level: 4,
    label: 'Causal Account',
    badgeColor: '#F59E0B',
    definition: 'Evidence supports a structural explanation of why a pattern occurs, with rival causes addressed.',
    permittedClaim: 'Explains a plausible mechanism alongside residual uncertainty.',
    prohibitedClaim: 'Asserting certainty where alternative explanations remain untested.',
    requirements: ['Rival hypotheses tested', 'Supporting operational records', 'Domain-practitioner review'],
  },
  {
    level: 5,
    label: 'Tested Intervention',
    badgeColor: '#10B981',
    definition: 'A practical change piloted against an agreed baseline, reporting both results and limits.',
    permittedClaim: 'Measured shift observed under stated pilot conditions—no broader claim.',
    prohibitedClaim: 'Hiding failed pilots, side effects, or confounding factors.',
    requirements: ['Pre-defined baseline', 'Post-pilot audit or comparison', 'Documented limitations'],
  },
];

export interface FeedbackLoop {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  cycleSteps: string[];
  structuralCause: string;
  loopBreaker: string;
  accent: string;
}

export const SYSTEMIC_FEEDBACK_LOOPS: FeedbackLoop[] = [
  {
    id: 'talent-discovery',
    title: 'Closed Referral Spiral',
    subtitle: 'Illustrative Talent Loop',
    summary: 'As application volume rises, busy casting and hiring leads rely more heavily on familiar circles—making capable outside talent harder to spot.',
    cycleSteps: [
      'Applicant volume overwhelms small hiring teams',
      'Screening shifts toward personal referrals',
      'Outside & regional practitioners become harder to see',
      'Recurring roles concentrate in familiar rosters',
      'Teams perceive a shortage of fresh capability',
      'More risk aversion reinforces referral-only hiring',
    ],
    structuralCause: 'Lack of practical, low-effort ways to verify capability beyond personal networks.',
    loopBreaker: 'Small format-based readiness briefs, clearer role criteria, and broader opt-in discovery channels.',
    accent: '#38BDF8',
  },
  {
    id: 'content-abundance',
    title: 'Attention Compression Cycle',
    subtitle: 'Illustrative Discovery Loop',
    summary: 'Lower production costs expand content supply while viewer time stays finite—rewarding louder hooks over patient storytelling.',
    cycleSteps: [
      'Production & upload barriers fall',
      'Content supply outpaces viewer discovery time',
      'Feeds prioritize immediate retention hooks',
      'Creators adjust pacing to stay visible',
      'Smaller, slower works struggle to reach niche viewers',
      'Audiences feel overwhelmed and stick to safe hits',
    ],
    structuralCause: 'Discovery channels rarely expose context or help niche audiences signal interest directly.',
    loopBreaker: 'Curated community discovery spaces and direct audience-to-creator channels.',
    accent: '#F59E0B',
  },
  {
    id: 'hit-economics',
    title: 'Risk-Aversion Trap',
    subtitle: 'Illustrative Financing Loop',
    summary: 'Uncertain audience demand nudges financiers toward familiar IP and sequels—reducing room for original stories and heightening viewer fatigue.',
    cycleSteps: [
      'Demand feels difficult to forecast reliably',
      'Financiers seek proven IP or star packages',
      'Original concepts receive smaller development budgets',
      'Slate diversity narrows toward familiar formulas',
      'Viewer fatigue increases volatility',
      'Uncertainty pushes investors even further into safety',
    ],
    structuralCause: 'Thin comparable data for smaller originals paired with high fixed launch costs.',
    loopBreaker: 'Bounded development testing, staggered rollouts, and transparent risk/cost breakdowns.',
    accent: '#A78BFA',
  },
  {
    id: 'platform-dependency',
    title: 'Platform Lock-In Dynamic',
    subtitle: 'Illustrative Creator Loop',
    summary: 'Creators build communities inside closed feeds where sudden visibility or monetization changes increase pressure to produce more.',
    cycleSteps: [
      'Reach depends on one centralized recommendation feed',
      'Direct audience contact remains inside platform walls',
      'Monetization or feed rules shift without notice',
      'Revenue volatility rises for independent creators',
      'Higher output volume attempts to offset lower reach',
      'Burnout grows while dependency persists',
    ],
    structuralCause: 'Limited portability of audience relationships and opaque performance feedback.',
    loopBreaker: 'Diversified direct channels (newsletters, live events, communities) and clearer brand/IP terms.',
    accent: '#2DD4BF',
  },
  {
    id: 'production-cascade',
    title: 'Downstream Schedule Shock',
    subtitle: 'Illustrative Production Loop',
    summary: 'When departments work off separate schedules, minor early delays compound into expensive late overtime and compressed finishing windows.',
    cycleSteps: [
      'Upstream delay or verbal change occurs on set',
      'Downstream teams keep working on outdated assumptions',
      'Permits, gear holds, or crew turnarounds collide',
      'Extra shoot days squeeze fixed release deadlines',
      'Post-production & VFX absorb heavy overtime',
      'Delivery pressure raises QC and rework risk',
    ],
    structuralCause: 'No shared dependency view linking script changes, schedules, permits, and post turnovers.',
    loopBreaker: 'Visible change-impact checks, named owners, and earlier post/VFX consultation.',
    accent: '#FB7185',
  },
];

export const PROPOSED_LISTENING_STAGES = [
  {
    stage: '01 · Consent-First Intake (Not Live)',
    detail: 'Proposed future workflow for collecting bounded, opt-in accounts or operational examples in working languages.',
  },
  {
    stage: '02 · Context Preservation',
    detail: 'Retain regional, sectoral, and role context so local issues are never flattened into generic claims.',
  },
  {
    stage: '03 · De-Identification & Review',
    detail: 'Remove personal identifiers, screen out unverified allegations, and enforce human review before summarizing.',
  },
  {
    stage: '04 · Cross-Check & Limits',
    detail: 'Compare independent sources against operational records and publish missing perspectives explicitly.',
  },
];
