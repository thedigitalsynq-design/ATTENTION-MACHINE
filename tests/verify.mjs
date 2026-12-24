import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

console.log('1) Checking dead template files are removed...');
for (const dead of [
  'src/App.css',
  'src/assets/hero.png',
  'src/assets/react.svg',
  'src/assets/vite.svg',
  'public/icons.svg',
  'src/components/FlowchartDiagram.tsx',
  'src/data/operatingModel.ts',
]) {
  assert.equal(fs.existsSync(path.join(root, dead)), false, `Dead file still exists: ${dead}`);
}

console.log('2) Checking no fabricated outcome claims remain in src/...');
const forbiddenPatterns = [
  /3\.8x/,
  /-94%/,
  /-92%/,
  /74% of broadcast/,
  /12,000 broadcast hours/,
  /100% counterparty compliance/,
  /100% on-schedule/,
  /100% audit-proof/,
  /8 of 10 tentpole/,
  /50\+ unrelated/,
  /92% decision confidence/,
  /Audited Shifts/,
  /Measured Benchmarks/,
  /zero litigation/i,
  /zero last-minute permit halts/i,
];

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (/\.(ts|tsx|css|html)$/.test(entry.name)) out.push(full);
  }
  return out;
}

for (const file of walk(path.join(root, 'src'))) {
  const text = fs.readFileSync(file, 'utf8');
  for (const pat of forbiddenPatterns) {
    assert.equal(
      pat.test(text),
      false,
      `Forbidden unverified claim ${pat} found in ${path.relative(root, file)}`
    );
  }
}

console.log('3) Checking problem dossiers use honest hypothesis statuses...');
const problemSrc = read('src/data/problemData.ts');
assert.equal(/status:\s*'(Tested Intervention|Established Pattern|Causal Account|Corroborated)'/.test(problemSrc), false);
assert.equal((problemSrc.match(/code:\s*'H-0\d'/g) || []).length, 8, 'Expected 8 hypothesis dossiers');

console.log('4) Checking internal route references resolve to valid NAV_ROUTES...');
const routesSrc = read('src/data/routes.ts');
const validRoutes = new Set([...routesSrc.matchAll(/path:\s*'([^']+)'/g)].map((m) => m[1]));
for (const file of [
  'src/data/ecosystemData.ts',
  'src/data/livingContextData.ts',
  'src/components/EcosystemThread.tsx',
  'src/components/EcosystemSearchModal.tsx',
]) {
  const src = read(file);
  for (const m of src.matchAll(/(?:relatedRoute|nextPath|path):\s*'(\/[^']*)'/g)) {
    assert.equal(validRoutes.has(m[1]), true, `Invalid route ${m[1]} referenced in ${file}`);
  }
}

console.log('5) Checking ecosystem layer IDs and outgoing flow targets...');
const ecoSrc = read('src/data/ecosystemData.ts');
const layerIds = new Set([...ecoSrc.matchAll(/^\s{4}id:\s*'([^']+)'/gm)].map((m) => m[1]));
assert.equal(layerIds.size, 12, 'Expected 12 ecosystem domains');
for (const m of ecoSrc.matchAll(/targetId:\s*'([^']+)'/g)) {
  assert.equal(layerIds.has(m[1]), true, `Broken outgoing targetId: ${m[1]}`);
}

console.log('6) Checking scenario count and 10 required dimensions...');
const scenSrc = read('src/data/scenariosData.ts');
assert.equal((scenSrc.match(/code:\s*'Scenario [A-D]'/g) || []).length, 4, 'Expected Scenarios A-D');
for (const key of [
  'context:',
  'participants:',
  'constraints:',
  'dependencies:',
  'availableResources:',
  'coordinationGaps:',
  'analyticalApproach:',
  'responseOptions:',
  'tradeoffs:',
  'limitations:',
  'outcomeIndicators:',
  'assumptions:',
]) {
  const count = scenSrc.split(key).length - 1;
  assert.ok(count >= 4, `Expected ${key} in all 4 scenarios, found ${count}`);
}

