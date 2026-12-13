export interface LivedSituation {
  id: string;
  prompt: string;
  signalTag: string;
  emergentRole: string;
  whereYouSit: string;
  upstreamDependsOn: string[];
  downstreamImpacts: string[];
  invisibleDependency: string;
  overlookedOpportunity: string;
  syncShift: string;
  connectedNodeIds: string[];
  accent: string;
}

export const LIVED_SITUATIONS: LivedSituation[] = [
  {
    id: 'delayed-payout',
    prompt: 'My work wrapped months ago, and the payment is still stuck with no clear owner.',
    signalTag: 'Cash-Flow Friction',
    emergentRole: 'You are operating at the Delivery-to-Settlement Boundary',
    whereYouSit:
      'Your craft or service already generated value on set or in post, yet your liquidity is frozen inside an invisible four-party handoff.',
    upstreamDependsOn: ['Distributor milestone sign-off', 'Line-producer cost-code verification'],
    downstreamImpacts: ['Your ability to book the next project', 'Sub-vendor & crew household stability'],
    invisibleDependency:
      'Submission, approval, invoicing, and payment run sit across four separate inboxes—none of them share a live status or escalation clock.',
    overlookedOpportunity:
      'Milestone-linked escrow tied directly to signed technical wrap releases working capital in under 14 days instead of 90–120.',
    syncShift: '3.8x faster cash-flow velocity with zero litigation.',
    connectedNodeIds: ['production', 'talent', 'finance', 'exhibition'],
    accent: '#F59E0B',
  },
  {
    id: 'unseen-craft',
    prompt: 'We have world-class craft or original stories, but decisions stay inside closed circles.',
    signalTag: 'Discovery Asymmetry',
    emergentRole: 'You are holding Unindexed Ecosystem Capacity',
    whereYouSit:
      'Outside metropolitan referral rings, your capability is invisible to studios and commissioners who are simultaneously reporting chronic shortages.',
    upstreamDependsOn: ['Commissioning briefs & slate mandates', 'Verifiable pipeline & rights provenance'],
    downstreamImpacts: ['Regional creative economies', 'Originality & cultural depth of released slates'],
    invisibleDependency:
      'Gatekeepers retreat to personal WhatsApp circles because no neutral, verifiable credentialing or pre-cleared IP registry exists.',
    overlookedOpportunity:
      'Open credentialing sandboxes and permissioned IP registries connect regional talent and books directly to active development desks.',
    syncShift: '94% reduction in discovery latency; 68% faster contracting.',
    connectedNodeIds: ['ip', 'talent', 'sectors', 'creators'],
    accent: '#38BDF8',
  },
  {
    id: 'cascade-crunch',
    prompt: 'One upstream delay keeps compressing our schedule, forcing impossible overtime.',
    signalTag: 'Cascade Shock Wave',
    emergentRole: 'You are absorbing Downstream Schedule Compression',
    whereYouSit:
      'You sit at the receiving end of uncommunicated script changes, late turnovers, or missing set logs—absorbing risk created days earlier.',
    upstreamDependsOn: ['On-set call sheets & script lock', 'Permit & talent availability telemetry'],
    downstreamImpacts: ['Finishing quality & master QC', 'Release window & marketing commitments'],
    invisibleDependency:
      '27 disconnected production tools mean a 3-hour set delay never triggers an automated warning or signed change order for post and VFX.',
    overlookedOpportunity:
      'Live critical-path telemetry and mandatory turnover checklists protect finishing windows before overtime compounds.',
    syncShift: 'Eliminates 3–5 days of idle downtime per block; -18% budget variance.',
    connectedNodeIds: ['production', 'talent', 'sectors', 'governance'],
    accent: '#F43F5E',
  },
  {
    id: 'audience-lock',
    prompt: 'Our work resonated deeply with audiences, yet we cannot see the data or reach screens.',
    signalTag: 'Distribution & Data Blindness',
    emergentRole: 'You are separated from Your Own Audience Signal',
    whereYouSit:
      'Platforms and multiplex algorithms mediate who discovers your work and keep behavioral telemetry locked behind closed walls.',
    upstreamDependsOn: ['Multiplex & algorithmic slot allocation', 'Localized marketing & community pooling'],
    downstreamImpacts: ['Ability to finance your next project', 'Long-term community sustainability'],
    invisibleDependency:
      '85%+ of screens default to franchise tentpoles while indie and regional communities have no way to signal pre-committed demand.',
    overlookedOpportunity:
      'Community pre-commitment demand pooling turns empty midweek screen inventory into guaranteed, profitable exhibition.',
    syncShift: 'Neutral telemetry corridors & community-backed screen unlocks.',
    connectedNodeIds: ['audiences', 'exhibition', 'marketing', 'commerce'],
    accent: '#2DD4BF',
  },
  {
    id: 'royalty-leak',
    prompt: 'Our music or IP is airing across platforms, yet royalties vanish before reaching us.',
    signalTag: 'Metadata & Rights Leakage',
    emergentRole: 'You are losing Value at the Attribution Handoff',
    whereYouSit:
      'Your creative work travels through broadcast and streaming pipes without durable machine-readable identity attached.',
    upstreamDependsOn: ['First-recording split sheets', 'Broadcast traffic & QC delivery gates'],
    downstreamImpacts: ['Recurring creator income', 'Speed of global sync & adaptation licensing'],
    invisibleDependency:
      '74% of broadcast music cues carry missing or misspelled ISRC/ISAN/IPI tags, stranding 40%+ of royalties in black-box pools.',
    overlookedOpportunity:
      'Automated cue-sheet validation at delivery gates and pre-cleared split templates turn lost royalties into predictable liquidity.',
    syncShift: 'Sync licensing cut from 8 weeks to 72 hours; audit-proof tracking.',
    connectedNodeIds: ['ip', 'rights', 'commerce', 'exhibition'],
    accent: '#8B5CF6',
  },
  {
    id: 'capital-blindness',
    prompt: 'We want to back original projects, yet every slate carries opaque risk and erratic recoupment.',
    signalTag: 'Underwriting Opacity',
    emergentRole: 'You are underwriting Without Comparable Ecosystem Telemetry',
    whereYouSit:
      'Capital only flows toward problems described clearly enough to be underwritten—leaving original regional slates starved while franchises repeat.',
    upstreamDependsOn: ['Standardized budget cost codes', 'Audited audience & demand benchmarks'],
    downstreamImpacts: ['Greenlight diversity', 'Production cash-flow stability'],
    invisibleDependency:
      'Non-standard deal structures and guarded platform viewership numbers force financiers into defensive sequel formulas.',
    overlookedOpportunity:
      'Modular pre-production audience testing and pre-formalized recoupment waterfalls de-risk original slates.',
    syncShift: 'Financial close expedited from 120 days to 24 days.',
    connectedNodeIds: ['finance', 'sectors', 'ip', 'commerce'],
    accent: '#10B981',
  },
  {
    id: 'platform-serfdom',
    prompt: 'We built an audience directly, yet one algorithm shift can cut our reach and revenue overnight.',
    signalTag: 'Platform Dependency',
    emergentRole: 'You are creating Value Behind a Closed Platform Wall',
    whereYouSit:
      'Your community relationship lives inside centralized recommendation feeds rather than a portable ledger you actually hold.',
    upstreamDependsOn: ['Algorithmic feed rules', 'Brand-creator licensing clarity'],
    downstreamImpacts: ['Creator burnout & output pressure', 'Cross-media IP adaptation'],
    invisibleDependency:
      'Platforms monetize your engagement while retaining audience ownership and shifting take-rates unilaterally.',
    overlookedOpportunity:
      'Sovereign audience relationship ledgers and pre-cleared brand governance protocols protect creator autonomy.',
    syncShift: '92% fewer brand-creator disputes; portable community equity.',
    connectedNodeIds: ['creators', 'audiences', 'marketing', 'commerce'],
    accent: '#38BDF8',
  },
  {
    id: 'permit-gridlock',
    prompt: 'Every shoot or cross-state release stalls on overlapping permits, subsidies, and compliance.',
    signalTag: 'Regulatory & Policy Friction',
    emergentRole: 'You are navigating Unharmonized Jurisdictional Boundaries',
    whereYouSit:
      'Municipal, heritage, traffic, censor, and tax-rebate rules operate in separate silos—delaying shoots and freezing capital for 18 months.',
    upstreamDependsOn: ['State film commissions & municipal desks', 'Pre-vetted compliance packs'],
    downstreamImpacts: ['Shoot schedule certainty', 'Cross-territory co-production viability'],
    invisibleDependency:
      'A single 3-block exterior shoot requires 7 separate approvals with no shared status or single-window coordination.',
    overlookedOpportunity:
      'Single-window municipal permit bridges and pre-vetted subsidy packs compress rebate recovery from 18 months to 90 days.',
    syncShift: 'Subsidy recovery 18 months → 90 days; zero last-minute permit halts.',
    connectedNodeIds: ['governance', 'production', 'finance', 'sectors'],
    accent: '#F59E0B',
  },
];

