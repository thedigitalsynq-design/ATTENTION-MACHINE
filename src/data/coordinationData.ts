export interface CoordinationMatch {
  id: string;
  needSide: string;
  needDescription: string;
  providerSide: string;
  providerDescription: string;
  gap: string;
  proposedMechanism: string;
  indicatorToTrack: string;
}

export const NEED_CAPABILITY_MATRIX: CoordinationMatch[] = [
  {
    id: 'match-1',
    needSide: 'VFX, Post & Production Teams',
    needDescription: 'Timely access to reliable, pipeline-ready specialists during peak schedules.',
    providerSide: 'Regional & Independent Craft Specialists',
    providerDescription: 'Experienced technicians and artists working outside primary metro networks.',
    gap: 'Heavy reliance on personal referral circles makes remote capability hard to evaluate quickly.',
    proposedMechanism: 'Practical format-based skill briefs paired with clear remote specs and written terms.',
    indicatorToTrack: 'Time-to-shortlist and post-booking rework rates.',
  },
  {
    id: 'match-2',
    needSide: 'Freelance Crew & Small Vendors',
    needDescription: 'Predictable payment timelines and transparent invoice status.',
    providerSide: 'Payroll, Accounting & Escrow Partners',
    providerDescription: 'Financial rails capable of tracking approvals and scheduled disbursements.',
    gap: 'Submission, approval, invoicing, and payment often sit across disconnected inboxes.',
    proposedMechanism: 'Shared status tracker with one named owner per step, plus escrow exploration where viable.',
    indicatorToTrack: 'Median days from verified wrap to cleared payment.',
  },
  {
    id: 'match-3',
    needSide: 'Development Desks & Producers',
    needDescription: 'Original, culturally specific stories with clear rights status.',
    providerSide: 'Regional Authors, Playwrights & Originators',
    providerDescription: 'Published works and original concepts rarely visible to external buyers.',
    gap: 'Fragmented contact info and outdated rights availability slow early exploration.',
    proposedMechanism: 'Permissioned adaptation catalog showing verified contacts and option status.',
    indicatorToTrack: 'Duration from initial discovery to clean option review.',
  },
  {
    id: 'match-4',
    needSide: 'Independent & Regional Filmmakers',
    needDescription: 'Viable theatrical screening opportunities beyond high-risk wide launches.',
    providerSide: 'Exhibitors & Community Organizers',
    providerDescription: 'Off-peak screen slots and local audiences interested in curated screenings.',
    gap: 'No simple link connects advance local interest to booking decisions.',
    proposedMechanism: 'Pre-commitment screening pools paired with transparent ticketing links.',
    indicatorToTrack: 'Seat occupancy and exhibitor net return on committed slots.',
  },
  {
    id: 'match-5',
    needSide: 'Composers, Lyricists & Publishers',
    needDescription: 'Reliable credit attribution and clearer visibility into secondary usage.',
    providerSide: 'Delivery QC Teams & Collecting Societies',
    providerDescription: 'Existing global identifier systems and royalty distribution rails.',
    gap: 'Incomplete cue sheets and late split sheets create avoidable reconciliation backlogs.',
    proposedMechanism: 'Early split sheets plus straightforward identifier checks before delivery.',
    indicatorToTrack: 'Cue-sheet completeness at broadcast/streaming handoff.',
  },
];

export interface ProtocolDomain {
  id: string;
  domain: string;
  purpose: string;
  proposedMechanisms: string[];
  targetIndicator: string;
}

