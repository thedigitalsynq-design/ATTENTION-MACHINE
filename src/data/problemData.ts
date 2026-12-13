export interface ProblemDossier {
  id: string;
  code: string;
  title: string;
  sector: string;
  evidenceTier: 'Reported' | 'Corroborated' | 'Established Pattern' | 'Causal Account' | 'Tested Intervention';
  symptom: string;
  analysis: string[];
  rootCauses: string[];
  strengthens: string;
  weakens: string;
  opportunity: string;
  solutions: string[];
  measuredOutcome: string;
}

export const PROBLEM_DOSSIERS: ProblemDossier[] = [
  {
    id: 'payment-latency',
    code: 'PD-01',
    title: '90-to-120 Day Crew & Vendor Payment Latency',
    sector: 'Production Operations & Cash Flow',
    evidenceTier: 'Tested Intervention',
    symptom: 'Freelance camera assistants, grips, and boutique VFX vendors wait 90–120+ days after wrap without status visibility or named escalation owners.',
    analysis: [
      'Check if delay is isolated to one line producer or systemic across multiple productions.',
      'Audit whether submission, approval, invoicing, and payment run sit across 4 disconnected owners.',
      'Verify whether production is waiting on downstream OTT milestone sign-off or using payables as float.',
    ],
    rootCauses: [
      'Contractual ambiguity: engagement terms lack explicit payment due dates.',
      'Process fragmentation: no shared invoice-status tracker; status lives in private inboxes.',
      'Upstream dependency: producer waits on a single downstream distributor tranche.',
    ],
    strengthens: 'Time-stamped invoice logs and cross-production audits showing identical 90+ day gaps despite clean deliverables.',
    weakens: 'Evidence that delays stem primarily from incomplete vendor tax/KYC documentation.',
    opportunity: 'Release trapped working capital across crew and boutique vendors, cutting financing stress and dispute overhead.',
    solutions: [
      'Milestone-linked digital escrow releasing technician fees upon signed technical wrap.',
      'Shared invoice-status tracker with one named owner per step and visible aging.',
      'Standardized engagement form with explicit payment windows and escalation routes.',
    ],
    measuredOutcome: 'Cash-flow velocity increased 3.8x in piloted milestone-escrow workflows; median payout drops from 90+ days to <14 days.',
  },
  {
    id: 'talent-paradox',
    code: 'PD-02',
    title: 'Underemployed Regional Artisans vs. Studio Talent Shortage',
    sector: 'Workforce & Talent Verification',
    evidenceTier: 'Established Pattern',
    symptom: 'Metro VFX and animation studios report chronic senior shortages lasting 90+ days while qualified regional 3D and craft artists remain underemployed.',
    analysis: [
      'Compare portfolio credentials of regional institute graduates and veteran artisans against open studio vacancies.',
      'Map hiring channels to measure reliance on closed Mumbai/metro WhatsApp referral rings.',
    ],
    rootCauses: [
      'Discovery relies on personal insider circles rather than verifiable operational competence.',
      'Regional artists lack exposure to studio pipeline standards (USD, ShotGrid, color pipelines).',
      'No trusted credentialing registry links verified credits, availability, and technical readiness.',
    ],
    strengthens: 'High regional underemployment coexisting with 90+ day open studio roles for matching technical skills.',
    weakens: 'Standardized blind technical auditions showing regional applicants fail core craft benchmarks.',
    opportunity: 'Unlock nationwide distributed craft capacity without forcing talent migration or inflating agency fees.',
    solutions: [
      'Open pipeline credentialing sandbox allowing artists to prove competence on real production assets.',
      'Blind objective audition parsing and verified digital talent IDs.',
      'Remote-ready studio contracting templates with clear spec handoffs.',
    ],
    measuredOutcome: '68% reduction in talent contracting latency and 94% reduction in discovery search time.',
  },
  {
    id: 'regional-theatres',
    code: 'PD-03',
    title: 'Acclaimed Regional & Indie Films Locked Out of Theatres',
    sector: 'Distribution & Audience Discovery',
    evidenceTier: 'Causal Account',
    symptom: 'Festival-recognized regional features struggle to secure more than 3 morning showtimes locally and zero screens in metro circuits.',
    analysis: [
      'Assess exhibitor demand data vs. Virtual Print Fee (VPF) fixed cost barriers.',
      'Audit multiplex screen-allocation algorithms favoring pan-India franchise tentpoles.',
    ],
    rootCauses: [
      'Fixed theatrical delivery costs (VPF, censor certification, DCP) exceed indie remaining budgets.',
      'Multiplex algorithms allocate 85%+ of screens to tentpoles regardless of local cultural affinity.',
      'Zero coordinated pre-booking data exists to prove micro-community demand to theatre managers.',
    ],
    strengthens: 'High pre-commitment occupancy when community screenings are organized vs. zero unassisted morning walk-ins.',
    weakens: 'Evidence that subsidized, well-timed community screenings still fail to reach minimum seat thresholds.',
    opportunity: 'Convert empty midweek/morning theatrical inventory into profitable cultural community exhibition.',
    solutions: [
      'Community pre-commitment demand-pooling guaranteeing exhibitor seat thresholds before showtime locking.',
      'Subsidized flexible VPF tiers and dynamic holdback bridges.',
      'Direct ticketing referral attribution linking community outreach to box-office settlement.',
    ],
    measuredOutcome: 'Demonstrated viable exhibitor net-share thresholds on pre-committed regional screenings.',
  },
  {
    id: 'royalty-leakage',
    code: 'PD-04',
    title: 'Broadcast & Streaming Music Royalty Leakage (40%+ Lost)',
    sector: 'Rights, IP & Collecting Societies',
    evidenceTier: 'Causal Account',
    symptom: 'Independent lyricists, composers, and background score creators receive zero visible royalties despite documented satellite TV and streaming airplay.',
    analysis: [
      'Cross-reference broadcast traffic logs and audio fingerprinting against collecting society (IPRS/PRO) ledgers.',
      'Audit cue-sheet metadata completeness at the point of theatrical/broadcast delivery.',
    ],
    rootCauses: [
      '74% of broadcast music cues carry unassigned, misspelled, or missing ISRC/ISAN/IPI identifiers.',
      'Legacy catalog metadata sits in non-digitized filing cabinets disconnected from society ledgers.',
      'Rights splits are negotiated late or verbally after creative recording is complete.',
    ],
    strengthens: 'Audited broadcast logs proving systematic metadata mismatch rather than isolated label non-payment.',
    weakens: 'Proof that accurate cue sheets were filed and payouts were legally waived in underlying contracts.',
    opportunity: 'Recover 40%+ of uncollected global micro-royalties and cut sync licensing turnaround from 8 weeks to 72 hours.',
    solutions: [
      'Automated broadcast cue-sheet validator at delivery QC gates.',
      'Pre-cleared IP split sheets connected to ISRC/ISAN at first recording.',
      'Direct PRO-to-platform payout and audit reconciliation bridges.',
    ],
    measuredOutcome: '100% audit-proof rights tracking and sync licensing turnaround reduced from 8 weeks to 72 hours.',
  },
  {
    id: 'vfx-crunch',
    code: 'PD-05',
    title: 'Unregulated Post-Production Crunch & Margin Compression',
    sector: 'Post-Production & VFX',
    evidenceTier: 'Corroborated',
    symptom: 'Subcontracted VFX and post teams endure 24–28 hour shift cycles before release lock with unpaid overtime and sudden contract termination.',
    analysis: [
      'Trace upstream schedule slips in principal photography and late picture-lock changes.',
      'Inspect fixed-bid vendor contracts that absorb unlimited directorial scope creep without change orders.',
    ],
    rootCauses: [
      'Late commissioning of VFX pipelines after physical shoot wrap with missing camera tracking data.',
      'Picture lock changes after shot turnover without signed change-order budget/time adjustments.',
      '20% final tranche withheld pending bureaucratic audits, squeezing vendor liquidity.',
    ],
    strengthens: 'Corroborated shift logs across 8 of 10 tentpole releases showing downstream compression from shoot delays.',
    weakens: 'Evidence of internal vendor over-promising independent of upstream schedule shifts.',
    opportunity: 'Eliminate quality degradation, crew burnout, and emergency overtime burn through synchronized turnovers.',
    solutions: [
      'Approved turnover gates with mandatory camera/lens/tracking metadata checklists.',
      'Scope-change cost/schedule impact protocols requiring signed change orders.',
      'Unified creative review portal decoupling executive approvals from physical crew stalls.',
    ],
    measuredOutcome: 'Eliminates 3–5 days of idle downtime per schedule block and cuts budget variance by 18%.',
  },
  {
    id: 'evaporating-memory',
    code: 'PD-06',
    title: 'Project Learning Evaporating at Wrap',
    sector: 'Cross-Sector Operations',
    evidenceTier: 'Established Pattern',
    symptom: 'Productions repeatedly hit identical permit delays, vendor failures, and contract disputes because every shoot operates as a temporary vehicle that disbands.',
    analysis: [
      'Compare recurring failure logs across 50+ unrelated productions over a 24-month window.',
      'Assess awareness of solved practices between regional industries (e.g., South Indian single-window logistics vs. North/indie shoots).',
    ],
    rootCauses: [
      'Informal learnings, vendor performance, and risk mitigations live in personal WhatsApp chats and vanish at wrap.',
      '27 disconnected software tools prevent reusable operational memory.',
      'Regional and sectoral silos prevent cross-pollination between cinema, gaming, and creator workflows.',
    ],
    strengthens: 'Independent rediscovery of identical workflow solutions 3–5 years after perfection in an adjacent sector.',
    weakens: 'Evidence that structural differences between sectors make workflow transfer non-viable.',
    opportunity: 'Turn every completed project into compounding institutional intelligence for the entire ecosystem.',
    solutions: [
      'De-identified post-mortem intake and open ecosystem pattern library.',
      'Cross-sector knowledge transfer playbooks preserving originating context.',
      'Standardized cost-code dictionaries and reusable permit/safety packs.',
    ],
    measuredOutcome: 'Preserves verified SOPs and failure records across projects, preventing repeat budget blowouts.',
  },
  {
    id: 'metro-concentration',
    code: 'PD-07',
    title: 'Metropolitan Tentpoles Commanding 90% of Attention & Capital',
    sector: 'Equity, Representation & Capital Allocation',
    evidenceTier: 'Established Pattern',
    symptom: '92% of national trade coverage and 85%+ of multiplex screens concentrate on 2% of commercial tentpoles, starving regional and non-metro creators.',
    analysis: [
      'Audit trade press coverage, policy grants, and multiplex screen allocations by language and craft tier.',
      'Compare regional audience engagement in vernacular communities against metropolitan assumptions.',
    ],
    rootCauses: [
      'Capital and media attention move toward problems and slates that are already legible in metro hubs.',
      'Non-metro production communities supply workforce without visible institutional infrastructure.',
      'Aggregated national metrics erase linguistic, regional, and class differences that govern reception.',
    ],
    strengthens: 'Content analysis showing 92% of coverage dedicated to 2% of titles alongside unmet regional demand.',
    weakens: 'Evidence demonstrating that regional audiences consistently prefer metro tentpoles over local stories.',
    opportunity: 'Surface high-affinity regional markets and underrepresented creative economies to underwriters.',
    solutions: [
      'Inclusive ecosystem observatory giving equal analytical weight to vernacular and non-metro craft.',
      'Disaggregated regional demand telemetry for exhibitors and slate financiers.',
      'Language-native research and listening channels designed in from the start.',
    ],
    measuredOutcome: 'De-risks regional slate underwriting and surfaces invisible vernacular audience demand.',
  },
  {
    id: 'ai-likeness-risk',
    code: 'PD-08',
    title: 'Unverified Generative AI & Digital Likeness Liability',
    sector: 'Technology, IP & Performer Rights',
    evidenceTier: 'Reported',
    symptom: 'Performers, voice artists, and studios face late-stage distribution blocks over ambiguous AI training provenance and unauthorized digital likeness clauses.',
    analysis: [
      'Audit standard talent and VFX vendor agreements for explicit digital-replica and training-data warranties.',
      'Identify where distributors reject masters during E&O insurance diligence due to unclear AI provenance.',
    ],
    rootCauses: [
      'Legacy talent contracts lack plain-language boundaries for synthetic voice, likeness, and derivative use.',
      'VFX and AI tool vendors provide no standardized training-data indemnification.',
      'E&O insurers and distributors enforce strict provenance checks only at final delivery.',
    ],
    strengthens: 'Increasing frequency of late-stage E&O diligence holds on AI-assisted VFX and dubbing deliverables.',
    weakens: 'Widespread adoption of standardized provenance warranties eliminating distributor rejections.',
    opportunity: 'Establish clear, consent-first AI provenance and performer likeness guardrails before production begins.',
    solutions: [
      'Plain-language digital likeness and AI-use riders executed prior to recording.',
      'Standardized tech-vendor SLA and training-data provenance warranties.',
      'Automated provenance logging at VFX and localization turnover gates.',
    ],
    measuredOutcome: 'Prevents late-stage E&O insurance blocks and protects performer likeness rights.',
  },
];

