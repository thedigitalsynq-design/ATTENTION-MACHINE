export interface EcosystemLayerNode {
  id: string;
  order: number;
  name: string;
  shortName: string;
  category: 'demand' | 'creation' | 'operations' | 'foundation';
  holds: string;
  actors: string[];
  outgoingFlows: { targetId: string; label: string; friction: string }[];
}

export const ECOSYSTEM_LAYERS: EcosystemLayerNode[] = [
  {
    id: 'audiences',
    order: 1,
    name: 'Audiences, Fandom & Communities',
    shortName: 'Audiences & Fandom',
    category: 'demand',
    holds: 'Attention, cultural interpretation, community endurance, and primary commercial demand.',
    actors: ['Cinema Goers', 'OTT Viewers', 'Music Listeners', 'Gamers', 'Fan Communities', 'Diaspora'],
    outgoingFlows: [
      { targetId: 'exhibition', label: 'Ticket & Subscription Demand', friction: 'Aggregated view hides regional/linguistic preferences.' },
      { targetId: 'marketing', label: 'Engagement & Reception Signals', friction: 'Community reception is lost in translation back to creators.' },
    ],
  },
  {
    id: 'exhibition',
    order: 2,
    name: 'Exhibition & Distribution Gateways',
    shortName: 'Distribution & Exhibition',
    category: 'demand',
    holds: 'Discovery algorithms, release windows, screen allocation, and behavioral viewership data.',
    actors: ['OTT Platforms', 'Multiplex Chains', 'Single Screens', 'TV Networks', 'FAST Channels', 'Sales Agents'],
    outgoingFlows: [
      { targetId: 'commerce', label: 'Box Office & Usage Logs', friction: 'Opaque viewership metrics and manual cinema reporting.' },
      { targetId: 'ip', label: 'Commissioning & Holdbacks', friction: 'Algorithmic discovery favors tentpoles over niche regional work.' },
    ],
  },
  {
    id: 'marketing',
    order: 3,
    name: 'Marketing, PR & Attribution',
    shortName: 'Marketing & Attribution',
    category: 'demand',
    holds: 'Campaign flights, media inventory, cultural criticism, and launch momentum.',
    actors: ['PR Agencies', 'Media Planners', 'Social Networks', 'Trade Critics', 'Ad Exchanges'],
    outgoingFlows: [
      { targetId: 'audiences', label: 'Trailers & Awareness', friction: 'Cannot attribute whether billboards or viral clips drove ticket sales.' },
      { targetId: 'sectors', label: 'Launch Feedback', friction: 'Post-mortems arrive months too late to iterate.' },
    ],
  },
  {
    id: 'commerce',
    order: 4,
    name: 'Commerce, Ticketing & Monetization',
    shortName: 'Commerce & Ticketing',
    category: 'demand',
    holds: 'Primary ticketing, brand integrations, merchandising, and secondary syndication rails.',
    actors: ['Ticketing Platforms', 'Brand Sponsors', 'Merchandising', 'Syndication Desks'],
    outgoingFlows: [
      { targetId: 'finance', label: 'Settlement & Net Receipts', friction: '90-day distributor payouts starve production working capital.' },
      { targetId: 'rights', label: 'Royalty Pool Data', friction: 'Unreconciled ad and secondary monetization streams.' },
    ],
  },
  {
    id: 'ip',
    order: 5,
    name: 'Content IP & Story Pipeline',
    shortName: 'Content IP & Story',
    category: 'creation',
    holds: 'Original scripts, books, comic IP, music masters, and franchise universes.',
    actors: ['IP Originators', 'Screenwriters', 'Authors', 'Showrunners', 'Story Editors', 'Composers'],
    outgoingFlows: [
      { targetId: 'sectors', label: 'Greenlit Packages', friction: 'Commissioning relies on insider referrals rather than full-field visibility.' },
      { targetId: 'rights', label: 'Chain-of-Title & Splits', friction: 'Verbal agreements and late split sheets stall acquisitions.' },
    ],
  },
  {
    id: 'creators',
    order: 6,
    name: 'Creator Economy & Digital-First',
    shortName: 'Creator Economy',
    category: 'creation',
    holds: 'High-velocity decentralized production and direct audience relationships.',
    actors: ['YouTubers', 'Podcasters', 'Streamers', 'MCNs', 'Indie Digital Studios'],
    outgoingFlows: [
      { targetId: 'audiences', label: 'Direct Community Loops', friction: 'Platform dependency traps creator revenue behind shifting algorithms.' },
      { targetId: 'ip', label: 'Crossover IP', friction: 'Commercial terms rarely reconcile between digital and theatrical.' },
    ],
  },
  {
    id: 'sectors',
    order: 7,
    name: 'Vertical Sectors & Producers',
    shortName: 'Vertical Sectors',
    category: 'creation',
    holds: 'Medium-specific packaging across film, episodic, music, live events, gaming, and LBE.',
    actors: ['Film Studios', 'Episodic Producers', 'Music Labels', 'Live Promoters', 'Game Studios'],
    outgoingFlows: [
      { targetId: 'production', label: 'Approved Scope & Schedule', friction: 'Shooting begins before script lock, permits, or VFX specs are finalized.' },
      { targetId: 'exhibition', label: 'Master Deliverables', friction: '27 disconnected tools with no universal delivery-ready standard.' },
    ],
  },
  {
    id: 'production',
    order: 8,
    name: 'Physical Production & Logistics',
    shortName: 'Physical Production',
    category: 'operations',
    holds: 'Call sheets, crew scheduling, locations, stages, equipment rentals, and on-set execution.',
    actors: ['Line Producers', '1st ADs', 'Location Managers', 'Equipment Houses', 'Stage Operators'],
    outgoingFlows: [
      { targetId: 'talent', label: 'Plates, Logs & Turnovers', friction: 'Missing camera logs and late turnovers trigger massive post overtime.' },
      { targetId: 'finance', label: 'Cost Codes & Invoices', friction: 'Paper POs and inbox-trapped approvals delay crew payments 90-120 days.' },
    ],
  },
  {
    id: 'talent',
    order: 9,
    name: 'Talent, Crew & Tech Infrastructure',
    shortName: 'Talent, Crew & Tech',
    category: 'operations',
    holds: 'Operational craft knowledge, VFX/post pipelines, cloud render, and AI workflows.',
    actors: ['Performers', 'Craft Technicians', 'VFX & Post Houses', 'Sound Studios', 'Cloud/AI Vendors'],
    outgoingFlows: [
      { targetId: 'sectors', label: 'Finished Craft & Assets', friction: 'Unrecognized regional craft sits idle while studios report shortages.' },
      { targetId: 'production', label: 'Availability & Specs', friction: 'Hiring runs on closed WhatsApp circles instead of verified credentials.' },
    ],
  },
  {
    id: 'rights',
    order: 10,
    name: 'Rights, Legal & Collecting Societies',
    shortName: 'Rights & Legal',
    category: 'foundation',
    holds: 'Chain-of-title, copyright registries, sync licenses, holdbacks, and royalty societies.',
    actors: ['Entertainment Counsel', 'Business Affairs', 'IPRS / ISRA / PROs', 'Anti-Piracy Units'],
    outgoingFlows: [
      { targetId: 'commerce', label: 'Cleared Exploitation Rights', friction: 'Broken cue sheets and missing ISRC/ISAN tags lose 40%+ of royalties.' },
      { targetId: 'finance', label: 'Collateral Verification', friction: 'Ambiguous net-profit clauses trigger multi-year civil disputes.' },
    ],
  },
  {
    id: 'finance',
    order: 11,
    name: 'Finance & Capital Architecture',
    shortName: 'Finance & Capital',
    category: 'foundation',
    holds: 'Equity, debt, slate funds, completion bonds, minimum guarantees, and escrow.',
    actors: ['PE / Slate Funds', 'Completion Bonders', 'Underwriters', 'Production Accountants'],
    outgoingFlows: [
      { targetId: 'sectors', label: 'Development & Production Capital', friction: 'Capital only reaches legible problems; description is often the bottleneck.' },
      { targetId: 'production', label: 'Milestone Drawdowns', friction: 'Disconnected accounting holds up vendor and crew disbursements.' },
    ],
  },
  {
    id: 'governance',
    order: 12,
    name: 'Governance, Guilds, Regulators & Training',
    shortName: 'Governance & Guilds',
    category: 'foundation',
    holds: 'Permits, tax incentives, labor standards, dispute arbitration, and talent incubators.',
    actors: ['Film Commissions', 'Municipal Authorities', 'Technicians Unions', 'Guilds', 'Film Institutes'],
    outgoingFlows: [
      { targetId: 'production', label: 'Permits & Compliance', friction: '7 separate permits per exterior shoot; 18-month tax rebate audits.' },
      { targetId: 'talent', label: 'Standards & Protection', friction: 'Rival guilds fragment collective policy and worker protection.' },
    ],
  },
];

