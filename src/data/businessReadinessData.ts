export interface PilotWedge {
  id: string;
  label: string;
  shortLabel: string;
  targetBuyer: string;
  endUsers: string;
  triggerEvent: string;
  whyStartHere: string;
  baselineNeeded: string;
  pilotScope: string;
  successGate: string;
  killOrPivotGate: string;
  legalPrereq: string;
}

export const PILOT_WEDGES: PilotWedge[] = [
  {
    id: 'cuesheet-qc',
    label: 'Music Cue-Sheet & Split-Sheet Pre-Delivery QC',
    shortLabel: 'Cue-Sheet QC',
    targetBuyer: 'Independent music labels, film producers, or post-production supervisors',
    endUsers: 'Composers, lyricists, music supervisors, and delivery coordinators',
    triggerEvent: 'Final master preparation ahead of broadcast, theatrical, or streaming handoff',
    whyStartHere:
      'Narrow, verifiable scope using existing global identifiers (ISRC, ISAN, IPI). Does not require sensitive financial disclosure or platform API access to test.',
    baselineNeeded:
      'Count of cues missing complete creator IDs or signed split sheets on 3–5 prior deliveries from willing partners.',
    pilotScope:
      'Apply one standardized split-sheet and cue-sheet readiness checklist across 3–5 upcoming releases before master sign-off.',
    successGate:
      'Materially higher share of complete attribution packets at delivery AND at least half of participating teams request reuse on their next project.',
    killOrPivotGate:
      'If teams skip the checklist under release-week pressure or report zero downstream reconciliation benefit, simplify or pivot wedge.',
    legalPrereq:
      'Disclaimer confirming checklist is administrative prep—not legal clearance or formal collecting-society filing.',
  },
  {
    id: 'payment-wrap',
    label: 'Production Wrap & Invoice-Status Handoff',
    shortLabel: 'Payment & Wrap',
    targetBuyer: 'Line producers, production houses, or regional producers’ associations',
    endUsers: 'Accounts teams, department heads, freelance crew, and boutique vendors',
    triggerEvent: 'Project wrap through final crew/vendor settlement window',
    whyStartHere:
      'Acute, widely felt operational pain where even basic visibility (named owner, explicit due date, missing-field flag) may reduce confusion without holding funds.',
    baselineNeeded:
      'De-identified elapsed days from invoice submission to clearance and count of status-chasing inquiries on prior comparable shoots.',
    pilotScope:
      'Test a shared written engagement memo + invoice-status log (no custody of money) across 3–5 independent shoots in one regional hub.',
    successGate:
      'Clear reduction in stalled invoices caused by missing paperwork, positive crew clarity feedback, and voluntary sponsor renewal.',
    killOrPivotGate:
      'If producers refuse participation due to cash-flow sensitivity or payments remain driven purely by unpaid upstream tranches, move to association/escrow partner angle.',
    legalPrereq:
      'Strict confidentiality boundaries, non-custodial disclosure (no money held), and counsel-reviewed template language.',
  },
  {
    id: 'offpeak-screenings',
    label: 'Off-Peak Community Screening Coordination',
    shortLabel: 'Screenings',
    targetBuyer: 'Independent distributors, festival programmers, or cultural exhibitors',
    endUsers: 'Local film clubs, diaspora groups, campus organizers, and venue bookers',
    triggerEvent: 'Post-festival release window for a regional or independent title',
    whyStartHere:
      'Direct commercial test with clear unit economics: does organized pre-commitment reliably clear a venue’s minimum threshold?',
    baselineNeeded:
      'Historical attendance and marketing spend on unassisted off-peak slots for comparable non-franchise titles.',
    pilotScope:
      'Coordinate 3–5 pre-committed off-peak screenings tied to transparent third-party ticketing links (zero ticket custody).',
    successGate:
      'Screenings consistently clear agreed exhibitor break-even thresholds net of organizing time and marketing cost.',
    killOrPivotGate:
      'If organizing overhead exceeds ticket margin or repeat venues decline follow-on bookings, discontinue manual screening coordination.',
    legalPrereq:
      'Clear agreement confirming third-party ticketing handles payments/refunds, plus public-exhibition certification confirmation.',
  },
];

export interface RevenueHypothesis {
  id: string;
  model: string;
  whoPays: string;
  valueLink: string;
  neutralityRisk: string;
  mitigation: string;
}

