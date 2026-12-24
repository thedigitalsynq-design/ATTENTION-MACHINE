export interface NavRoute {
  path: string;
  label: string;
  title: string;
  description: string;
}

export const NAV_ROUTES: NavRoute[] = [
  {
    path: '/',
    label: 'Home',
    title: 'DIGISYNQ — Entertainment Ecosystem Coordination & Intelligence Concept',
    description:
      'An early-stage, asset-light concept exploring how entertainment participants can see shared dependencies, diagnose coordination friction, and make better-informed decisions.',
  },
  {
    path: '/ecosystem',
    label: 'Ecosystem',
    title: 'The Ecosystem — DIGISYNQ',
    description:
      'An adaptable map of illustrative entertainment domains, resource flows, perspective gaps, and regional contexts.',
  },
  {
    path: '/problems',
    label: 'Frictions',
    title: 'Industry Frictions & Hypotheses — DIGISYNQ',
    description:
      'Recurring coordination hypotheses, dependency blast-radius illustrations, and interactive readiness checks requiring empirical validation.',
  },
  {
    path: '/intelligence',
    label: 'How It Works',
    title: 'How DIGISYNQ Works — DIGISYNQ',
    description:
      'The proposed analytical approach: feedback-loop framing, signal intake design, and an explicit evidence confidence ladder.',
  },
  {
    path: '/opportunities',
    label: 'Scenarios',
    title: 'Illustrative Industry Scenarios — DIGISYNQ',
    description:
      'Four interactive, hypothetical cinema and entertainment scenarios exploring constraints, dependencies, tradeoffs, and uncertainties.',
  },
  {
    path: '/coordination',
    label: 'Coordination',
    title: 'Coordination & Handoffs — DIGISYNQ',
    description:
      'Proposed need-to-capability alignment concepts, a searchable 30-role illustrative handoff guide, and eight coordination domains.',
  },
  {
    path: '/impact',
    label: 'About',
    title: 'About, Maturity & Boundaries — DIGISYNQ',
    description:
      'Honest project status distinguishing implemented local demos from conceptual proposals, adoption constraints, and trust commitments.',
  },
];

export const VALID_PATHS = new Set(NAV_ROUTES.map((r) => r.path));

// Legacy alias support for hash links
export const ROUTE_ALIASES: Record<string, string> = {
  '/scenarios': '/opportunities',
  '/frictions': '/problems',
  '/how-it-works': '/intelligence',
  '/about': '/impact',
};

export function resolveRoute(raw: string): string {
  const cleaned = raw.replace(/^#/, '').split('?')[0] || '/';
  if (VALID_PATHS.has(cleaned)) return cleaned;
  if (ROUTE_ALIASES[cleaned]) return ROUTE_ALIASES[cleaned];
  return '/';
}
