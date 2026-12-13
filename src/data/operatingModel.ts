export interface OperatingStage {
  id: string;
  step: string;
  name: string;
  layer: string;
  summary: string;
  inputs: string[];
  outputs: string[];
  guardrail: string;
  color: string;
}

export const OPERATING_LIFECYCLE: OperatingStage[] = [
  {
    id: 'understand',
    step: '01',
    name: 'UNDERSTAND',
    layer: 'Ecosystem Intelligence',
    summary: 'Map how the entertainment ecosystem actually operates across sectors, regions, roles, and value flows.',
    inputs: ['Stakeholder roles & handoffs', 'Sectoral & regional structures', 'Resource & capital pathways'],
    outputs: ['12-layer ecosystem graph', 'Dependency & role topology'],
    guardrail: 'Treat regional and linguistic markets as distinct realities, never one monolithic market.',
    color: '#38BDF8',
  },
  {
    id: 'detect',
    step: '02',
    name: 'DETECT',
    layer: 'Ecosystem & Problem Intelligence',
    summary: 'Capture early operational friction, variance signals, and underserved opportunities through consent-bound intake.',
    inputs: ['De-identified practitioner signals', 'Schedule & payment variance', 'Cross-sector industry trends'],
    outputs: ['Normalized signal records', 'Early-warning variance alerts'],
    guardrail: 'A single account is a signal to investigate, never a measurement of prevalence.',
    color: '#2DD4BF',
  },
  {
    id: 'analyze',
    step: '03',
    name: 'ANALYZE',
    layer: 'Problem Intelligence',
    summary: 'Decompose surface symptoms into structural root causes, blast radius cascades, and graded evidence.',
    inputs: ['Corroborated signal clusters', 'Timecards, call sheets & logs', 'Counterevidence checks'],
    outputs: ['Graded evidence dossiers', 'Root-cause & feedback loop maps'],
    guardrail: 'Keep Reported, Corroborated, Established, Causal, and Tested claims strictly distinct.',
    color: '#F43F5E',
  },
  {
    id: 'connect',
    step: '04',
    name: 'CONNECT',
    layer: 'Opportunity & Coordination',
    summary: 'Bridge fragmented actors by matching verified needs with dormant capabilities, IP, and solver capacity.',
    inputs: ['Validated problem dossiers', 'Verified capability registries', 'Unoptioned IP & inventory'],
    outputs: ['Need-to-capability matches', 'Cross-actor alignment briefs'],
    guardrail: 'Never expose identifiable contributors or monetize raw vulnerability data.',
    color: '#F59E0B',
  },
  {
    id: 'coordinate',
    step: '05',
    name: 'COORDINATE',
    layer: 'Coordination Layer',
    summary: 'Synchronize stakeholders around shared protocols, clear role boundaries, and pre-agreed handoff rules.',
    inputs: ['Coalition expressions of interest', 'Standardized deal & SOP templates', 'Dependency schedules'],
    outputs: ['Synchronized project covenants', 'Role-to-role handoff protocols'],
    guardrail: 'Ensure equitable participation and protect vulnerable vendor or worker nodes.',
    color: '#2DD4BF',
  },
  {
    id: 'execute',
    step: '06',
    name: 'EXECUTE',
    layer: 'Execution Layer',
    summary: 'Convert aligned intelligence into bounded real-world pilots, milestone-linked workflows, and live interventions.',
    inputs: ['Pilot intervention design', 'Escrow & readiness triggers', 'Pre-defined baseline metrics'],
    outputs: ['Operational pilot runs', 'Live critical-path telemetry'],
    guardrail: 'No forced participation or exclusivity; every pilot runs against an audited baseline.',
    color: '#10B981',
  },
  {
    id: 'measure',
    step: '07',
    name: 'MEASURE',
    layer: 'Execution & Knowledge',
    summary: 'Evaluate intervention outcomes against pre-defined baselines, documenting both gains and limitations.',
    inputs: ['Post-pilot telemetry', 'Invoice/turnaround timestamps', 'Participant audits'],
    outputs: ['Verified impact reports', 'Deviation & limitation logs'],
    guardrail: 'No selective cherry-picking of positive metrics; publish failed pilots transparently.',
    color: '#10B981',
  },
  {
    id: 'learn',
    step: '08',
    name: 'LEARN',
    layer: 'Knowledge Layer',
    summary: 'Preserve validated solutions, failed experiments, and operational patterns in open ecosystem memory.',
    inputs: ['Audited outcome reports', 'Post-mortem syntheses', 'Regional context notes'],
    outputs: ['Open-access playbooks', 'Reusable pattern library'],
    guardrail: 'Originating regional and sectoral context always travels with transferable practices.',
    color: '#8B5CF6',
  },
  {
    id: 'improve',
    step: '09',
    name: 'IMPROVE',
    layer: 'Continuous Loop',
    summary: 'Feed verified learnings back into ecosystem standards, underwriting models, and intake signals.',
    inputs: ['Pattern library updates', 'Policy & guild feedback', 'Updated baseline benchmarks'],
    outputs: ['Stronger industry defaults', 'Next-cycle detection signals'],
    guardrail: 'Learning returns to understanding—closing the loop so the ecosystem stops repeating errors.',
    color: '#38BDF8',
  },
];