export const REVENUE_HYPOTHESES: RevenueHypothesis[] = [
  {
    id: 'per-project',
    model: 'Flat Per-Project Coordination Pack',
    whoPays: 'Production company or distributor (never individual crew)',
    valueLink: 'Simple predictable fee tied to prep checklists, readiness templates, and handoff tracking.',
    neutralityRisk: 'Producer may hesitate to fund tools that surface internal approval delays.',
    mitigation: 'Frame around avoided rework and smoother completion—keep optional external escalation independent.',
  },
  {
    id: 'institutional',
    model: 'Association / Film Commission License',
    whoPays: 'Guilds, trade bodies, cultural funds, or regional film commissions',
    valueLink: 'Annual license supporting standardized checklists, permit guides, and anonymized cohort learning.',
    neutralityRisk: 'Institutional politics can bias which sectors or languages receive priority.',
    mitigation: 'Publish funding sources, scope boundaries, and non-representation rules openly.',
  },
  {
    id: 'partner-rails',
    model: 'Transparent Integration / Partner Fee (Later Stage)',
    whoPays: 'Independent payroll, escrow, QC, or insurance partners if integrated',
    valueLink: 'Referral or connector fee when parties voluntarily adopt vetted execution rails.',
    neutralityRisk: 'Kickback incentives could distort recommendations away from participant interests.',
    mitigation: 'Disclose every partner fee clearly and keep alternative non-partner options listed side-by-side.',
  },
];

export const STAKEHOLDER_INCENTIVES = [
  {
    party: 'Producers & Line Producers',
    whyYes: 'Fewer surprise rework bills, cleaner wrap documentation, faster delivery sign-offs.',
    whyNo: 'Fear of extra paperwork or exposing internal cash-flow delays during tight shoots.',
    mitigation: 'Keep initial pilot lightweight (one checklist or log) with private project-level visibility.',
  },
  {
    party: 'Crew, Composers & Small Vendors',
    whyYes: 'Clearer written payment dates, credit attribution, and fewer silent status black holes.',
    whyNo: 'Skepticism of unpaid data entry or fear of retaliation for flagging issues.',
    mitigation: 'Never charge individual workers; separate personal reporting from project status logs.',
  },
  {
    party: 'Exhibitors, Platforms & Rights Societies',
    whyYes: 'Cleaner delivery metadata, fewer QC rejections, better pre-qualified off-peak demand.',
    whyNo: 'Unwillingness to expose proprietary viewership, pricing, or booking data.',
    mitigation: 'Do not request confidential internal metrics in Phase 1; focus on delivery specs they already require.',
  },
  {
    party: 'Guilds, Commissions & Cultural Funds',
    whyYes: 'Consistent regional guidance, reduced dispute escalations, reusable member templates.',
    whyNo: 'Limited budgets and slow governance approval cycles.',
    mitigation: 'Offer tightly scoped 90-day pilot with pre-defined evaluation criteria and low operational overhead.',
  },
];

export const PILOT_PHASES = [
  {
    phase: 'Weeks 1–2',
    title: 'Scope & Baseline',
    actions: [
      'Recruit 3–5 willing projects inside one city/language cohort.',
      'Sign plain-language confidentiality and non-custodial pilot memo.',
      'Record historical baseline from prior comparable deliveries/shoots.',
    ],
  },
  {
    phase: 'Weeks 3–6',
    title: 'Lightweight Execution',
    actions: [
      'Run the single chosen checklist or status log inside existing tools (no heavy platform required).',
      'Track every friction point, workaround, and time spent weekly.',
      'Keep human domain advisor reviewing edge cases—not automated scoring.',
    ],
  },
  {
    phase: 'Weeks 7–10',
    title: 'Review & Friction Audit',
    actions: [
      'Compare actual cycle times/completeness against baseline.',
      'Interview both beneficiaries and reluctant participants about why steps failed or stalled.',
      'Check willingness to pay or renew using actual commitment, not hypothetical surveys.',
    ],
  },
  {
    phase: 'Weeks 11–12',
    title: 'Go / Pivot / Stop Gate',
    actions: [
      'GO: measurable improvement + voluntary repeat use or paid renewal.',
      'PIVOT: clear pain confirmed, but checklist/buyer angle needs redesign.',
      'STOP: negligible benefit or persistent adoption refusal—publish lessons openly.',
    ],
  },
];

export const LEGAL_PREREQUISITES = [
  'Entity & Liability Scope — Clear legal disclaimer that DIGISYNQ coordinates workflows; it does not provide legal, tax, escrow, or financial advice.',
  'Privacy & Data Protection — Compliance review against applicable laws (e.g., India’s DPDP Act 2023) before collecting any personal or worker data.',
  'Informed Consent & Retention — Written consent templates, purpose limits, revocation workflow, and fixed deletion schedule.',
  'Non-Custodial Boundary — Explicitly state third-party licensed rails handle payments, ticketing, and escrow.',
  'Neutrality & Conflict Disclosure — Written charter covering sponsor separation, partner-fee disclosure, and allegation handling.',
];
