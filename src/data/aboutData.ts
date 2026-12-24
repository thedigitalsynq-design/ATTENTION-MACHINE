export type MaturityLabel =
  | 'Implemented Locally'
  | 'Interactive Demo'
  | 'Illustrative Scenario'
  | 'Conceptual Proposal'
  | 'Requires Real Data / Partners';

export interface MaturityStatusItem {
  label: MaturityLabel;
  badgeClass: string;
  definition: string;
  examplesInSite: string;
}

export const MATURITY_LEGEND: MaturityStatusItem[] = [
  {
    label: 'Implemented Locally',
    badgeClass: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300',
    definition: 'Working frontend software running directly in your browser with zero backend dependencies.',
    examplesInSite: 'Hash routing, client-side search (⌘K / mobile button), filterable 30-role handoff guide, interactive checklists, keyboard-accessible diagrams.',
  },
  {
    label: 'Interactive Demo',
    badgeClass: 'border-sky-500/35 bg-sky-500/10 text-sky-300',
    definition: 'Client-side simulations using hand-authored illustrative logic to demonstrate how dependencies behave.',
    examplesInSite: 'Ripple Effect walkthrough, Feedback Loop toggle, Scenario assumption explorer, Context Lens.',
  },
  {
    label: 'Illustrative Scenario',
    badgeClass: 'border-amber-500/35 bg-amber-500/10 text-amber-300',
    definition: 'Hypothetical cinema and entertainment examples created for reasoning—not documented real-world cases or DIGISYNQ achievements.',
    examplesInSite: 'Distribution coordination, underutilized facilities, revenue intelligence, creative/commercial alignment, Perspective Prism.',
  },
  {
    label: 'Conceptual Proposal',
    badgeClass: 'border-violet-500/35 bg-violet-500/10 text-violet-300',
    definition: 'Proposed frameworks, governance rules, and coordination mechanisms that remain untested in live operations.',
    examplesInSite: 'Evidence confidence ladder, Listening Engine design, milestone escrow concepts, cross-sector transfer playbooks.',
  },
  {
    label: 'Requires Real Data / Partners',
    badgeClass: 'border-rose-500/35 bg-rose-500/10 text-rose-300',
    definition: 'Capabilities that cannot exist without real industry participation, legal agreements, consent pipelines, and live data integrations.',
    examplesInSite: 'Verified talent/IP registries, actual payment-delay telemetry, live box-office/OTT reporting corridors, commercial pilot baselines.',
  },
];

export const POSITIONING_CONTRAST = {
  isNot: [
    'A marketing, PR, or branding agency',
    'An event management or talent management company',
    'A conventional consulting firm',
    'A generic entertainment news platform',
    'A simple stakeholder directory or project-management app',
    'An asset-owning studio, financier, or marketplace operator',
  ],
  is: [
    'An emerging, asset-light coordination and intelligence concept',
    'A way to map how participants, resources, dependencies, and constraints interact',
    'A structured lens for separating recurring friction hypotheses from root causes',
    'A neutral bridge concept that does not claim ownership over others’ assets or data',
    'An honest static prototype testing whether shared legibility is useful before building heavy software',
  ],
};

export interface BusinessConstraint {
  title: string;
  challenge: string;
  implication: string;
}

export const ADOPTION_CONSTRAINTS: BusinessConstraint[] = [
  {
    title: 'Data Hoarding & Asymmetric Incentives',
    challenge:
      'Platforms, distributors, and studios often treat viewership, pricing, and utilization data as competitive leverage.',
    implication:
      'DIGISYNQ cannot assume voluntary data sharing. Legitimate access would require narrow, privacy-preserving sharing agreements where contributors gain clear upside.',
  },
  {
    title: 'The Cold-Start & Trust Problem',
    challenge:
      'Coordination concepts only deliver value once both sides of a gap participate—yet early participants bear risk with uncertain return.',
    implication:
      'A broad "all-ecosystem" launch is unrealistic. Validation would need to start with one bounded bottleneck inside a single willing regional cohort.',
  },
  {
    title: 'Power Imbalance & Retaliation Risk',
    challenge:
      'Freelancers, small vendors, and independent creators may avoid reporting payment or schedule breakdowns if they fear losing future bookings.',
    implication:
      'Any future intake system requires strict legal, consent, and aggregation protections before accepting sensitive reports—none of which are live on this site.',
  },
  {
    title: 'Asset-Light Limits',
    challenge:
      'Without owning screens, studios, payroll rails, or distribution windows, DIGISYNQ cannot compel compliance or force faster payments.',
    implication:
      'Execution depends entirely on willing partnerships with existing legal counsel, guilds, escrow providers, exhibitors, and production companies.',
  },
  {
    title: 'Commercial Viability Is Unproven',
    challenge:
      'Who pays for neutral coordination without biasing findings toward the payer remains an open business-model question.',
    implication:
      'Potential funding models (e.g., association dues, public cultural grants, narrowly scoped pilot fees, or tooling subscriptions) are untested hypotheses.',
  },
  {
    title: 'Regional & Legal Complexity',
    challenge:
      'Film, music, streaming, and live production operate across differing languages, union rules, tax regimes, and informal cash norms.',
    implication:
      'A single standardized contract or workflow will not fit every market. Practices must be adapted locally with domain practitioners.',
  },
];