export interface ArchitectureLayer {
  id: string;
  index: string;
  name: string;
  purpose: string;
  route: string;
  accent: string;
  capabilities: string[];
}

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: 'ecosystem-intelligence',
    index: 'L1',
    name: 'Ecosystem Intelligence Layer',
    purpose: 'Understand ecosystem behavior across stakeholders, sectors, and resource flows.',
    route: '/ecosystem',
    accent: '#38BDF8',
    capabilities: [
      '12-layer ecosystem mapping',
      'Stakeholder & dependency graphs',
      'Resource & capital flow tracking',
      'Industry & opportunity signals',
    ],
  },
  {
    id: 'problem-intelligence',
    index: 'L2',
    name: 'Problem Intelligence Layer',
    purpose: 'Decompose surface friction into root causes, blast radius cascades, and testable hypotheses.',
    route: '/problems',
    accent: '#F43F5E',
    capabilities: [
      'Symptom-to-root-cause decomposition',
      'Blast radius & cascade modeling',
      '5 systemic feedback loops',
      'Hypothesis strengthening & falsification',
    ],
  },
  {
    id: 'opportunity-intelligence',
    index: 'L3',
    name: 'Opportunity Intelligence Layer',
    purpose: 'Surface unrealized potential, dormant capabilities, and cross-sector value pathways.',
    route: '/opportunities',
    accent: '#F59E0B',
    capabilities: [
      'Dormant resource & IP matching',
      'Regional talent-to-studio discovery',
      'Audience & exhibition pooling',
      'Cross-sector workflow transfer',
    ],
  },
  {
    id: 'coordination',
    index: 'L4',
    name: 'Coordination Layer',
    purpose: 'Orchestrate collaboration across disconnected corners without owning the underlying nodes.',
    route: '/coordination',
    accent: '#2DD4BF',
    capabilities: [
      '4-actor epistemic alignment',
      '21 synchronization protocols',
      'Role-by-role handoff stewardship',
      'Dependency & covenant structuring',
    ],
  },
  {
    id: 'execution',
    index: 'L5',
    name: 'Execution Layer',
    purpose: 'Convert intelligence into bounded pilot interventions, milestone workflows, and audited outcomes.',
    route: '/impact',
    accent: '#10B981',
    capabilities: [
      'Coalition & pilot assembly',
      'Milestone-linked escrow triggers',
      'Baseline vs. outcome telemetry',
      'Process & turnaround optimization',
    ],
  },
  {
    id: 'knowledge',
    index: 'L6',
    name: 'Knowledge Layer',
    purpose: 'Build durable ecosystem memory so hard-won operational learning never evaporates at wrap.',
    route: '/impact',
    accent: '#8B5CF6',
    capabilities: [
      '5-tier evidence grading standard',
      'Open playbook & pattern library',
      'Transparent failure archive',
      'Responsible intelligence governance',
    ],
  },
];

export const POSITIONING_CONTRAST = {
  isNot: [
    'Production or Marketing Agency',
    'Traditional Management Consultancy',
    'Two-Sided Service Marketplace',
    'Talent Representation Platform',
    'Event or Vendor Company',
  ],
  is: [
    'Neutral Intelligence & Coordination Infrastructure',
    'Asset-Light Ecosystem Synchronization Layer',
    'Evidence-Graded Problem & Opportunity Engine',
    'Inter-Node Handoff & Protocol Architect',
    'Shared Memory for Continuous Ecosystem Improvement',
  ],
};