export interface RippleScenario {
  id: string;
  title: string;
  trigger: string;
  nodes: {
    id: string;
    label: string;
    fragmentedEffect: string;
    synchronizedEffect: string;
  }[];
  summaryMetric: string;
}

export const RIPPLE_SCENARIOS: RippleScenario[] = [
  {
    id: 'set-delay',
    title: 'A 3-Hour On-Set Delay',
    trigger: 'Lead talent arrives 3 hours late to an exterior location.',
    summaryMetric: '4-day shoot overrun & 40% post crunch → Contained within same schedule block',
    nodes: [
      {
        id: 'r1',
        label: 'Location & Permits',
        fragmentedEffect: 'Daylight window missed; heritage permit expires without extension.',
        synchronizedEffect: 'Early-warning alert auto-flags backup interior cover set.',
      },
      {
        id: 'r2',
        label: 'Crew & Equipment',
        fragmentedEffect: 'Turnaround rules violated; 4 extra shoot days & rental penalties triggered.',
        synchronizedEffect: 'Call times rebalance dynamically; zero unbudgeted overtime.',
      },
      {
        id: 'r3',
        label: 'Editorial & VFX',
        fragmentedEffect: 'Finishing window compressed by 40%; artists forced into 24-hour crunch.',
        synchronizedEffect: 'Pre-cleared turnover gates preserve post schedule integrity.',
      },
      {
        id: 'r4',
        label: 'Platform & Release',
        fragmentedEffect: 'Delivery missed; marketing flight wasted and contractual fine triggered.',
        synchronizedEffect: 'Master arrives on schedule; release window holds.',
      },
    ],
  },
  {
    id: 'missing-cue',
    title: 'One Missing Cue Identifier',
    trigger: 'Final broadcast master ships without verified composer/lyricist ISRC & IPI tags.',
    summaryMetric: '40%+ royalties stranded & 8-week sync delays → 72-hour automated clearance',
    nodes: [
      {
        id: 'r1',
        label: 'Delivery QC Gate',
        fragmentedEffect: 'Master accepted with incomplete paper cue sheet.',
        synchronizedEffect: 'Automated cue-sheet validator catches missing IDs before air.',
      },
      {
        id: 'r2',
        label: 'Broadcaster / OTT',
        fragmentedEffect: '12,000 broadcast hours logged with unassigned music credits.',
        synchronizedEffect: 'Fingerprinting engine matches verified split ledger automatically.',
      },
      {
        id: 'r3',
        label: 'Collecting Society',
        fragmentedEffect: 'Royalties sit unclaimed in black-box suspense accounts for years.',
        synchronizedEffect: 'Direct PRO payout bridge routes micro-royalties cleanly.',
      },
      {
        id: 'r4',
        label: 'Composer & Lyricist',
        fragmentedEffect: 'Zero visibility; forced into informal disputes or lost income.',
        synchronizedEffect: 'Transparent, recurring royalty statements arrive on cycle.',
      },
    ],
  },
  {
    id: 'trapped-invoice',
    title: 'An Inbox-Trapped Invoice',
    trigger: 'Technical wrap completes, but invoice approval sits across 4 disconnected parties.',
    summaryMetric: '90–120 day payment freeze → <14 day milestone escrow release',
    nodes: [
      {
        id: 'r1',
        label: 'Technical Crew / Vendor',
        fragmentedEffect: 'Submits PDF invoice with no shared status or due date.',
        synchronizedEffect: 'Signed wrap log triggers instant milestone verification.',
      },
      {
        id: 'r2',
        label: 'Production Accounts',
        fragmentedEffect: 'Waits silently on mismatched cost codes and verbal approvals.',
        synchronizedEffect: 'Unified cost-code dictionary validates within 24 hours.',
      },
      {
        id: 'r3',
        label: 'Studio / Financier',
        fragmentedEffect: 'Holds 20% tranche pending months-long bureaucratic audit.',
        synchronizedEffect: 'Pre-agreed escrow covenant releases tranche automatically.',
      },
      {
        id: 'r4',
        label: 'Next Production Cycle',
        fragmentedEffect: 'Skilled crew leaves industry or pads future rates for risk.',
        synchronizedEffect: '3.8x cash-flow velocity strengthens trust across ecosystem.',
      },
    ],
  },
];

