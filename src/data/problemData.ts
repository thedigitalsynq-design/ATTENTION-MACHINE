export type HypothesisStatus = 'Unverified Hypothesis' | 'Conceptual Concern';

export interface ProblemDossier {
  id: string;
  code: string;
  title: string;
  sector: string;
  status: HypothesisStatus;
  symptom: string;
  analysis: string[];
  rootCauses: string[];
  strengthens: string;
  weakens: string;
  opportunity: string;
  possibleResponses: string[];
  whatToMeasure: string;
}

export const PROBLEM_DOSSIERS: ProblemDossier[] = [
  {
    id: 'payment-latency',
    code: 'H-01',
    title: 'Delayed Crew & Vendor Payment Cycles',
    sector: 'Production Operations & Cash Flow',
    status: 'Unverified Hypothesis',
    symptom: 'Freelance crew and small vendors report waiting weeks or months past project wrap with limited status visibility or a clear escalation contact.',
    analysis: [
      'Check whether delays are isolated to specific productions or recurring across a wider cohort.',
      'Map whether submission, approval, invoicing, and payment run sit with separate owners.',
      'Verify whether upstream distributor milestone timing or internal cash-flow float drives the lag.',
    ],
    rootCauses: [
      'Contractual ambiguity: engagement memos may omit explicit payment windows.',
      'Process fragmentation: invoice status lives in separate email threads instead of a shared view.',
      'Downstream dependency: production awaits a distributor or studio tranche before paying suppliers.',
    ],
    strengthens: 'De-identified, time-stamped invoice-to-payment logs showing recurring gaps despite complete documentation.',
    weakens: 'Evidence that delays stem predominantly from missing tax/KYC filings or disputed deliverables.',
    opportunity: 'Improve payment predictability for freelance workers and reduce administrative dispute overhead.',
    possibleResponses: [
      'Plain-language deal memos with explicit due dates and named escalation contacts.',
      'Shared invoice-status checklist showing current step, owner, and aging.',
      'Explore milestone-linked escrow structures with willing fintech/bond partners where feasible.',
    ],
    whatToMeasure: 'Median days from verified wrap/complete invoice to cleared payment against an agreed baseline.',
  },
  {
    id: 'talent-paradox',
    code: 'H-02',
    title: 'Regional Craft Underuse Alongside Metro Hiring Gaps',
    sector: 'Workforce & Talent Discovery',
    status: 'Unverified Hypothesis',
    symptom: 'Studios report difficulty finding pipeline-ready specialists while experienced artists outside major hubs report uneven work access.',
    analysis: [
      'Compare technical specs required by open studio briefs against portfolios from regional hubs.',
      'Examine how heavily hiring relies on informal referral circles vs. structured skill review.',
    ],
    rootCauses: [
      'Informal referral networks favor familiar metro contacts over searchable, verifiable craft.',
      'Regional practitioners may lack exposure to specific studio pipeline formats and asset rules.',
      'Small studios lack low-cost ways to validate remote capability before committing shoot/post days.',
    ],
    strengthens: 'Side-by-side records of long-open specialist roles alongside verified regional practitioners matching those specs.',
    weakens: 'Blind technical evaluations showing skill or infrastructure gaps are the primary constraint.',
    opportunity: 'Expand hiring options for productions while widening career access for non-metro artisans.',
    possibleResponses: [
      'Standardized pipeline-readiness sample tests built around real file formats.',
      'Clear remote-work specs covering security, bandwidth, and handoff expectations.',
      'Transparent, written contracting templates for non-metro specialists.',
    ],
    whatToMeasure: 'Time-to-shortlist for defined roles, audition conversion rates, and retention beyond initial engagement.',
  },
  {
    id: 'regional-theatres',
    code: 'H-03',
    title: 'Theatrical Access Friction for Regional & Indie Films',
    sector: 'Distribution & Exhibition',
    status: 'Unverified Hypothesis',
    symptom: 'Critically noticed regional and independent titles often secure limited off-peak showtimes or struggle to justify theatrical release costs.',
    analysis: [
      'Compare fixed release expenses (projection fees, certification, marketing) against realistic seat capacity.',
      'Check whether exhibitors have advance local demand signals prior to setting week-one schedules.',
    ],
    rootCauses: [
      'Fixed release costs weigh disproportionately on smaller budgets.',
      'Exhibitors naturally favor familiar titles with predictable occupancy risk.',
      'Community outreach is rarely connected to advance ticketing data exhibitors can verify.',
    ],
    strengthens: 'Pilot community screenings achieving sustainable seat occupancy where unassisted slots underperformed.',
    weakens: 'Subsidized, well-promoted screenings consistently failing to cover basic venue operating costs.',
    opportunity: 'Test whether off-peak screen inventory can serve niche and regional audiences sustainably.',
    possibleResponses: [
      'Community pre-commitment screening pools connected to transparent ticketing links.',
      'Staggered city rollouts concentrating publicity and creator Q&As sequentially.',
      'Alternative revenue-share or off-peak venue partnerships where mutually workable.',
    ],
    whatToMeasure: 'Occupancy rate per committed screening, exhibitor net margin, and P&A cost per redeemed ticket.',
  },
  {
    id: 'royalty-leakage',
    code: 'H-04',
    title: 'Incomplete Rights & Cue-Sheet Metadata',
    sector: 'Rights, Music & Collecting Societies',
    status: 'Unverified Hypothesis',
    symptom: 'Composers, lyricists, and independent publishers struggle to verify or collect secondary broadcast and streaming royalties.',
    analysis: [
      'Inspect delivery QC steps to see when creator identifiers (ISRC, ISAN, IPI) are captured.',
      'Distinguish clerical metadata mismatches from contractual royalty waivers or payment disputes.',
    ],
    rootCauses: [
      'Music split sheets are frequently negotiated after recording or release rather than at inception.',
      'Incomplete cue sheets pass through hurried delivery handoffs without automated validation.',
      'Legacy catalog records sit in disconnected paper or spreadsheet formats.',
    ],
    strengthens: 'Sampled delivery audits showing missing or conflicting creator IDs on aired cues.',
    weakens: 'Audits confirming cue sheets were filed accurately and disputes stem purely from contract terms.',
    opportunity: 'Reduce avoidable suspense-account backlogs and shorten licensing clarification times.',
    possibleResponses: [
      'Signed split sheets recorded during initial music creation or demo stage.',
      'Straightforward cue-sheet completeness check added to final delivery QC.',
      'Periodic metadata reconciliation between producers, labels, and societies.',
    ],
    whatToMeasure: 'Share of cues carrying verified creator IDs at delivery and time to resolve credit discrepancies.',
  },
  {
    id: 'vfx-crunch',
    code: 'H-05',
    title: 'Late Turnovers & Post-Production Schedule Compression',
    sector: 'Post-Production & VFX',
    status: 'Unverified Hypothesis',
    symptom: 'Subcontracted post and VFX teams absorb heavy overtime when upstream shoots slip or creative changes arrive after picture lock.',
    analysis: [
      'Track planned vs. actual picture-lock and shot-turnover dates alongside final delivery deadlines.',
      'Review whether scope changes are accompanied by written cost/time adjustments.',
    ],
    rootCauses: [
      'Fixed release dates leave downstream post teams absorbing upstream variance.',
      'Missing camera, lens, or color metadata forces time-consuming rework.',
      'Fixed-bid vendor agreements may omit clear change-order boundaries.',
    ],
    strengthens: 'Corroborated production calendars linking upstream delays directly to compressed post cycles.',
    weakens: 'Evidence that overtime is driven mainly by internal vendor over-commitment independent of turnovers.',
    opportunity: 'Protect finishing quality and crew wellbeing by making schedule tradeoffs visible early.',
    possibleResponses: [
      'Mandatory turnover checklists (tracking data, color charts, loudness specs).',
      'Written change-impact notes whenever post-lock revisions alter workload.',
      'Earlier inclusion of post/VFX supervisors during script breakdown.',
    ],
    whatToMeasure: 'Schedule buffer retained between final turnover and QC master delivery; unplanned rework hours.',
  },
  {
    id: 'evaporating-memory',
    code: 'H-06',
    title: 'Operational Learning Lost When Projects Disband',
    sector: 'Cross-Sector Operations',
    status: 'Unverified Hypothesis',
    symptom: 'Independent production teams repeatedly hit familiar permit, vendor, or contract snags because knowledge leaves with temporary crews.',
    analysis: [
      'Examine whether practical post-mortems, reusable checklists, or regional logistics notes are preserved.',
      'Identify barriers—confidentiality, competition, lack of time—that discourage sharing lessons.',
    ],
    rootCauses: [
      'Films and series operate as temporary organizations that close immediately after wrap.',
      'Operational notes remain scattered across personal chats and private spreadsheets.',
      'Regional and sectoral silos restrict cross-learning between film, live events, gaming, and digital.',
    ],
    strengthens: 'Recurring documentation of avoidable issues across unrelated productions with known fixes already used elsewhere.',
    weakens: 'Evidence that project contexts differ so sharply that cross-project checklists rarely transfer.',
    opportunity: 'Shorten prep learning curves through context-preserving, de-identified practice notes.',
    possibleResponses: [
      'Optional, de-identified wrap retrospectives focused on transferable logistics.',
      'Plain-language permit, cost-code, and safety templates maintained with local practitioners.',
      'Cross-sector roundtables noting both successes and limits.',
    ],
    whatToMeasure: 'Reuse rate of shared checklists and count of repeat preventable handoff errors.',
  },
  {
    id: 'metro-concentration',
    code: 'H-07',
    title: 'Uneven Visibility Across Languages & Regions',
    sector: 'Equity, Representation & Capital Allocation',
    status: 'Unverified Hypothesis',
    symptom: 'Major commercial tentpoles dominate trade coverage and commissioning focus, while smaller-language and non-metro work remains harder to evaluate.',
    analysis: [
      'Review how trade coverage, grants, and screen schedules break down across language economies.',
      'Examine whether aggregated market metrics mask strong local or diaspora affinity.',
    ],
    rootCauses: [
      'Capital and press naturally gravitate toward slates that already look familiar and legible.',
      'Non-metro production hubs often lack comparable institutional reporting infrastructure.',
      'Single aggregated national views obscure linguistic and regional differences.',
    ],
    strengthens: 'Structured tracking showing persistent visibility gaps alongside documented local demand.',
    weakens: 'Evidence showing regional audiences consistently favor metro tentpoles across comparable releases.',
    opportunity: 'Surface overlooked regional creative economies with accurate local context intact.',
    possibleResponses: [
      'Keep regional and language context attached to every research note.',
      'Track representativeness gaps openly instead of treating metro samples as universal.',
      'Design listening and research questions in native working languages.',
    ],
    whatToMeasure: 'Diversity of regional/linguistic participation represented in future pilot cohorts.',
  },
  {
    id: 'ai-likeness-risk',
    code: 'H-08',
    title: 'Ambiguous AI Usage & Digital Likeness Terms',
    sector: 'Technology, IP & Performer Rights',
    status: 'Conceptual Concern',
    symptom: 'Performers, voice artists, studios, and insurers face emerging uncertainty around synthetic voice/likeness permissions and training-data provenance.',
    analysis: [
      'Check whether talent and vendor agreements explicitly state boundaries for synthetic reuse.',
      'Track whether E&O insurers or distributors require provenance documentation prior to delivery.',
    ],
    rootCauses: [
      'Contract templates lag behind rapid adoption of generative media tools in VFX and localization.',
      'Vendor tools vary widely in disclosure of training sources and indemnification.',
      'Clear provenance expectations often surface late during final compliance review.',
    ],
    strengthens: 'Documented contract disputes or delivery holds tied to unclear synthetic-media permissions.',
    weakens: 'Standardized guild/studio riders resolving provenance expectations smoothly upstream.',
    opportunity: 'Clarify consent and provenance expectations before production begins rather than at release.',
    possibleResponses: [
      'Plain-language likeness and voice consent riders reviewed with legal counsel.',
      'Written vendor provenance disclosures prior to adopting AI-assisted workflows.',
      'Clear logging of where synthetic tools were used during post and localization.',
    ],
    whatToMeasure: 'Share of relevant contracts containing explicit likeness clauses prior to recording.',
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
    rootCause: 'Inconsistent Handoff & Metadata Specs',
    category: 'Data & Specs',
    symptoms: [
      'Unmatched music & credit cues',
      'Missing camera/tracking logs in VFX',
      'Incompatible vendor invoice formats',
      'Late audio/localization rework',
    ],
    blastRadius: 'Affects rights administration, post-production, accounting, and delivery teams together.',
  },
  {
    rootCauseId: 'rc-2',
    rootCause: 'Unclear Payment & Approval Ownership',
    category: 'Capital & Terms',
    symptoms: [
      'Multi-month crew payment delays',
      'Liquidity strain on small vendors',
      'Work starting before signed terms',
      'Lengthy invoice & scope disputes',
    ],
    blastRadius: 'Shifts financial and scheduling risk disproportionately onto smaller participants.',
  },
  {
    rootCauseId: 'rc-3',
    rootCause: 'Closed Referral & Discovery Channels',
    category: 'Discovery & Access',
    symptoms: [
      'Regional craft overlooked in hiring',
      'Narrow focus on familiar tentpoles',
      'Indie films lacking booking visibility',
      'Dormant regional adaptation rights',
    ],
    blastRadius: 'Concentrates opportunity inside small networks while leaving capable talent and IP idle.',
  },
  {
    rootCauseId: 'rc-4',
    rootCause: 'Disconnected Schedules & Dependencies',
    category: 'Execution Sync',
    symptoms: [
      'Small set delays rippling into overtime',
      'Compressed post-production windows',
      'Late permit or clearance surprises',
      'Uncosted post-lock scope changes',
    ],
    blastRadius: 'Turns minor upstream uncertainty into expensive downstream rework and stress.',
  },
];
