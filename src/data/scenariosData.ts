export interface AssumptionOption {
  id: string;
  label: string;
  shiftSummary: string;
  bottleneckStatus: 'Contained' | 'Strained' | 'High Risk';
  practicalEffect: string;
  caveat: string;
}

export interface IndustryScenario {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  accent: string;
  context: string;
  participants: string[];
  constraints: string[];
  dependencies: string[];
  availableResources: string[];
  coordinationGaps: string[];
  analyticalApproach: string;
  responseOptions: string[];
  tradeoffs: string[];
  limitations: string[];
  outcomeIndicators: string[];
  assumptionPrompt: string;
  assumptions: AssumptionOption[];
}

export const INDUSTRY_SCENARIOS: IndustryScenario[] = [
  {
    id: 'distribution-coordination',
    code: 'Scenario A',
    title: 'Film Distribution Coordination',
    shortTitle: 'Distribution',
    accent: '#38BDF8',
    context:
      'An independent regional-language feature finishes festival screenings and prepares for limited theatrical release across its home state and two metro cities.',
    participants: [
      'Producer & rights holder',
      'Regional distributor & sales agent',
      'Multiplex & single-screen bookers',
      'Local marketing team & community organizers',
      'Subtitle/DCP delivery vendor',
    ],
    constraints: [
      'Limited prints-and-advertising budget relative to major studio releases.',
      'Fixed exhibition costs (such as digital projection fees and certification expenses).',
      'Competing wide-release tentpoles claiming prime evening slots.',
      'Short theatrical window before streaming holdback negotiations begin.',
    ],
    dependencies: [
      'Censor certification and final DCP/subtitle delivery must clear before screen locking.',
      'Local publicity needs confirmed showtimes early enough to sell opening weekend.',
      'Exhibitors commit screens based on perceived opening-day occupancy risk.',
    ],
    availableResources: [
      'Local film clubs, college groups, and diaspora community lists.',
      'Off-peak weekday or morning screen inventory sitting underused.',
      'Festival press coverage and cast availability for targeted Q&As.',
    ],
    coordinationGaps: [
      'Booking managers lack credible advance demand signals for non-franchise titles.',
      'Community outreach runs separately from ticketing links, preventing attribution.',
      'Delivery delays in localized subtitles compress promotional lead times.',
    ],
    analyticalApproach:
      'Map release prerequisites on a single backward schedule from target opening date, pair off-peak exhibitor slots with verifiable pre-commitment interest, and track where fixed fees outweigh realistic seat revenue.',
    responseOptions: [
      'Run smaller, pre-committed community screenings to prove occupancy before requesting wider slots.',
      'Stagger city rollouts so cast publicity and word-of-mouth move sequentially instead of diluting spend.',
      'Negotiate hybrid revenue-share or reduced fixed charges for off-peak showtimes where permitted.',
    ],
    tradeoffs: [
      'Staggered rollouts lower upfront ad spend but risk piracy or audience loss from online spoilers.',
      'Pre-committed community shows lower exhibitor risk but require manual organizing effort.',
      'Delaying release to align better screens can push back streaming payments and interest costs.',
    ],
    limitations: [
      'Pre-booking interest does not guarantee repeat attendance or broader mainstream demand.',
      'Major cinema chains may be unwilling to alter standardized programming templates for small films.',
      'No real box-office or ticketing API integration exists in this prototype.',
    ],
    outcomeIndicators: [
      'Lead time between final DCP delivery and confirmed showtime lock.',
      'Average occupancy rate during initial committed screenings vs. unassisted slots.',
      'Net marketing cost per redeemed ticket.',
      'Variance between projected and actual exhibitor settlements.',
    ],
    assumptionPrompt: 'Test how one planning assumption shifts the release outlook (illustrative):',
    assumptions: [
      {
        id: 'late-delivery',
        label: 'Subtitles/DCP arrive 3 days before release',
        shiftSummary: 'Showtime locks slip; community marketing misses its booking window.',
        bottleneckStatus: 'High Risk',
        practicalEffect:
          'Even strong local interest fails to convert if tickets go live only 24–48 hours before screening.',
        caveat: 'Assumes exhibitors enforce strict delivery cutoffs before opening advance booking.',
      },
      {
        id: 'staggered-advance',
        label: 'Locked master + 3-week advance local slots',
        shiftSummary: 'Community organizers can pre-sell baseline seats before week-one review.',
        bottleneckStatus: 'Contained',
        practicalEffect:
          'Clear ticket links and early Q&A scheduling give booking managers concrete signals before holdovers are decided.',
        caveat: 'Does not overcome weak word-of-mouth or competing holiday tentpole openings.',
      },
      {
        id: 'wide-untested',
        label: 'Simultaneous wide release without pre-demand',
        shiftSummary: 'Fixed fees and ad spend spike before audience fit is verified.',
        bottleneckStatus: 'Strained',
        practicalEffect:
          'Early low occupancy across dispersed screens triggers rapid show reductions after day three.',
        caveat: 'Some star-driven regional titles still justify wide launches through pre-existing fan bases.',
      },
    ],
  },
  {
    id: 'underutilized-resources',
    code: 'Scenario B',
    title: 'Underutilized Production Resources',
    shortTitle: 'Resources',
    accent: '#2DD4BF',
    context:
      'A mid-sized city hosts soundstages, post-production suites, camera packages, and experienced technicians whose calendars swing between overbooking and multi-week idle gaps.',
    participants: [
      'Stage & facility operators',
      'Equipment rental houses',
      'Independent & episodic line producers',
      'Freelance crew & regional post specialists',
      'Insurance & transport providers',
    ],
    constraints: [
      'Production schedules shift unpredictably due to financing, weather, or talent dates.',
      'Rental pricing and technical specifications are rarely standardized or comparable.',
      'Specialized gear requires insurance coverage and verified operator competence.',
    ],
    dependencies: [
      'Shoot holds cascade into equipment reservations, transport, and crew availability.',
      'Sharing an idle stage requires matching power, soundproofing, rigging, and access specs.',
      'Remote post capacity depends on secure file transfer and agreed pipeline formats.',
    ],
    availableResources: [
      'Dark days between scheduled shoots on stages and grading suites.',
      'Local technicians seeking steady work between major productions.',
      'Older but reliable camera and lighting inventory suited to smaller shoots.',
    ],
    coordinationGaps: [
      'Availability sits in phone logs and private spreadsheets rather than comparable schedules.',
      'Small productions cannot see standby discounts; facilities lack visibility into upcoming short shoots.',
      'Last-minute cancellations leave no structured backfill path.',
    ],
    analyticalApproach:
      'Compare true idle windows against short-cycle demand (ads, pickups, indie blocks, student/test shoots) while mapping insurance, spec compatibility, and turnaround costs required to reuse capacity safely.',
    responseOptions: [
      'Publish standardized technical spec packs and rolling availability windows for short-notice bookings.',
      'Offer structured standby tiers for pickup shoots or independent crews with pre-cleared insurance.',
      'Coordinate pooled regional post-production handoffs using agreed pipeline test shots.',
    ],
    tradeoffs: [
      'Short-notice standby discounts fill idle days but risk anchoring lower rates with regular clients.',
      'Sharing calendar visibility exposes low utilization, which some operators prefer to keep private.',
      'Turnaround labor between overlapping bookings can erode margin on short rentals.',
    ],
    limitations: [
      'Some idle periods are intentional for maintenance, prep, or holding dates for higher-margin shoots.',
      'Live utilization data requires voluntary participation from competing facilities.',
      'Standardized booking terms alone do not protect equipment from uninsured damage.',
    ],
    outcomeIndicators: [
      'Ratio of fillable dark days converted to paid bookings net of turnaround cost.',
      'Hours spent sourcing comparable stage/gear specifications.',
      'Frequency of last-minute schedule conflicts after confirming soft vs. hard holds.',
    ],
    assumptionPrompt: 'Test how booking flexibility affects idle capacity (illustrative):',
    assumptions: [
      {
        id: 'soft-holds',
        label: 'Unbounded unpaid soft holds dominate calendars',
        shiftSummary: 'Facilities appear booked while remaining physically empty.',
        bottleneckStatus: 'High Risk',
        practicalEffect:
          'Other viable short shoots get turned away because tentative dates have no challenge or release clock.',
        caveat: 'Large productions often require hold flexibility during financing close.',
      },
      {
        id: 'timed-holds',
        label: 'Clear hold expiry + standardized spec packs',
        shiftSummary: 'True open windows become visible early enough for short-cycle shoots.',
        bottleneckStatus: 'Contained',
        practicalEffect:
          'Pickups, commercial shoots, and indie teams can match compatible stages without lengthy back-and-forth.',
        caveat: 'Only works if both operators and producers honor release deadlines consistently.',
      },
      {
        id: 'zero-buffer',
        label: 'Back-to-back bookings with no prep buffer',
        shiftSummary: 'Utilization rises on paper, but maintenance and overtime risks climb.',
        bottleneckStatus: 'Strained',
        practicalEffect:
          'A single delayed wrap forces emergency gear substitutions and damages vendor trust.',
        caveat: 'High-turnaround stages need dedicated reset crews to sustain tight scheduling.',
      },
    ],
  },
  {
    id: 'revenue-intelligence',
    code: 'Scenario C',
    title: 'Revenue Intelligence & Rights Leakage',
    shortTitle: 'Revenue',
    accent: '#F59E0B',
    context:
      'A multi-language series earns revenue from theatrical/broadcast windows, streaming licensing, music airplay, and brand integrations—yet creators and investors cannot reconcile one clear earnings picture.',
    participants: [
      'Production company & investors',
      'Composers, lyricists & music publishers',
      'Collecting societies & rights administrators',
      'Broadcasters, OTT platforms & aggregators',
      'Production accountants & legal counsel',
    ],
    constraints: [
      'Commercial confidentiality prevents platforms from disclosing full user-level data.',
      'Legacy contracts often use inconsistent definitions of net receipts and deductible expenses.',
      'Reporting arrives on different calendars across territories and revenue channels.',
    ],
    dependencies: [
      'Accurate royalty payouts depend on clean identifiers (e.g., ISRC, ISAN, IPI) captured at delivery.',
      'Recoupment waterfall calculations rely on consistent cost-code definitions agreed pre-release.',
      'Audit disputes escalate when underlying contracts and cue sheets live in separate archives.',
    ],
    availableResources: [
      'Standardized music/media identifier systems that already exist internationally.',
      'Delivery QC checklists where missing credits can be flagged prior to release.',
      'Model plain-language reporting summaries agreed by legal/finance teams.',
    ],
    coordinationGaps: [
      'Split sheets and music metadata are often finalized after release rather than at recording.',
      'Different stakeholders track revenue in incompatible spreadsheets with mismatched naming.',
      'No shared discrepancy log distinguishes clerical metadata error from actual non-payment.',
    ],
    analyticalApproach:
      'Separate data-access barriers (confidential platform metrics) from fixable administrative failures (missing identifiers, inconsistent reporting templates, late split sheets). Focus first on what participants already have the right to reconcile.',
    responseOptions: [
      'Require complete cue sheets and signed split agreements as a standard delivery-QC gate.',
      'Adopt one shared revenue-reporting summary template separating gross receipts, fees, and reserves.',
      'Introduce periodic metadata reconciliation reviews before suspense-account backlogs grow.',
    ],
    tradeoffs: [
      'Stricter delivery QC can briefly slow release handoffs if credits are negotiated late.',
      'Transparent recoupment summaries reduce investor friction but increase upfront accounting rigor.',
      'Smaller labels may lack staff time to digitize older catalog metadata.',
    ],
    limitations: [
      'Metadata cleanup cannot force platforms to share proprietary recommendation or churn metrics.',
      'Legal disputes over ambiguous historical contracts still require qualified counsel or arbitration.',
      'DIGISYNQ does not possess live royalty society or broadcaster log access.',
    ],
    outcomeIndicators: [
      'Percentage of delivered cues carrying complete, verified creator identifiers at launch.',
      'Median days to resolve reporting discrepancies between producer and society/distributor.',
      'Reduction in late post-release credit amendments.',
    ],
    assumptionPrompt: 'Test when attribution metadata is finalized (illustrative):',
    assumptions: [
      {
        id: 'post-release',
        label: 'Splits & cue sheets chased after broadcast',
        shiftSummary: 'Discrepancies accumulate across multiple distributors and territories.',
        bottleneckStatus: 'High Risk',
        practicalEffect:
          'Missing or misspelled credits route payouts into unassigned holding pools that take months or years to untangle.',
        caveat: 'Re-work is especially costly when freelance collaborators move onto new projects.',
      },
      {
        id: 'recording-gate',
        label: 'Splits signed at recording + checked at QC',
        shiftSummary: 'Downstream reporting errors become far easier to spot early.',
        bottleneckStatus: 'Contained',
        practicalEffect:
          'Clean identifiers flow consistently to broadcasters, aggregators, and collecting societies before airdate.',
        caveat: 'Still relies on societies and platforms processing incoming metadata accurately.',
      },
      {
        id: 'partial-audit',
        label: 'Manual annual reconciliation only',
        shiftSummary: 'Errors are eventually noticed but slow cash flow for smaller creators.',
        bottleneckStatus: 'Strained',
        practicalEffect:
          'Independent composers and writers carry the lag while waiting for annual adjustment cycles.',
        caveat: 'Better than no audit, yet leaves liquidity uneven throughout the year.',
      },
    ],
  },
  {
    id: 'creative-commercial-alignment',
    code: 'Scenario D',
    title: 'Creative & Commercial Alignment',
    shortTitle: 'Alignment',
    accent: '#A78BFA',
    context:
      'A scripted drama develops strong creative momentum, yet commissioning executives, financiers, directors, and post-production leads hold conflicting assumptions about scope, audience, and budget.',
    participants: [
      'Writer, showrunner & director',
      'Producer & line producer',
      'Commissioning executive & financiers',
      'VFX / post-production supervisor',
      'Audience research / marketing lead',
    ],
    constraints: [
      'Creative ambition (locations, visual effects, episode length) evolves during drafting and shoots.',
      'Financing caps and delivery dates remain rigid once greenlit.',
      'Multiple reviewers offer conflicting notes without a unified decision owner.',
    ],
    dependencies: [
      'Major script changes impact location permits, cast schedules, and VFX shot counts simultaneously.',
      'Late picture-lock decisions compress sound mixing, color grading, and localization.',
      'Marketing positioning depends on clarity around core tone and target audience early on.',
    ],
    availableResources: [
      'Early script breakdowns and rough VFX pre-visualization before cameras roll.',
      'Clear decision-rights charters naming who owns creative vs. budget calls.',
      'Structured change-order logs linking creative revisions to schedule and cost.',
    ],
    coordinationGaps: [
      'Feedback arrives from separate rooms without reconciling cost or schedule impact.',
      'Post-production and localization leads are brought in too late to flag feasibility limits.',
      'Teams confuse protecting the story with avoiding practical scope conversations.',
    ],
    analyticalApproach:
      'Make creative-vs-commercial tradeoffs explicit before principal photography: separate non-negotiable story essentials from high-cost/low-impact elements, and attach a quick impact check to major late changes.',
    responseOptions: [
      'Run a joint pre-greenlight breakdown including director, line producer, VFX, and marketing.',
      'Name one consolidated notes owner per milestone so writers stop juggling contradictory briefs.',
      'Use written change-impact memos whenever post-lock revisions affect time, overtime, or quality.',
    ],
    tradeoffs: [
      'Upfront joint planning adds time in pre-production and feels restrictive if over-bureaucratized.',
      'Strict change gates curb budget overruns but can suppress genuine on-set creative discovery.',
      'Testing concepts early helps flag audience confusion, though excessive testing can flatten originality.',
    ],
    limitations: [
      'Artistic resonance cannot be reduced to spreadsheets or predictive metrics.',
      'Commercial uncertainty remains inherent to original storytelling even with disciplined planning.',
      'Alignment processes only work when senior decision-makers respect the same rules they set.',
    ],
    outcomeIndicators: [
      'Number of uncosted major scope changes introduced after script lock.',
      'Frequency of conflicting revision requests issued to writers/editors.',
      'Schedule cushion preserved for post-production, sound, and localization.',
    ],
    assumptionPrompt: 'Test how late creative changes are handled (illustrative):',
    assumptions: [
      {
        id: 'informal-changes',
        label: 'Ad-hoc revisions passed verbally without impact check',
        shiftSummary: 'Budget creep and compressed finishing windows emerge late.',
        bottleneckStatus: 'High Risk',
        practicalEffect:
          'Small individual requests accumulate until post/VFX teams absorb heavy overtime near the delivery deadline.',
        caveat: 'Some directors rely on improvisation for tone—meaning the goal is visibility, not banning discovery.',
      },
      {
        id: 'impact-logged',
        label: 'Visible change-impact check + protected reserve',
        shiftSummary: 'Creative discovery continues while tradeoffs stay deliberate.',
        bottleneckStatus: 'Contained',
        practicalEffect:
          'Leadership chooses consciously where to spend reserve days or money—protecting core scenes and crew turnaround.',
        caveat: 'Requires discipline from both executives and department leads during high-pressure shoot weeks.',
      },
      {
        id: 'over-locked',
        label: 'Rigid lock prohibiting any iteration after greenlight',
        shiftSummary: 'Schedules stay predictable, yet storytelling quality may suffer.',
        bottleneckStatus: 'Strained',
        practicalEffect:
          'Blocking sensible adjustments spotted during rehearsals or dailies can hurt the finished work’s cultural value.',
        caveat: 'Appropriate for fixed live-broadcast formats, less suited to ambitious narrative cinema.',
      },
    ],
  },
];