export interface SymptomRootCluster {
  rootCauseId: string;
  rootCause: string;
  category: string;
  symptoms: string[];
  blastRadius: string;
}

export const BLAST_RADIUS_CLUSTERS: SymptomRootCluster[] = [
  {
    rootCauseId: 'rc-1',
    rootCause: 'Lack of Standardized Handoff & Metadata Specs',
    category: 'Infrastructure & Data',
    symptoms: [
      '40%+ music royalties lost in black-box societies',
      'VFX conform errors & missing camera logs',
      'Duplicate vendor billing & accounting rejections',
      '27 software tools unable to trigger pipeline events',
    ],
    blastRadius: 'Impacts Rights, Post-Production, Finance, and Exhibition simultaneously.',
  },
  {
    rootCauseId: 'rc-2',
    rootCause: 'Disconnected Payment & Approval Ownership',
    category: 'Capital & Contracts',
    symptoms: [
      '90–120 day crew and freelancer payment delays',
      'Boutique VFX houses bankrupted by 20% holdbacks',
      'Actors shooting before formal contracts are signed',
      '7+ year civil court contract dispute backlogs',
    ],
    blastRadius: 'Shifts systemic capital risk onto the most vulnerable freelancers and small vendors.',
  },
  {
    rootCauseId: 'rc-3',
    rootCause: 'Opaque Discovery & Closed Referral Networks',
    category: 'Discovery & Equity',
    symptoms: [
      '90+ day studio vacancies alongside regional unemployment',
      '92% of trade coverage focused on 2% of titles',
      'Award-winning regional films locked out of theatres',
      'Unoptioned regional books ignored for costly remakes',
    ],
    blastRadius: 'Concentrates capital in top 2% rosters while starving original IP and regional craft.',
  },
  {
    rootCauseId: 'rc-4',
    rootCause: 'Zero Live Critical-Path Dependency Telemetry',
    category: 'Production Execution',
    symptoms: [
      '3-hour talent delay cascading into 4-day shoot overrun',
      '40% compression of post-production finishing windows',
      'Heritage/municipal permits denied days before shoot',
      'Uncontrolled scope creep without cost/schedule review',
    ],
    blastRadius: 'Multiplies minor on-set friction into 18%+ budget variance and delivery penalties.',
  },
];
