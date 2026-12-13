export interface CoordinationMatch {
  id: string;
  needSide: string;
  needDescription: string;
  providerSide: string;
  providerDescription: string;
  gap: string;
  collaborationMechanism: string;
  outcome: string;
}

export const NEED_CAPABILITY_MATRIX: CoordinationMatch[] = [
  {
    id: 'match-1',
    needSide: 'VFX & Animation Studios',
    needDescription: 'Chronic 90+ day vacancies for senior lighting, compositing, and pipeline artists.',
    providerSide: 'Regional & Tier-2/3 Craft Artisans',
    providerDescription: 'Experienced 3D, VFX, and animation specialists outside metro referral rings.',
    gap: 'No trusted credentialing registry; hiring relies on closed metro WhatsApp circles.',
    collaborationMechanism: 'Open pipeline credentialing sandbox + blind objective audition parsing + remote contract templates.',
    outcome: '68% faster talent contracting; 94% reduction in discovery search latency.',
  },
  {
    id: 'match-2',
    needSide: 'Freelance Crew & Boutique Vendors',
    needDescription: 'Predictable 14-day payment cycles and clear invoice approval visibility.',
    providerSide: 'Fintech Escrow Rails & Completion Bonders',
    providerDescription: 'Programmable milestone disbursement and auditable deliverable verification.',
    gap: 'Submission, approval, invoicing, and payment sit in 4 disconnected inboxes with no shared status.',
    collaborationMechanism: 'Milestone-linked digital escrow tied to signed technical wrap and unified cost-code trackers.',
    outcome: '3.8x cash-flow velocity; eliminates 90–120 day working capital freezes.',
  },
  {
    id: 'match-3',
    needSide: 'Development Desks & Streaming Commissioners',
    needDescription: 'Authentic, culturally rooted original stories beyond recycled franchise sequels.',
    providerSide: 'Regional Authors & Independent IP Originators',
    providerDescription: 'Hundreds of award-winning regional books, plays, and original scripts.',
    gap: 'Fragmented rights metadata, unclear chain-of-title, and zero searchable option availability.',
    collaborationMechanism: 'Permissioned IP adaptation registry with verified provenance, expiry dates, and pre-cleared option paths.',
    outcome: '45% faster greenlight-to-principal photography cycle.',
  },
  {
    id: 'match-4',
    needSide: 'Independent & Regional Filmmakers',
    needDescription: 'Theatrical screen access beyond 3 unpromoted morning shows.',
    providerSide: 'Multiplexes & Diaspora / Micro-Communities',
    providerDescription: 'Empty midweek/morning screen inventory + audiences seeking cultural community screenings.',
    gap: 'High fixed VPF costs and zero pre-commitment demand data to de-risk exhibitor booking.',
    collaborationMechanism: 'Community pre-commitment demand-pooling guaranteeing seat thresholds + flexible VPF tiers.',
    outcome: 'Converts dead screen inventory into profitable community exhibition.',
  },
  {
    id: 'match-5',
    needSide: 'Lyricists, Composers & Publishers',
    needDescription: 'Accurate collection of broadcast and streaming performance royalties.',
    providerSide: 'Collecting Societies (IPRS/PROs) & Audio Fingerprinting',
    providerDescription: 'Royalty distribution rails and automated broadcast detection.',
    gap: '74% of broadcast music cues lack valid ISRC/ISAN/IPI attribution at delivery.',
    collaborationMechanism: 'Automated cue-sheet validator at QC gates + direct PRO payout bridges.',
    outcome: 'Cuts sync licensing from 8 weeks to 72 hours; recovers 40%+ lost royalties.',
  },
];

export interface ProtocolDomain {
  id: string;
  domain: string;
  purpose: string;
  protocols: string[];
  benchmark: string;
}

