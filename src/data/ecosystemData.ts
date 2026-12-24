export interface EcosystemLayerNode {
  id: string;
  order: number;
  name: string;
  shortName: string;
  category: 'demand' | 'creation' | 'operations' | 'foundation';
  holds: string;
  actors: string[];
  outgoingFlows: { targetId: string; label: string; friction: string }[];
  relatedRoute: string;
  relatedLabel: string;
}

export const ECOSYSTEM_LAYERS: EcosystemLayerNode[] = [
  {
    id: 'audiences',
    order: 1,
    name: 'Audiences, Fandom & Communities',
    shortName: 'Audiences',
    category: 'demand',
    holds: 'Attention, cultural interpretation, word-of-mouth endurance, and ticket/subscription demand.',
    actors: ['Cinema Goers', 'Streaming Viewers', 'Listeners', 'Gamers', 'Fan Communities', 'Diaspora'],
    outgoingFlows: [
      { targetId: 'exhibition', label: 'Demand Signals', friction: 'Aggregated ratings often hide regional, linguistic, and community nuances.' },
      { targetId: 'marketing', label: 'Reception Feedback', friction: 'Nuanced audience response rarely reaches creators early enough to inform future work.' },
    ],
    relatedRoute: '/opportunities',
    relatedLabel: 'See Scenario A: Distribution Coordination',
  },
  {
    id: 'exhibition',
    order: 2,
    name: 'Exhibition & Distribution',
    shortName: 'Exhibition',
    category: 'demand',
    holds: 'Release windows, screen programming, discovery feeds, and behavioral viewing logs.',
    actors: ['OTT Platforms', 'Multiplexes', 'Single Screens', 'Broadcasters', 'Sales Agents'],
    outgoingFlows: [
      { targetId: 'commerce', label: 'Usage & Ticket Logs', friction: 'Reporting formats vary widely; platform behavioral metrics remain largely closed.' },
      { targetId: 'ip', label: 'Commissioning & Holdbacks', friction: 'Risk aversion favors familiar formats over less-tested regional work.' },
    ],
    relatedRoute: '/opportunities',
    relatedLabel: 'See Scenario A: Distribution Coordination',
  },
  {
    id: 'marketing',
    order: 3,
    name: 'Marketing, PR & Criticism',
    shortName: 'Marketing',
    category: 'demand',
    holds: 'Campaign planning, media buys, press coverage, and cultural commentary.',
    actors: ['PR Teams', 'Media Planners', 'Social Channels', 'Critics', 'Community Organizers'],
    outgoingFlows: [
      { targetId: 'audiences', label: 'Awareness & Context', friction: 'Connecting spend across outdoor, social, and press to actual turnout is difficult.' },
      { targetId: 'sectors', label: 'Launch Post-Mortems', friction: 'Feedback typically arrives after release windows close.' },
    ],
    relatedRoute: '/opportunities',
    relatedLabel: 'See Scenario D: Creative & Commercial Alignment',
  },
  {
    id: 'commerce',
    order: 4,
    name: 'Commerce, Ticketing & Secondary Rights',
    shortName: 'Commerce',
    category: 'demand',
    holds: 'Ticketing rails, sponsorships, merchandising, and syndication settlements.',
    actors: ['Ticketing Systems', 'Brand Sponsors', 'Merchandising', 'Syndication Desks'],
    outgoingFlows: [
      { targetId: 'finance', label: 'Net Receipts', friction: 'Staggered settlement calendars delay cash flowing back to producers and crews.' },
      { targetId: 'rights', label: 'Usage Statements', friction: 'Ad-supported and secondary revenues can be hard to reconcile across partners.' },
    ],
    relatedRoute: '/opportunities',
    relatedLabel: 'See Scenario C: Revenue Intelligence',
  },
  {
    id: 'ip',
    order: 5,
    name: 'Content IP & Story Development',
    shortName: 'Story & IP',
    category: 'creation',
    holds: 'Original scripts, books, plays, music compositions, and adaptation rights.',
    actors: ['Originators', 'Writers', 'Authors', 'Showrunners', 'Story Editors', 'Composers'],
    outgoingFlows: [
      { targetId: 'sectors', label: 'Developed Packages', friction: 'Discovery leans heavily on personal introductions and opaque commissioning briefs.' },
      { targetId: 'rights', label: 'Provenance & Splits', friction: 'Late or informal split agreements stall options and financing diligence.' },
    ],
    relatedRoute: '/coordination',
    relatedLabel: 'Explore Story-Orbit Handoffs',
  },
  {
    id: 'creators',
    order: 6,
    name: 'Digital-First & Creator Economies',
    shortName: 'Creators',
    category: 'creation',
    holds: 'Agile independent production and direct audience-community channels.',
    actors: ['Video Creators', 'Podcasters', 'Streamers', 'Indie Digital Studios'],
    outgoingFlows: [
      { targetId: 'audiences', label: 'Direct Community Media', friction: 'Platform rule or algorithm shifts can abruptly alter reach and earnings.' },
      { targetId: 'ip', label: 'Crossover Formats', friction: 'Contractual norms differ sharply between digital sponsorships and film/TV.' },
    ],
    relatedRoute: '/intelligence',
    relatedLabel: 'Inspect Platform Dependency Spiral',
  },
  {
    id: 'sectors',
    order: 7,
    name: 'Producers & Medium-Specific Teams',
    shortName: 'Producers',
    category: 'creation',
    holds: 'Packaging across cinema, episodic, music, live events, gaming, and immersive formats.',
    actors: ['Producers', 'Studios', 'Labels', 'Live Promoters', 'Game Teams'],
    outgoingFlows: [
      { targetId: 'production', label: 'Scope & Schedule', friction: 'Shoots sometimes start before scripts, permits, or post specs are stabilized.' },
      { targetId: 'exhibition', label: 'Master Deliverables', friction: 'Inconsistent delivery expectations across outlets trigger late rework.' },
    ],
    relatedRoute: '/opportunities',
    relatedLabel: 'See Scenario D: Creative & Commercial Alignment',
  },
  {
    id: 'production',
    order: 8,
    name: 'Physical Production & Logistics',
    shortName: 'Production',
    category: 'operations',
    holds: 'Call sheets, stages, locations, rental gear, scheduling, and day-to-day coordination.',
    actors: ['Line Producers', '1st ADs', 'Location Managers', 'Rental Houses', 'Stage Operators'],
    outgoingFlows: [
      { targetId: 'talent', label: 'Turnovers & Set Logs', friction: 'Missing camera logs or late schedule shifts compress post-production time.' },
      { targetId: 'finance', label: 'Invoices & Cost Codes', friction: 'Fragmented approvals across inboxes slow vendor and crew payments.' },
    ],
    relatedRoute: '/opportunities',
    relatedLabel: 'See Scenario B: Underutilized Resources',
  },
  {
    id: 'talent',
    order: 9,
    name: 'Talent, Crew, Post & Tech Craft',
    shortName: 'Craft & Tech',
    category: 'operations',
    holds: 'Performance, technical craft, VFX, sound mixing, localization, and software pipelines.',
    actors: ['Performers', 'Crew Technicians', 'VFX & Post', 'Sound Studios', 'Localization'],
    outgoingFlows: [
      { targetId: 'sectors', label: 'Finished Assets', friction: 'Regional craft pools can remain invisible to studios relying on metro referral loops.' },
      { targetId: 'production', label: 'Availability & Specs', friction: 'Unclear technical specs and informal hiring create rework risk.' },
    ],
    relatedRoute: '/problems',
    relatedLabel: 'Inspect Post-Production & Talent Hypotheses',
  },
  {
    id: 'rights',
    order: 10,
    name: 'Rights, Legal & Collecting Societies',
    shortName: 'Rights & Legal',
    category: 'foundation',
    holds: 'Chain-of-title, contracts, sync licenses, performer terms, and royalty administration.',
    actors: ['Counsel', 'Business Affairs', 'Collecting Societies', 'Rights Admins'],
    outgoingFlows: [
      { targetId: 'commerce', label: 'Cleared Rights', friction: 'Incomplete cue sheets or missing identifiers delay or misroute royalties.' },
      { targetId: 'finance', label: 'Title Assurance', friction: 'Ambiguous legacy clauses slow acquisition and completion diligence.' },
    ],
    relatedRoute: '/opportunities',
    relatedLabel: 'See Scenario C: Revenue Intelligence',
  },
  {
    id: 'finance',
    order: 11,
    name: 'Finance, Risk & Accounting',
    shortName: 'Finance',
    category: 'foundation',
    holds: 'Equity, debt, grants, insurance, completion guarantees, payroll, and accounting.',
    actors: ['Financiers', 'Insurers', 'Completion Bonders', 'Accountants', 'Payroll'],
    outgoingFlows: [
      { targetId: 'sectors', label: 'Project Capital', friction: 'Investors hesitate to back original projects lacking comparable risk visibility.' },
      { targetId: 'production', label: 'Milestone Releases', friction: 'Disconnected accounting holds up vendor and crew disbursements.' },
    ],
    relatedRoute: '/problems',
    relatedLabel: 'Inspect Payment Latency Hypothesis',
  },
  {
    id: 'governance',
    order: 12,
    name: 'Regulators, Guilds & Training',
    shortName: 'Governance',
    category: 'foundation',
    holds: 'Permits, subsidies, certification, labor norms, arbitration, and craft education.',
    actors: ['Film Commissions', 'Municipal Bodies', 'Guilds & Unions', 'Film Schools'],
    outgoingFlows: [
      { targetId: 'production', label: 'Permits & Rebates', friction: 'Multiple separate clearances and slow rebate audits create cash-flow drag.' },
      { targetId: 'talent', label: 'Standards & Training', friction: 'Curricula and emerging tech pipelines (virtual production, Atmos, AI) drift apart.' },
    ],
    relatedRoute: '/coordination',
    relatedLabel: 'Explore Governance & Handoff Context',
  },
];