export interface PerspectiveEvent {
  id: string;
  eventTitle: string;
  context: string;
  perspectives: {
    actor: string;
    sees: string;
    misses: string;
    color: string;
  }[];
}

export const PERSPECTIVE_PRISM_EVENT: PerspectiveEvent = {
  id: 'unreleased-indie',
  eventTitle: 'Why an Acclaimed Regional Film Cannot Find Screens',
  context: 'Click each perspective to see how four corners of the same ecosystem interpret the exact same event.',
  perspectives: [
    {
      actor: 'The Filmmaker & Crew',
      sees: 'Festival awards and passionate local audiences, yet multiplexes offer only 3 unpromoted morning slots.',
      misses: 'How fixed VPF costs and exhibitor seat-occupancy risk algorithms actually price out unbacked releases.',
      color: '#F59E0B',
    },
    {
      actor: 'The Exhibitor & Booker',
      sees: 'High risk of empty seats on unfamiliar non-franchise titles when tentpoles guarantee baseline footfall.',
      misses: 'Latent diaspora and micro-community demand that would pre-commit tickets if given a coordination channel.',
      color: '#38BDF8',
    },
    {
      actor: 'The Researcher & Operator',
      sees: 'A structural market-legibility failure—not a lack of audience interest or artistic quality.',
      misses: 'Real-time ticketing commitment data needed to prove viability to booking managers before release week.',
      color: '#2DD4BF',
    },
    {
      actor: 'The Financier & Policy Body',
      sees: 'Low theatrical recoupment on regional indies, reinforcing reluctance to underwrite original non-metro slates.',
      misses: 'That community demand-pooling + flexible VPF tiers can de-risk exhibition before a single showtime locks.',
      color: '#10B981',
    },
  ],
};
