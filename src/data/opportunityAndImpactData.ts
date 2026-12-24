export interface OpportunityPathway {
  id: string;
  category: string;
  title: string;
  readiness: number; // Illustrative relative coordinate (10-90)
  leverage: number;  // Illustrative relative coordinate (10-90)
  untappedResource: string;
  unmetNeed: string;
  unlockMechanism: string;
  potentialValue: string;
  keyRisk: string;
  accent: string;
}

export const OPPORTUNITY_PATHWAYS: OpportunityPathway[] = [
  {
    id: 'opp-ip',
    category: 'Content & IP',
    title: 'Regional Literary IP → Screen Adaptation Pathways',
    readiness: 24,
    leverage: 74,
    untappedResource: 'Published regional books, plays, and oral traditions whose screen-adaptation rights are difficult to discover.',
    unmetNeed: 'Development desks searching for distinctive, culturally grounded stories beyond familiar urban formulas.',
    unlockMechanism: 'Permissioned adaptation catalogs with current rights-holder contacts and clear option status.',
    potentialValue: 'Broader narrative diversity and reduced rights-hunting friction for independent and studio developers.',
    keyRisk: 'Requires publisher cooperation and legal clarity on underlying translation/adaptation rights.',
    accent: '#F59E0B',
  },
  {
    id: 'opp-talent',
    category: 'Workforce & Craft',
    title: 'Distributed Regional Craft → Flexible Production Capacity',
    readiness: 52,
    leverage: 82,
    untappedResource: 'Skilled lighting, VFX, sound, animation, and craft practitioners working outside primary metro hubs.',
    unmetNeed: 'Production houses facing seasonal hiring crunches and rising metro overhead.',
    unlockMechanism: 'Practical skill-readiness briefs (e.g., pipeline file specs), clear remote handoff rules, and fair written terms.',
    potentialValue: 'Wider hiring access for productions and more sustainable career continuity for regional artists.',
    keyRisk: 'Remote post workflows still need reliable bandwidth, security compliance, and pipeline supervision.',
    accent: '#38BDF8',
  },
  {
    id: 'opp-exhibition',
    category: 'Audience & Exhibition',
    title: 'Off-Peak Screen Inventory → Community Screening Demand',
    readiness: 62,
    leverage: 36,
    untappedResource: 'Underused morning and midweek slots across multiplexes, single screens, and cultural venues.',
    unmetNeed: 'Independent, documentary, and regional films struggling to justify wide theatrical release risk.',
    unlockMechanism: 'Advance community demand-pooling tied directly to transparent ticketing links and flexible venue terms.',
    potentialValue: 'New exhibition pathways for smaller films and incremental revenue for off-peak venues.',
    keyRisk: 'High organizing overhead per screening; exhibitor economics vary sharply by city and season.',
    accent: '#10B981',
  },
  {
    id: 'opp-royalty',
    category: 'Rights & Metadata',
    title: 'Unmatched Music & Credit Cues → Cleaner Attribution',
    readiness: 84,
    leverage: 64,
    untappedResource: 'Standard music/media identifiers (ISRC, ISAN, IPI) that are often skipped during hurried deliveries.',
    unmetNeed: 'Composers, lyricists, and small publishers losing visibility over secondary airplay and sync licensing.',
    unlockMechanism: 'Pre-recording split sheets paired with straightforward cue-sheet completeness checks at delivery QC.',
    potentialValue: 'Fewer post-release disputes and faster licensing readiness for future uses.',
    keyRisk: 'Metadata accuracy alone does not solve broader contract negotiation imbalances.',
    accent: '#2DD4BF',
  },
  {
    id: 'opp-cross-sector',
    category: 'Cross-Sector Transfer',
    title: 'Sharing Working Practices Across Adjacent Media Sectors',
    readiness: 22,
    leverage: 32,
    untappedResource: 'Practical lessons from regional film logistics, live-event turnarounds, game-engine pipelines, and creator communities.',
    unmetNeed: 'Adjacent sectors frequently encountering similar scheduling, rights, or audience-feedback problems in isolation.',
    unlockMechanism: 'Context-preserving case notes that explain what worked, where it failed, and what conditions differ.',
    potentialValue: 'Shorter learning curves when teams adapt proven concepts rather than inventing processes from scratch.',
    keyRisk: 'Practices copied without respecting sector economics or union norms often fail in translation.',
    accent: '#A78BFA',
  },
];

export interface TargetIndicator {
  label: string;
  whatItMeasures: string;
  baselineNeeded: string;
  domain: string;
}

export const TARGET_INDICATORS: TargetIndicator[] = [
  {
    label: 'Invoice-to-Payment Cycle',
    whatItMeasures: 'Median days from verified wrap/delivery to cleared payment.',
    baselineNeeded: 'De-identified historical invoice & payment timestamps.',
    domain: 'Cash Flow',
  },
  {
    label: 'Role Discovery Lead Time',
    whatItMeasures: 'Days to shortlist qualified, available specialists for defined specs.',
    baselineNeeded: 'Comparable open briefs across metro and regional channels.',
    domain: 'Talent & Craft',
  },
  {
    label: 'Cue-Sheet Completeness',
    whatItMeasures: 'Share of delivered cues carrying verified creator/rights IDs.',
    baselineNeeded: 'Pre-release QC audit logs across a willing cohort.',
    domain: 'Rights & Music',
  },
  {
    label: 'Permit & Rebate Turnaround',
    whatItMeasures: 'Elapsed time from complete filing to written approval or disbursement.',
    baselineNeeded: 'Regional film-commission calendars and redacted case timelines.',
    domain: 'Governance',
  },
  {
    label: 'Post-Lock Schedule Drift',
    whatItMeasures: 'Days lost between planned picture lock and final QC master.',
    baselineNeeded: 'Production calendars vs. actual turnover & change-order logs.',
    domain: 'Production',
  },
  {
    label: 'Unresolved Handoff Exceptions',
    whatItMeasures: 'Count of missing assets, unclear specs, or disputed scopes per project.',
    baselineNeeded: 'Shared wrap checklists across comparable projects.',
    domain: 'Coordination',
  },
];