export interface EpistemicActor {
  id: string;
  title: string;
  members: string;
  whatTheyHold: string;
  whatTheyLack: string;
  synqBridge: string;
  accent: string;
}

export const FOUR_ACTOR_MODEL: EpistemicActor[] = [
  {
    id: 'experiencers',
    title: 'The People Who Experience Problems',
    members: 'Freelancers, camera crew, writers, regional creators, background artists, audiences',
    whatTheyHold: 'The earliest, most accurate operational signal of where systems break in daily practice.',
    whatTheyLack: 'Access to decision-makers and diagnostic framing—their reports are often dismissed as isolated complaints.',
    synqBridge: 'Consent-bound, multilingual Listening Engine that protects identity while normalizing lived signals.',
    accent: '#F59E0B',
  },
  {
    id: 'understanders',
    title: 'The People Who Understand Problems',
    members: 'Line producers, guild arbitrators, researchers, legal scholars, veteran operators',
    whatTheyHold: 'Deep mechanistic understanding of why breakdowns recur across contracts, cash flow, and workflows.',
    whatTheyLack: 'Cross-project empirical data to prove patterns early before they become expensive crises.',
    synqBridge: 'Relational ontologies, corroboration clustering, and causal inference models.',
    accent: '#38BDF8',
  },
  {
    id: 'capabilities',
    title: 'The People Who Possess Capabilities',
    members: 'VFX/post studios, fintech escrow builders, verified regional talent, sovereign tech teams',
    whatTheyHold: 'Tools, craft, and infrastructure capable of resolving systemic bottlenecks.',
    whatTheyLack: 'Visibility into validated industry needs and integration into daily production workflows.',
    synqBridge: 'Direct matching to verified structural choke points and pilot-ready studio cohorts.',
    accent: '#2DD4BF',
  },
  {
    id: 'actors',
    title: 'The People Who Can Act',
    members: 'Studio heads, commissioning editors, completion bonders, state film boards, investors',
    whatTheyHold: 'Authority, underwriting power, and capital to change defaults at scale.',
    whatTheyLack: 'Representative visibility—they act on the small, loud, metropolitan fraction they can see.',
    synqBridge: 'De-risked intervention pilots backed by audited baselines and clear incentive alignment.',
    accent: '#10B981',
  },
];

