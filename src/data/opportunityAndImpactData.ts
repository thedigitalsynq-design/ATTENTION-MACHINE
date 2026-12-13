export interface OpportunityPathway {
  id: string;
  category: string;
  title: string;
  untappedResource: string;
  unmetNeed: string;
  unlockMechanism: string;
  valueCreated: string;
  accent: string;
}

export const OPPORTUNITY_PATHWAYS: OpportunityPathway[] = [
  {
    id: 'opp-ip',
    category: 'Content & IP',
    title: 'Vernacular Literary IP → Screen Adaptation Pipeline',
    untappedResource: 'Hundreds of award-winning regional books, plays, and folk archives with dormant adaptation rights.',
    unmetNeed: 'Studios and OTT platforms overpaying for overseas remakes due to original story scarcity.',
    unlockMechanism: 'Permissioned regional IP registry with verified chain-of-title and standardized option templates.',
    valueCreated: 'Original, culturally rooted slates at lower acquisition risk and broader regional resonance.',
    accent: '#F59E0B',
  },
  {
    id: 'opp-talent',
    category: 'Workforce & Craft',
    title: 'Distributed Regional Craft → Metro & Global Studio Capacity',
    untappedResource: 'Qualified 3D, VFX, sound, and animation specialists in Tier-2/3 cities and regional theatres.',
    unmetNeed: '90+ day chronic studio vacancies and soaring metro production overhead.',
    unlockMechanism: 'Open pipeline credentialing sandbox (USD/ShotGrid) + blind audition triage + remote escrow contracts.',
    valueCreated: 'Elastic nationwide production capacity with wage parity and zero forced migration.',
    accent: '#38BDF8',
  },
  {
    id: 'opp-exhibition',
    category: 'Audience & Exhibition',
    title: 'Dead Midweek Screen Inventory → Community Demand Pooling',
    untappedResource: 'Empty morning and midweek multiplex/single-screen slots across cities and diaspora hubs.',
    unmetNeed: 'Acclaimed regional and independent films locked out by fixed VPF and tentpole algorithms.',
    unlockMechanism: 'Pre-committed community ticket pooling guaranteeing exhibitor seat thresholds before showtime locking.',
    valueCreated: 'New profitable theatrical revenue tier for indies and higher screen utilization for exhibitors.',
    accent: '#10B981',
  },
  {
    id: 'opp-royalty',
    category: 'Rights & Revenue',
    title: 'Unclaimed Black-Box Royalties → Automated Cue Reconciliation',
    untappedResource: '40%+ of global sync and broadcast royalties trapped by missing ISRC/ISAN/IPI metadata.',
    unmetNeed: 'Composers, lyricists, and independent labels losing predictable recurring income.',
    unlockMechanism: 'Pre-cleared split sheets at recording + automated cue-sheet validation at broadcast QC gates.',
    valueCreated: 'Direct recurring royalty liquidity and 8-week → 72-hour sync licensing speed.',
    accent: '#2DD4BF',
  },
  {
    id: 'opp-cross-sector',
    category: 'Cross-Sector Transfer',
    title: 'Cross-Industry Practice Transfer (South Cinema ↔ Creator Economy ↔ Gaming)',
    untappedResource: 'Solved innovations: South India single-window shoot logistics, Creator real-time audience loops, Gaming agile pipelines.',
    unmetNeed: 'Adjacent sectors independently rediscovering identical workflows 3–5 years late.',
    unlockMechanism: 'Context-preserving cross-sector playbooks and interdisciplinary working groups.',
    valueCreated: 'Compounding operational efficiency across 26+ entertainment sectors without reinventing the wheel.',
    accent: '#8B5CF6',
  },
];

export interface ImpactMetric {
  label: string;
  value: string;
  baseline: string;
  domain: string;
}

export const IMPACT_BENCHMARKS: ImpactMetric[] = [
  { label: 'Cash-Flow Velocity', value: '3.8x', baseline: '90–120d → <14d milestone escrow', domain: 'Capital & Crew' },
  { label: 'Discovery Search Latency', value: '-94%', baseline: 'Closed WhatsApp rings → Verified index', domain: 'Talent & IP' },
  { label: 'Sync Licensing Turnaround', value: '72 hrs', baseline: 'Down from 8 weeks via cue validation', domain: 'Rights & Music' },
  { label: 'Subsidy Audit Recovery', value: '90 days', baseline: 'Down from 18 months via pre-vetted packs', domain: 'Policy & Rebates' },
  { label: 'Shoot Budget Variance', value: '-18%', baseline: 'Live critical-path dependency telemetry', domain: 'Production' },
  { label: 'Brand Workflow Disputes', value: '-92%', baseline: 'Pre-script guardrails & deliverable sign-offs', domain: 'Brand & Creators' },
];

export const KNOWLEDGE_GOVERNANCE_PRINCIPLES = [
  {
    title: 'Informed, Revocable Consent',
    detail: 'Nothing is collected without explicit agreement. Contributors can correct, restrict, or withdraw accounts at any time.',
  },
  {
    title: 'Zero Commercialization of Vulnerability',
    detail: 'DigiSynq never sells identifiable worker complaints, blacklist data, or raw creator vulnerability to third parties.',
  },
  {
    title: '24-Month Retention & Data Minimization',
    detail: 'Only analytical context needed for the stated purpose is collected; raw submissions expire after 24 months.',
  },
  {
    title: 'Separation of Fact, Hypothesis & Allegation',
    detail: 'Unproven allegations are never published as findings; weak claims are visually designed to look weak.',
  },
  {
    title: 'Decoupling Payer from Contributor',
    detail: 'Organizations funding research or pilots cannot dictate findings, silence negative signals, or access protected sources.',
  },
  {
    title: 'Transparent Failure Archive',
    detail: 'Failed pilots and negative side effects are published openly alongside successes so the ecosystem stops repeating errors.',
  },
];
