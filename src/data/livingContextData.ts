export interface LivedSituation {
  id: string;
  prompt: string;
  signalTag: string;
  emergentRole: string;
  whereYouSit: string;
  upstreamDependsOn: string[];
  downstreamImpacts: string[];
  invisibleDependency: string;
  possibleDirection: string;
  connectedNodeIds: string[];
  relatedRoute: string;
  relatedLabel: string;
  accent: string;
}

export const LIVED_SITUATIONS: LivedSituation[] = [
  {
    id: 'delayed-payout',
    prompt: 'My work wrapped weeks ago, and payment is still pending with no clear owner.',
    signalTag: 'Cash-Flow Friction',
    emergentRole: 'Sitting at the Delivery-to-Settlement Boundary',
    whereYouSit:
      'Your work is already complete, yet payment waits on an internal approval chain you cannot see.',
    upstreamDependsOn: ['Distributor/client milestone sign-off', 'Accounting cost-code matching'],
    downstreamImpacts: ['Capacity to take the next booking', 'Small-vendor operating buffer'],
    invisibleDependency:
      'Submission, approval, invoicing, and payment often belong to separate people with no shared status view.',
    possibleDirection:
      'Explicit due dates, one named approval owner, and milestone-linked wrap checklists.',
    connectedNodeIds: ['production', 'talent', 'finance', 'exhibition'],
    relatedRoute: '/problems',
    relatedLabel: 'Inspect Payment Latency Hypothesis',
    accent: '#F59E0B',
  },
  {
    id: 'unseen-craft',
    prompt: 'We hold strong regional craft or original stories, yet decisions stay inside familiar circles.',
    signalTag: 'Discovery Asymmetry',
    emergentRole: 'Holding Unindexed Ecosystem Capacity',
    whereYouSit:
      'Outside major metro referral loops, capable practitioners and stories are difficult for busy teams to verify quickly.',
    upstreamDependsOn: ['Clear commissioning briefs', 'Current rights or pipeline readiness'],
    downstreamImpacts: ['Regional career sustainability', 'Diversity of stories reaching screens'],
    invisibleDependency:
      'Gatekeepers lean on informal contacts because verifying unknown capabilities feels slow and risky.',
    possibleDirection:
      'Small format-based readiness samples and permissioned catalogs with clear contact and rights info.',
    connectedNodeIds: ['ip', 'talent', 'sectors', 'creators'],
    relatedRoute: '/coordination',
    relatedLabel: 'Explore Role Handoffs',
    accent: '#38BDF8',
  },
  {
    id: 'cascade-crunch',
    prompt: 'An upstream delay keeps compressing our schedule and forcing late overtime.',
    signalTag: 'Schedule Compression',
    emergentRole: 'Absorbing Downstream Schedule Risk',
    whereYouSit:
      'Late script tweaks, missing set logs, or shifted shoot dates propagate straight into finishing deadlines.',
    upstreamDependsOn: ['Call sheets & script stability', 'Permit and talent availability'],
    downstreamImpacts: ['Finishing quality & QC', 'Crew fatigue & release timing'],
    invisibleDependency:
      'Separate spreadsheets and verbal updates rarely alert post-production teams until deadlines are tight.',
    possibleDirection:
      'Mandatory turnover checklists and quick written impact checks on post-lock revisions.',
    connectedNodeIds: ['production', 'talent', 'sectors', 'governance'],
    relatedRoute: '/opportunities',
    relatedLabel: 'See Scenario D: Creative Alignment',
    accent: '#FB7185',
  },
  {
    id: 'audience-lock',
    prompt: 'Audiences respond to our work, yet securing screens or reading clear feedback is hard.',
    signalTag: 'Exhibition & Data Gap',
    emergentRole: 'Separated From Audience Signal',
    whereYouSit:
      'Booking decisions and platform feeds mediate who discovers a title and limit visibility into local demand.',
    upstreamDependsOn: ['Screen slot allocation', 'Timely delivery of localized masters'],
    downstreamImpacts: ['Recoupment of current title', 'Ability to back the next original work'],
    invisibleDependency:
      'Exhibitors lack advance local demand signals, while community outreach is disconnected from ticketing.',
    possibleDirection:
      'Pre-committed community screenings in off-peak slots tied to transparent ticket links.',
    connectedNodeIds: ['audiences', 'exhibition', 'marketing', 'commerce'],
    relatedRoute: '/opportunities',
    relatedLabel: 'See Scenario A: Distribution',
    accent: '#2DD4BF',
  },
  {
    id: 'royalty-leak',
    prompt: 'Our music or IP is circulating, yet credit attribution and reporting stay unclear.',
    signalTag: 'Rights & Metadata Gap',
    emergentRole: 'Losing Clarity at the Attribution Handoff',
    whereYouSit:
      'Works move across broadcast and digital channels without complete, reconciled identifiers attached.',
    upstreamDependsOn: ['Early signed split sheets', 'Delivery QC metadata checks'],
    downstreamImpacts: ['Predictable creator income', 'Speed of future licensing clearance'],
    invisibleDependency:
      'Late or inconsistent ISRC/ISAN/IPI entries complicate matching between airplay logs and rights ledgers.',
    possibleDirection:
      'Settle split sheets at recording and verify cue-sheet completeness prior to master handoff.',
    connectedNodeIds: ['ip', 'rights', 'commerce', 'exhibition'],
    relatedRoute: '/opportunities',
    relatedLabel: 'See Scenario C: Revenue Intelligence',
    accent: '#A78BFA',
  },
  {
    id: 'capital-blindness',
    prompt: 'Backing original projects feels harder because risk and reporting vary wildly.',
    signalTag: 'Underwriting Opacity',
    emergentRole: 'Evaluating Without Comparable Baselines',
    whereYouSit:
      'Inconsistent budgets and closed performance reporting make smaller originals harder to compare than franchises.',
    upstreamDependsOn: ['Consistent cost-code definitions', 'Clear recoupment terms'],
    downstreamImpacts: ['Breadth of greenlit slates', 'Cash-flow stability for productions'],
    invisibleDependency:
      'Ambiguous reporting definitions—not merely lack of funds—can block prudent capital from moving.',
    possibleDirection:
      'Agree plain-language waterfall summaries and bounded milestone checkpoints before greenlight.',
    connectedNodeIds: ['finance', 'sectors', 'ip', 'commerce'],
    relatedRoute: '/impact',
    relatedLabel: 'Review Adoption Constraints',
    accent: '#10B981',
  },
  {
    id: 'platform-serfdom',
    prompt: 'Our community grew on one platform, yet sudden feed or payout shifts destabilize reach.',
    signalTag: 'Platform Dependency',
    emergentRole: 'Operating Inside Closed Distribution Rules',
    whereYouSit:
      'Audience access depends heavily on recommendation algorithms whose priorities can change abruptly.',
    upstreamDependsOn: ['Algorithmic ranking rules', 'Brand-creator licensing clarity'],
    downstreamImpacts: ['Creator workload & burnout', 'Cross-medium IP resilience'],
    invisibleDependency:
      'Engagement metrics do not automatically translate into portable audience relationships.',
    possibleDirection:
      'Pair platform reach with direct community lists and clear, repeatable commercial agreements.',
    connectedNodeIds: ['creators', 'audiences', 'marketing', 'commerce'],
    relatedRoute: '/intelligence',
    relatedLabel: 'See Platform Lock-In Loop',
    accent: '#38BDF8',
  },
  {
    id: 'permit-gridlock',
    prompt: 'Shoots or releases stall across overlapping permits, clearances, and rebate steps.',
    signalTag: 'Regulatory Friction',
    emergentRole: 'Navigating Separate Jurisdictional Desks',
    whereYouSit:
      'Local permissions, certifications, and rebate paperwork follow independent timelines with little shared visibility.',
    upstreamDependsOn: ['Municipal & film-commission rules', 'Complete compliance documentation'],
    downstreamImpacts: ['Shoot schedule certainty', 'Working-capital lockup awaiting rebates'],
    invisibleDependency:
      'Small missing documents restart approval clocks when no single checklist covers every authority.',
    possibleDirection:
      'Locally maintained permit packs and pre-submission compliance reviews with regional guides.',
    connectedNodeIds: ['governance', 'production', 'finance', 'sectors'],
    relatedRoute: '/coordination',
    relatedLabel: 'View Governance Corridor',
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
  summaryNote: string;
  caveat: string;
}

export const RIPPLE_SCENARIOS: RippleScenario[] = [
  {
    id: 'set-delay',
    title: 'An Exterior Shoot Delay',
    trigger: 'Illustrative trigger: Key talent or gear arrives several hours late to a daylight location.',
    summaryNote: 'Uncoordinated reaction compounds downstream; shared early alerts help teams adjust cover options.',
    caveat: 'Actual impact depends on weather, backup location availability, and union turnaround rules.',
    nodes: [
      {
        id: 'r1',
        label: 'Location & Permits',
        fragmentedEffect: 'Daylight slot slips; permit window may expire before rescheduling is clear.',
        synchronizedEffect: 'Early notice prompts prompt check of cover set or permit extension.',
      },
      {
        id: 'r2',
        label: 'Crew & Rentals',
        fragmentedEffect: 'Overtime or extra rental days accumulate before schedules update.',
        synchronizedEffect: 'Affected leads review turnaround impact before next-day call sheet locks.',
      },
      {
        id: 'r3',
        label: 'Post & VFX',
        fragmentedEffect: 'Added shoot days eat into finishing time with no written adjustment.',
        synchronizedEffect: 'Updated turnover dates reach post early so priorities can be rebalanced.',
      },
      {
        id: 'r4',
        label: 'Release Window',
        fragmentedEffect: 'Delivery slips raise stress across marketing and exhibition booking.',
        synchronizedEffect: 'Deliberate tradeoff chosen early—protecting key scenes and delivery clarity.',
      },
    ],
  },
  {
    id: 'missing-cue',
    title: 'Incomplete Music Metadata',
    trigger: 'Illustrative trigger: Broadcast master ships with missing or misspelled composer/lyricist IDs.',
    summaryNote: 'Fixing attribution prior to air reduces downstream tracking friction across partners.',
    caveat: 'Clean metadata supports accurate matching; it cannot resolve disputed contract shares.',
    nodes: [
      {
        id: 'r1',
        label: 'Delivery QC',
        fragmentedEffect: 'Incomplete paper cue sheet passes unnoticed during release rush.',
        synchronizedEffect: 'Simple checklist flags blank identifiers before master sign-off.',
      },
      {
        id: 'r2',
        label: 'Broadcaster / OTT',
        fragmentedEffect: 'Airplay logs record ambiguous or unassigned music credits.',
        synchronizedEffect: 'Consistent identifiers match logs cleanly against rights records.',
      },
      {
        id: 'r3',
        label: 'Rights Society',
        fragmentedEffect: 'Unmatched payouts sit in holding queues awaiting manual inquiry.',
        synchronizedEffect: 'Fewer clerical exceptions delay reconciliation.',
      },
      {
        id: 'r4',
        label: 'Creators & Publishers',
        fragmentedEffect: 'Delayed visibility sparks confusion over whether airplay occurred.',
        synchronizedEffect: 'Clearer statements distinguish verified payouts from contract terms.',
      },
    ],
  },
  {
    id: 'trapped-invoice',
    title: 'An Unowned Invoice Handoff',
    trigger: 'Illustrative trigger: Work wraps, yet invoice approval moves across multiple silent inboxes.',
    summaryNote: 'Named owners and visible aging turn opaque waiting into actionable status.',
    caveat: 'Visibility improves clarity, though underlying cash availability still governs final payout.',
    nodes: [
      {
        id: 'r1',
        label: 'Crew / Vendor',
        fragmentedEffect: 'Submits invoice without knowing who approves next or when payment runs.',
        synchronizedEffect: 'Receives checklist confirmation tied to signed wrap log.',
      },
      {
        id: 'r2',
        label: 'Production Accounts',
        fragmentedEffect: 'Pauses silently on mismatched cost code or missing PO reference.',
        synchronizedEffect: 'Flags specific missing field immediately instead of letting it age.',
      },
      {
        id: 'r3',
        label: 'Studio / Payer',
        fragmentedEffect: 'Final tranche awaits multi-department sign-off without deadline.',
        synchronizedEffect: 'Follows agreed payment calendar or partner escrow trigger where adopted.',
      },
      {
        id: 'r4',
        label: 'Working Trust',
        fragmentedEffect: 'Freelancers pad future quotes or hesitate to return on future shoots.',
        synchronizedEffect: 'Predictable communication lowers friction across repeat collaborations.',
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
  eventTitle: 'Why an Acclaimed Regional Film Struggles to Secure Screens',
  context:
    'Illustrative example: Select each perspective to see how four participants experience different parts of the same release.',
  perspectives: [
    {
      actor: 'Filmmaker & Crew',
      sees: 'Strong festival response and enthusiastic niche viewers, yet limited showtime offers.',
      misses: 'How fixed projection costs and opening-day occupancy targets shape booking risk.',
      color: '#F59E0B',
    },
    {
      actor: 'Exhibitor & Booker',
      sees: 'Uncertain seat demand for an unfamiliar title compared with predictable franchise releases.',
      misses: 'Local film clubs or diaspora audiences who might commit early if offered a clear booking link.',
      color: '#38BDF8',
    },
    {
      actor: 'Analyst / Operator',
      sees: 'An information and coordination gap between latent interest and booking confidence.',
      misses: 'Verified city-level ticket commitments needed before generalizing demand.',
      color: '#2DD4BF',
    },
    {
      actor: 'Financier / Public Body',
      sees: 'Weak historical recoupment on smaller theatrical runs, encouraging caution on new originals.',
      misses: 'Whether staged community releases or off-peak partnerships could test viability at lower risk.',
      color: '#10B981',
    },
  ],
};