export const ECOSYSTEM_FEDERATION = {
  sectorsCount: '26+',
  sectorsList: [
    'Feature Film', 'Independent & Short Film', 'Episodic Streaming & OTT', 'Unscripted & Factual TV',
    'Linear Broadcast', 'Music & Audio Rights', 'Live Concerts & Touring', 'Theatre & Musical Theatre',
    'Animation & VFX', 'Gaming & Interactive', 'Creator Economy', 'Advertising & Branded Content',
    'Comics & Graphic IP', 'Radio & Podcasting', 'Sports Media', 'VR / AR / Immersive',
    'Location-Based Entertainment', 'Home Video & Physical Media', 'Dubbing & Localization',
    'Exhibition & Multiplexes', 'Single-Screen Circuits', 'Film Commissions & Policy',
    'Equipment & Stage Rentals', 'Completion Bonding & Insurance', 'Collecting Societies (PROs)', 'Film Education & Incubators',
  ],
  regionalRealities: [
    { name: 'Hindi Commercial Hub', note: 'High capital concentration and intense internal competition for stars, capital, and screens.' },
    { name: 'South Indian Industries (Telugu, Tamil, Malayalam, Kannada)', note: 'Distinct studio architectures, theatrical-first economics, and single-window shoot innovations.' },
    { name: 'Regional & Underserved Languages', note: 'Marathi, Bengali, Punjabi, Assamese, Odia, Bhojpuri, and 15+ vernacular economies often invisible in national data.' },
    { name: 'Non-Metro Workforce & Diaspora', note: 'Tier-2/3 production hubs supplying workforce without infrastructure, plus overseas diaspora shaping demand.' },
  ],
};