export const ECOSYSTEM_FEDERATION = {
  note: 'Entertainment is not one single market or a closed list of roles. Below is a non-exhaustive sample of sectors and regional contexts used to anchor DIGISYNQ’s illustrative analysis.',
  sectorsList: [
    'Feature Film', 'Independent & Short Film', 'Episodic Streaming', 'Factual & Unscripted TV',
    'Linear Broadcast', 'Music & Publishing', 'Live Concerts & Touring', 'Theatre',
    'Animation & VFX', 'Gaming & Interactive', 'Creator Economy', 'Branded Content',
    'Comics & Graphic IP', 'Radio & Podcasting', 'Sports Media', 'Immersive / XR',
    'Location-Based Entertainment', 'Dubbing & Localization', 'Multiplex & Single-Screen Exhibition',
    'Film Commissions', 'Rental Facilities', 'Insurance & Bonding', 'Collecting Societies', 'Film Education',
  ],
  regionalRealities: [
    {
      name: 'High-Capital Commercial Hubs',
      note: 'Intense competition for recognizable talent, capital, and peak release dates—often overshadowing smaller productions.',
    },
    {
      name: 'Distinct Regional Studio Ecosystems',
      note: 'Markets such as Telugu, Tamil, Malayalam, and Kannada industries operate with distinct financing, fandom, and release dynamics.',
    },
    {
      name: 'Underserved & Vernacular Economies',
      note: 'Smaller-language industries often run with leaner institutional infrastructure and limited visibility in national trade summaries.',
    },
    {
      name: 'Non-Metro Workforce & Diaspora Audiences',
      note: 'Technicians outside major hubs supply substantial craft, while overseas communities shape demand that domestic plans sometimes overlook.',
    },
  ],
};