export const SYNCHRONIZATION_DOMAINS: ProtocolDomain[] = [
  {
    id: 'discovery',
    domain: '01 · Discovery & Matching',
    purpose: 'Make relevant capabilities, facilities, and rights status easier to locate beyond closed circles.',
    proposedMechanisms: [
      'Comparable capability & spec indexing',
      'Direct contact routing without unnecessary layers',
      'Context-aware matching by technical readiness',
    ],
    targetIndicator: 'Search & shortlisting lead time',
  },
  {
    id: 'trust',
    domain: '02 · Trust & Verification',
    purpose: 'Lower counterparty uncertainty before deals stall or turn defensive.',
    proposedMechanisms: [
      'Plain-language deal memos with explicit boundaries',
      'Referenceable completion records (opt-in)',
      'Named escalation contacts agreed upfront',
    ],
    targetIndicator: 'Rate of unresolved pre-shoot disputes',
  },
  {
    id: 'capital',
    domain: '03 · Cash-Flow Predictability',
    purpose: 'Reduce avoidable working-capital delays across productions and suppliers.',
    proposedMechanisms: [
      'Clear payment windows tied to deliverable sign-offs',
      'Unified cost-code dictionaries agreed pre-shoot',
      'Optional milestone escrow with partner institutions',
    ],
    targetIndicator: 'Median invoice-to-payment days',
  },
  {
    id: 'ip-rights',
    domain: '04 · Rights & Metadata Clarity',
    purpose: 'Keep ownership, split agreements, and usage terms intact as works travel.',
    proposedMechanisms: [
      'Early provenance & split-sheet logs',
      'Explicit AI/digital-likeness usage riders',
      'Cue-sheet completeness checks at delivery QC',
    ],
    targetIndicator: 'Share of complete attribution records',
  },
  {
    id: 'distribution',
    domain: '05 · Release & Windowing',
    purpose: 'Align delivery, localization, publicity, and exhibition calendars.',
    proposedMechanisms: [
      'Backward release-readiness checklists',
      'Parallel localization handoff scheduling',
      'Community demand-pooling for off-peak slots',
    ],
    targetIndicator: 'On-time delivery vs. showtime lock',
  },
  {
    id: 'production',
    domain: '06 · Production Handoffs',
    purpose: 'Keep small on-set adjustments from turning into uncosted post crises.',
    proposedMechanisms: [
      'Mandatory department handoff fields at wrap',
      'Written change-impact notes for post-lock shifts',
      'Shared soft-hold vs. hard-hold calendar rules',
    ],
    targetIndicator: 'Count of late uncosted scope changes',
  },
  {
    id: 'telemetry',
    domain: '07 · Shared Reporting',
    purpose: 'Improve commercial legibility while respecting confidentiality boundaries.',
    proposedMechanisms: [
      'Consistent revenue-reporting summary templates',
      'Aggregated, privacy-preserving benchmarks (future)',
      'Clear separation of gross receipts, fees & reserves',
    ],
    targetIndicator: 'Time to reconcile partner statements',
  },
  {
    id: 'regulatory',
    domain: '08 · Permits & Regional Bridges',
    purpose: 'Help productions navigate overlapping municipal, state, and rebate rules.',
    proposedMechanisms: [
      'Publicly maintained permit-requirement packs',
      'Pre-submission rebate documentation checklists',
      'Co-production expectation guides by region',
    ],
    targetIndicator: 'Permit & audit turnaround elapsed time',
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
    role: 'Originator / Writer',
    receives: 'Clear brief & development scope',
    handsOff: 'Dated draft, provenance log & split terms',
    commonBreak: 'Conflicting notes from multiple parties; unpaid revisions; unclear credit rules.',
    stewardshipRule: 'Name one notes owner, agree revision rounds, and log provenance early.',
  },
  {
    role: 'Producer / Line Producer',
    receives: 'Approved draft & financing assumptions',
    handsOff: 'Realistic schedule, cost codes & vendor terms',
    commonBreak: 'Shooting begins before permits or specs stabilize; informal chat updates.',
    stewardshipRule: 'Review dependencies at each gate and attach cost/time checks to changes.',
  },
  {
    role: 'Department Heads & Crew',
    receives: 'Call sheet, safety pack & written rate/pay date',
    handsOff: 'Media, camera/sound logs & signed wrap sheets',
    commonBreak: 'Verbal booking shifts risk to workers; delayed payouts; missing set logs.',
    stewardshipRule: 'Confirm written scope/pay window before booking and require wrap fields.',
  },
  {
    role: 'Post, Sound & VFX',
    receives: 'Approved turnover, tracking data & color refs',
    handsOff: 'QC-checked masters, cue sheets & stems',
    commonBreak: 'Late picture changes without schedule relief; specs delivered after mix starts.',
    stewardshipRule: 'Attach delivery targets to the first brief; log post-lock changes in writing.',
  },
  {
    role: 'Distributor / Exhibitor',
    receives: 'Final master, localizations & cleared rights',
    handsOff: 'Consistent performance statements & settlements',
    commonBreak: 'Delayed settlement cycles; inconsistent formats; late release-date communication.',
    stewardshipRule: 'Align delivery deadlines with ticketing locks and use agreed statement templates.',
  },
];