export const SYNCHRONIZATION_DOMAINS: ProtocolDomain[] = [
  {
    id: 'discovery',
    domain: '01 · Discovery & Matching',
    purpose: 'Find the right people, IP, capabilities, and audiences without closed-network friction.',
    protocols: [
      'Multi-stakeholder asset & capability indexing',
      'Direct bilateral signal routing',
      'Context-aware node matching by execution compatibility',
    ],
    benchmark: '94% reduction in discovery search latency',
  },
  {
    id: 'trust',
    domain: '02 · Trust & Verification',
    purpose: 'Establish counterparty confidence before term sheets stall or litigation begins.',
    protocols: [
      'Institutional verification & escrowed deliverable gates',
      'Operational trust scorecards from verified completions',
      'Neutral tripartite governance covenants',
    ],
    benchmark: '100% counterparty compliance without litigation',
  },
  {
    id: 'capital',
    domain: '03 · Capital & Cash-Flow Velocity',
    purpose: 'Unjam working capital across debt, equity, producers, and daily crew.',
    protocols: [
      'Milestone-triggered conditional liquidity architecture',
      'Pre-formalized mathematical recoupment waterfalls',
      'Dynamic settlement bridges linking receipts to suppliers',
    ],
    benchmark: 'Cash-flow velocity increased by 3.8x; financial close 120d → 24d',
  },
  {
    id: 'ip-rights',
    domain: '04 · IP, Rights & Royalties',
    purpose: 'Eliminate chain-of-title ambiguity, AI training disputes, and lost royalties.',
    protocols: [
      'Immutable chain-of-title verification consensus',
      'Modularized multi-window licensing & AI provenance warranties',
      'Automated broadcast & streaming royalty reconciliation',
    ],
    benchmark: 'Sync licensing turnaround cut from 8 weeks to 72 hours',
  },
  {
    id: 'distribution',
    domain: '05 · Distribution & Windowing',
    purpose: 'Synchronize theatrical holdbacks, localization, and cross-platform audience funnels.',
    protocols: [
      'Dynamic holdback adjustment based on week-one velocity',
      'Synchronized multi-language localization pipelines',
      'Integrated cross-platform audience attribution',
    ],
    benchmark: '100% on-schedule multi-territory day-and-date launches',
  },
  {
    id: 'production',
    domain: '06 · Production & Handoffs',
    purpose: 'Prevent minor on-set friction from cascading into post-production budget blowouts.',
    protocols: [
      'Inter-node operational handoff protocols with readiness triggers',
      'Live critical-path bottleneck monitoring',
      'Cross-departmental SOPs & signed change-order logs',
    ],
    benchmark: '18% reduction in principal photography budget variance',
  },
  {
    id: 'telemetry',
    domain: '07 · Intelligence & Telemetry',
    purpose: 'Turn guarded platform and box-office silos into shared decision confidence.',
    protocols: [
      'Neutral data aggregation corridors preserving confidentiality',
      'Real-time box-office & engagement telemetry synthesis',
      'Standardized cross-node valuation benchmarks',
    ],
    benchmark: '92% decision confidence backed by cross-node data',
  },
  {
    id: 'regulatory',
    domain: '08 · Cross-Territory & Regulatory Bridges',
    purpose: 'Harmonize multi-state permits, tax rebates, and inter-territory co-productions.',
    protocols: [
      'Inter-territory co-production bridge frameworks',
      'Pre-vetted subsidy & tax rebate compliance architectures',
      'Single-window municipal filming permit coordination',
    ],
    benchmark: 'Subsidy audit recovery shortened from 18 months to 90 days',
  },
];

export interface HandoffStep {
  role: string;
  receives: string;
  handsOff: string;
  commonBreak: string;
  stewardshipRule: string;
}

export const HANDOFF_CHAIN: HandoffStep[] = [
  {
    role: 'IP Originator / Writer',
    receives: 'Commissioning brief & development scope',
    handsOff: 'Locked script, provenance log & split sheet',
    commonBreak: 'Conflicting notes from multiple parties; unpaid revisions; unclear credit/option ownership.',
    stewardshipRule: 'Name one accountable notes owner, cap paid revision rounds, and log provenance before expansion.',
  },
  {
    role: 'Producer / Line Producer',
    receives: 'Approved script & financing waterfall',
    handsOff: 'Locked schedule, cost-code dictionary & vendor POs',
    commonBreak: 'Shooting starts before script lock or permits; updates travel via informal WhatsApp chats.',
    stewardshipRule: 'Run one cross-party dependency review at each gate; connect every change order to cost & schedule.',
  },
  {
    role: 'Department Heads & Crew',
    receives: 'Live call sheet, safety pack & written rate/payment terms',
    handsOff: 'Captured media, camera/sound logs & signed wrap sheets',
    commonBreak: 'Short-term verbal hiring shifts risk to workers; 90-day payment delays; missing set logs.',
    stewardshipRule: 'Issue written scope/rate and escrow schedule before booking; require handoff fields at wrap.',
  },
  {
    role: 'Post, Sound & VFX',
    receives: 'Approved picture turnover, color charts & tracking data',
    handsOff: 'QC-certified master deliverables, cue sheets & stems',
    commonBreak: 'Late picture-lock changes without change orders; missing loudness/delivery specs.',
    stewardshipRule: 'Attach format delivery targets to first brief; enforce signed change orders post-turnover.',
  },
  {
    role: 'Distributor / Exhibitor',
    receives: 'Delivery-ready master, localized dubs & cleared chain-of-title',
    handsOff: 'Verified box-office/usage telemetry & milestone settlements',
    commonBreak: 'Opaque viewership data; delayed revenue waterfalls; territorial embargo clashes.',
    stewardshipRule: 'Share neutral performance telemetry and automate settlement triggers from client receipts.',
  },
];