export const KNOWLEDGE_GOVERNANCE_PRINCIPLES = [
  {
    title: 'Informed, Revocable Consent (Proposed)',
    detail:
      'Future intake would require explicit, specific agreement with a clear way to amend or withdraw contributions. This static site does not collect user submissions.',
  },
  {
    title: 'No Commercialization of Vulnerability',
    detail:
      'DIGISYNQ proposes never selling identifiable worker complaints, informal blacklists, or sensitive dispute records to third parties.',
  },
  {
    title: 'Purpose Limitation & Retention Caps',
    detail:
      'Proposed operating rule: collect only analytical context tied to a stated question and delete raw identifiable material on a fixed schedule.',
  },
  {
    title: 'Strict Separation of Fact, Hypothesis & Simulation',
    detail:
      'Illustrative examples, assumptions, and unverified hypotheses must be visibly labeled so readers never mistake possibility for proven fact.',
  },
  {
    title: 'Decoupling Funding From Findings',
    detail:
      'Proposed governance boundary: any sponsor or institutional partner funding a study should not control which negative signals are suppressed or published.',
  },
  {
    title: 'Publishing Limits & Failed Experiments',
    detail:
      'If live pilots are run in the future, negative outcomes and confounding factors should be documented alongside positive findings.',
  },
];

export const KNOWLEDGE_GALAXY_NODES = [
  {
    id: 'lived',
    label: 'Lived Signal',
    x: 150,
    y: 118,
    color: '#F59E0B',
    status: 'Conceptual Proposal',
    essence:
      'A participant describes a recurring operational breakdown. On its own, one account signals something worth examining—not an industry-wide trend.',
    connectsTo: ['corroboration', 'memory'],
  },
  {
    id: 'corroboration',
    label: 'Cross-Check',
    x: 345,
    y: 72,
    color: '#38BDF8',
    status: 'Conceptual Proposal',
    essence:
      'Multiple independent accounts are compared against actual schedules, contracts, or logs—while actively looking for counterevidence.',
    connectsTo: ['lived', 'hypothesis'],
  },
  {
    id: 'hypothesis',
    label: 'Hypothesis',
    x: 540,
    y: 118,
    color: '#FB7185',
    status: 'Current Stage of Site',
    essence:
      'A falsifiable explanation of the underlying constraint, naming both what would strengthen it and what would disprove it.',
    connectsTo: ['corroboration', 'coalition'],
  },
  {
    id: 'coalition',
    label: 'Bounded Pilot',
    x: 540,
    y: 256,
    color: '#2DD4BF',
    status: 'Requires Partners',
    essence:
      'Willing participants test one practical change inside a defined scope—for example, a single invoice tracker or regional screening group.',
    connectsTo: ['hypothesis', 'outcome'],
  },
  {
    id: 'outcome',
    label: 'Measured Result',
    x: 345,
    y: 302,
    color: '#10B981',
    status: 'Requires Real Data',
    essence:
      'Actual results are compared to a pre-agreed baseline, documenting side effects, drop-offs, and cases where the change did not help.',
    connectsTo: ['coalition', 'memory'],
  },
  {
    id: 'memory',
    label: 'Shared Memory',
    x: 150,
    y: 256,
    color: '#A78BFA',
    status: 'Conceptual Proposal',
    essence:
      'Lessons and failure conditions stay recorded with their regional and sectoral context so future teams do not start from zero.',
    connectsTo: ['outcome', 'lived'],
  },
];
