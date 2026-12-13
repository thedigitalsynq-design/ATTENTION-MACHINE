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
    definition: 'A single first-hand account or isolated observation submitted by one participant.',
    permittedClaim: 'Credible as an account of what one person experienced; warrants investigation.',
    prohibitedClaim: 'Never establishes statistical prevalence, systemic causation, or universal malpractice.',
    requirements: ['Informed consent logged', 'De-identified role & sector context', 'Provenance timestamp'],
  },
  {
    level: 2,
    label: 'Corroborated',
    badgeColor: '#38BDF8',
    definition: 'Independent accounts from multiple non-collusive sources describing the same friction under comparable conditions.',
    permittedClaim: 'Demonstrates recurrence within a cohort or production context.',
    prohibitedClaim: 'Does not yet establish industry-wide prevalence or causal mechanism.',
    requirements: ['3+ independent sources', 'Comparable operational conditions', 'No single-source clustering'],
  },
  {
    level: 3,
    label: 'Established Pattern',
    badgeColor: '#2DD4BF',
    definition: 'A recurring phenomenon verified across a defined population, sample method, and timeframe.',
    permittedClaim: 'Pattern is established within the stated population, sector, and observation period.',
    prohibitedClaim: 'Generalizing beyond the studied population or treating correlation as causation.',
    requirements: ['Defined population & boundaries', 'Acknowledged sampling limitations', 'Counterevidence checked'],
  },
  {
    level: 4,
    label: 'Causal Account',
    badgeColor: '#F59E0B',
    definition: 'Evidence supports a structural explanation of WHY the pattern occurs, detailing economic, legal, or procedural mechanisms.',
    permittedClaim: 'Explains the underlying mechanism with competing explanations and residual uncertainty stated.',
    prohibitedClaim: 'Claiming absolute certainty where counterfactuals remain untested.',
    requirements: ['Rival hypotheses tested', 'Cross-referenced operational logs', 'Domain-expert peer review'],
  },
  {
    level: 5,
    label: 'Tested Intervention',
    badgeColor: '#10B981',
    definition: 'A real-world intervention piloted against an audited pre-defined baseline, with measured outcomes and documented limits.',
    permittedClaim: 'Measured change achieved under stated pilot conditions, alongside side effects and transferability limits.',
    prohibitedClaim: 'Cherry-picking positive metrics or hiding failed pilot conditions.',
    requirements: ['Pre-defined baseline metrics', 'Comparison or pre/post audit', 'Post-pilot limitation log'],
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
    title: 'Talent Discovery Feedback Loop',
    subtitle: 'The Insider Monopoly Dynamic',
    summary: 'As creative production barriers drop, applicant volume explodes. Without verified discovery infrastructure, casting retreats to insider circles, making capable outside talent structurally invisible.',
    cycleSteps: [
      'More aspiring talent enters the ecosystem',
      'Audition volume overwhelms casting directors',
      'Gatekeepers retreat to WhatsApp & insider circles',
      'Unrepresented & regional talent becomes invisible',
      'Market access concentrates in top 2% rosters',
      'Industry complains of talent shortage while rejecting newcomers',
    ],
    structuralCause: 'Absence of standardized, verifiable craft credentialing and objective audition triage.',
    loopBreaker: 'Verified digital talent credentialing + blind objective audition parsing + regional sandbox.',
    accent: '#38BDF8',
  },
  {
    id: 'content-abundance',
    title: 'Content Abundance Feedback Loop',
    subtitle: 'The Attention Cannibalization Cycle',
    summary: 'Lower production barriers generate a tsunami of content. Hyper-scarce audience attention forces algorithms to optimize for shock hooks, degrading storytelling depth and burying niche work.',
    cycleSteps: [
      'Lower production & distribution barriers',
      'Massive oversupply of video & audio content',
      'Organic discovery collapses beneath algorithmic noise',
      'Platforms tune algorithms for raw retention & outrage',
      'Creators reshape storytelling for algorithmic hooks',
      'Homogenized content floods the ecosystem',
    ],
    structuralCause: 'Opaque recommendation systems decoupled from authentic community signaling.',
    loopBreaker: 'Curated niche discovery aggregators + community-driven signaling + transparent distribution terms.',
    accent: '#F59E0B',
  },
  {
    id: 'hit-economics',
    title: 'Hit Economics Feedback Loop',
    subtitle: 'The Sequel & Franchise Trap',
    summary: 'Unpredictable demand drives extreme project risk. Financiers hedge by greenlighting only proven IP, starving original concepts and increasing audience franchise fatigue.',
    cycleSteps: [
      'High consumer demand uncertainty',
      'Elevated project failure risk for producers',
      'Financiers demand proven IP, sequels & star attachments',
      'Original writing & experimental concepts starved of capital',
      'Audiences experience franchise fatigue; volatility spikes',
      'Investors double down on risk-averse formulas',
    ],
    structuralCause: 'Audience demand is inferred rather than tested; capital only reaches legible problems.',
    loopBreaker: 'Syndicated audience risk-pooling + modular pre-production testing + evidence-backed underwriting.',
    accent: '#8B5CF6',
  },
  {
    id: 'platform-dependency',
    title: 'Platform Dependency Feedback Loop',
    subtitle: 'The Creator Serfdom Trap',
    summary: 'Creators build audiences on centralized platforms. Once locked in, platforms alter take-rates and visibility rules, forcing creators into higher volume and burnout.',
    cycleSteps: [
      'Creator relies on centralized platform for reach',
      'Audience relationships trapped behind closed platform wall',
      'Platform monetizes engagement via opaque ad/algorithm rules',
      'Platform unilaterally shifts take-rates or visibility',
      'Creator revenue drops; forced into higher output volume',
      'Creator burnout rises while platform retains ownership',
    ],
    structuralCause: 'Non-portable audience relationships and asymmetric behavioral data access.',
    loopBreaker: 'Sovereign audience relationship ledgers + portable subscriber identities + neutral data corridors.',
    accent: '#2DD4BF',
  },
  {
    id: 'production-cascade',
    title: 'Production Cascade Feedback Loop',
    subtitle: 'The Downstream Shock Wave',
    summary: 'A minor delay on a physical film set cascades exponentially through schedule dependencies, inflating budgets and compressing post-production finishing windows.',
    cycleSteps: [
      'Single lead talent arrives 3 hours late to set',
      'Daylight exterior shoot missed; night turnaround triggered',
      'Location permits expire; crew turnaround rules violated',
      'Shoot wraps 4 days behind schedule with equipment penalties',
      'Post-production editorial window compressed by 40%',
      'VFX rushed into unpaid overtime; platform delivery fined',
    ],
    structuralCause: 'Static spreadsheets and disconnected departments with zero live critical-path telemetry.',
    loopBreaker: 'Live critical-path dependency telemetry + automated early-warning triggers + role boundary protocols.',
    accent: '#F43F5E',
  },
];

export const LISTENING_ENGINE_STAGES = [
  {
    stage: '01 · Multi-Channel Intake',
    detail: 'Plain-text accounts, structured surveys, regional-language voice notes, guild submissions, and public court/trade logs.',
  },
  {
    stage: '02 · Translation & Normalization',
    detail: 'Multilingual transcription preserving original framing, extracting entities (roles, timelines, contract types) into unified ontology.',
  },
  {
    stage: '03 · Privacy & Consent Scrubbing',
    detail: 'Zero personal names, differential privacy, DPDPA-aligned consent records, and immediate exclusion of unverified defamation.',
  },
  {
    stage: '04 · Corroboration & Bias Audit',
    detail: 'Cluster independent signals, cross-reference timecards/call sheets, and publish representativeness gaps.',
  },
];