console.log('7) Checking role handoff atlas has 30 roles...');
const handoffSrc = read('src/data/handoffAtlasData.ts');
assert.equal((handoffSrc.match(/^\s{4}id:\s*'[^']+'/gm) || []).length, 30, 'Expected 30 role entries');

console.log('8) Checking knowledge galaxy links...');
const aboutSrc = read('src/data/aboutData.ts');
const galaxyBlock = aboutSrc.slice(aboutSrc.indexOf('KNOWLEDGE_GALAXY_NODES'));
const gIds = new Set([...galaxyBlock.matchAll(/^\s{4}id:\s*'([^']+)'/gm)].map((m) => m[1]));
assert.equal(gIds.size, 6, 'Expected 6 knowledge galaxy nodes');
for (const m of galaxyBlock.matchAll(/connectsTo:\s*\[([^\]]+)\]/g)) {
  for (const target of m[1].matchAll(/'([^']+)'/g)) {
    assert.equal(gIds.has(target[1]), true, `Broken galaxy target: ${target[1]}`);
  }
}

console.log('9) Checking built dist/ artifacts and asset references...');
const distHtml = read('dist/index.html');
for (const req of [
  'dist/index.html',
  'dist/favicon.svg',
  'dist/robots.txt',
  'dist/sitemap.xml',
  'dist/og-image.png',
]) {
  assert.equal(fs.existsSync(path.join(root, req)), true, `Missing dist artifact: ${req}`);
}
for (const m of distHtml.matchAll(/(?:src|href)="\.\/(assets\/[^"]+)"/g)) {
  assert.equal(fs.existsSync(path.join(root, 'dist', m[1])), true, `Missing asset in dist: ${m[1]}`);
}
assert.equal(/canonical" href="https:\/\/thedigitalsynq-design\.github\.io\/ATTENTION-MACHINE\/"/.test(distHtml), true);
assert.equal(distHtml.includes('og-image.png'), true, 'Missing og:image meta tag');
assert.equal(distHtml.includes('summary_large_image'), true, 'Missing summary_large_image twitter card');

console.log('10) Checking accessibility essentials & WCAG 2.2 AA contrast tokens...');
assert.equal(read('src/index.css').includes('prefers-reduced-motion'), true);
assert.equal(read('src/index.css').includes('overflow-x: clip'), true, 'Use overflow-x: clip on body so sticky header works');
assert.equal(read('src/App.tsx').includes('Skip to main content'), true);
assert.equal(read('src/App.tsx').includes('ErrorBoundary'), true);
assert.equal(read('src/components/EcosystemSearchModal.tsx').includes('aria-modal="true"'), true);
assert.equal(read('src/components/Navbar.tsx').includes('translateZ(0)'), true);

// Enforce zero sub-AA slate-500/slate-600/hex text tokens across src/
for (const file of walk(path.join(root, 'src'))) {
  const text = fs.readFileSync(file, 'utf8');
  assert.equal(
    /text-slate-(500|600)|#64748B|#475569/.test(text),
    false,
    `Low-contrast slate token found in ${path.relative(root, file)}`
  );
}

// Compute exact WCAG 2.2 relative luminance contrast ratios for primary palette on #080B12
function lum(hex) {
  const c = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function ratio(fg, bg) {
  const l1 = Math.max(lum(fg), lum(bg));
  const l2 = Math.min(lum(fg), lum(bg));
  return (l1 + 0.05) / (l2 + 0.05);
}
for (const [name, hex] of [
  ['white', '#FFFFFF'],
  ['slate-200', '#E2E8F0'],
  ['slate-300', '#CBD5E1'],
  ['slate-400', '#94A3B8'],
  ['teal', '#2DD4BF'],
  ['sky', '#38BDF8'],
  ['emerald', '#34D399'],
  ['amber', '#F59E0B'],
  ['rose-300', '#FDA4AF'],
  ['violet', '#A78BFA'],
]) {
  const r = ratio(hex, '#080B12');
  assert.ok(r >= 4.5, `Contrast failed AA for ${name} (${hex}): ${r.toFixed(2)}:1`);
}

console.log('11) Checking utility copy/export, pilot blueprint & deep-link support...');
assert.equal(fs.existsSync(path.join(root, 'src/components/CopyButton.tsx')), true);
assert.equal(fs.existsSync(path.join(root, 'src/components/PilotBlueprint.tsx')), true);
assert.equal(fs.existsSync(path.join(root, 'src/data/businessReadinessData.ts')), true);
assert.equal(read('src/components/ScenarioExplorer.tsx').includes('CopyButton'), true);
assert.equal(read('src/components/ScenarioExplorer.tsx').includes('URLSearchParams'), true);
assert.equal(read('src/components/OperationalSafeguards.tsx').includes('CopyButton'), true);
assert.equal(read('src/components/RoleHandoffExplorer.tsx').includes('CopyButton'), true);
assert.equal(read('src/components/PilotBlueprint.tsx').includes('Copy Pilot One-Pager'), true);
assert.equal(read('src/pages/ImpactPage.tsx').includes('PilotBlueprint'), true);

console.log('12) Checking 1,593-entry 35-group stakeholder atlas & perspective mappings...');
const regSrc = read('src/data/stakeholderRegistry.ts');
const regBlocks = [...regSrc.matchAll(/roles:\s*\[([\s\S]*?)\]/g)];
const seenRoles = new Set();
let rawCount = 0;
for (const b of regBlocks) {
  for (const m of b[1].matchAll(/'((?:\\.|[^'\\])*)'/g)) {
    const role = m[1].replace(/\\'/g, "'").trim();
    rawCount++;
    assert.equal(/\b(Role|Type|Tier)\s*\d+$/i.test(role), false, `Synthetic role detected: ${role}`);
    assert.equal(seenRoles.has(role.toLowerCase()), false, `Duplicate stakeholder role: ${role}`);
    seenRoles.add(role.toLowerCase());
  }
}
assert.equal(regBlocks.length, 35, `Expected 35 ecosystem groups, found ${regBlocks.length}`);
assert.equal(seenRoles.size, 1593, `Expected 1593 unique atlas entries, found ${seenRoles.size}`);
assert.equal(rawCount, seenRoles.size, 'Raw role count must equal unique count');
assert.equal(regSrc.includes('STAKEHOLDER_SCOPE_NOTE'), true, 'Missing STAKEHOLDER_SCOPE_NOTE');
assert.equal(regSrc.includes('STAKEHOLDER_SOURCE_REFERENCES'), true, 'Missing STAKEHOLDER_SOURCE_REFERENCES');
assert.equal(regSrc.includes('STAKEHOLDER_CROSS_CUTTING_TAGS'), true, 'Missing STAKEHOLDER_CROSS_CUTTING_TAGS');

const perspSrc = read('src/data/stakeholderPerspectives.ts');
for (const key of [
  'distribution-coordination',
  'underutilized-resources',
  'revenue-intelligence',
  'creative-commercial-alignment',
  'payment-latency',
  'talent-paradox',
  'regional-theatres',
  'royalty-leakage',
  'vfx-crunch',
  'evaporating-memory',
  'metro-concentration',
  'ai-likeness-risk',
  'opp-ip',
  'opp-talent',
  'opp-exhibition',
  'opp-royalty',
  'opp-cross-sector',
]) {
  assert.equal(perspSrc.includes(`'${key}':`), true, `Missing stakeholder perspectives for ${key}`);
}

console.log(`ALL 12 CHECKS PASSED (${seenRoles.size} unique real stakeholders, 0 duplicates).`);
