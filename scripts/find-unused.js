const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const IGNORES = ['node_modules', '.git', '.next', 'dist', 'out', 'public', 'pnpm-lock.yaml', 'package-lock.json'];
const EXT = ['.js', '.jsx', '.ts', '.tsx', '.mjs', '.cjs', '.md', '.css', '.json'];

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const e of entries) {
    const res = path.join(dir, e.name);
    if (IGNORES.includes(e.name)) continue;
    if (e.isDirectory()) files.push(...walk(res));
    else if (EXT.includes(path.extname(e.name))) files.push(res);
  }
  return files;
}

const allFiles = walk(ROOT);
const relFiles = allFiles.map(f => path.relative(ROOT, f));

function read(file) {
  try { return fs.readFileSync(file, 'utf8'); } catch(e){return ''}
}

// Build index of references
const contentMap = {};
for (const f of allFiles) {
  contentMap[f] = read(f);
}

function references(targetFile) {
  const rel = './' + path.relative(path.dirname(targetFile), targetFile).replace(/\\/g, '/').replace(/\.(jsx?|tsx?|mjs|cjs)$/i, '');
  const relNoDot = path.relative(ROOT, targetFile).replace(/\\/g, '/').replace(/\.(jsx?|tsx?|mjs|cjs)$/i, '');
  const base = path.basename(targetFile, path.extname(targetFile));

  for (const [file, content] of Object.entries(contentMap)) {
    if (file === targetFile) continue;
    if (content.includes(rel) || content.includes(relNoDot) || content.includes(`/${relNoDot}`) || content.includes(`\"${base}\"`) || content.includes(base)) {
      // crude check: found name or path
      return true;
    }
  }
  return false;
}

const candidates = [];
for (const f of allFiles) {
  // ignore entry app pages and layout/index files
  const p = path.relative(ROOT, f);
  if (p.startsWith('app/') && (p.endsWith('page.tsx') || p.endsWith('layout.tsx') || p.endsWith('globals.css'))) continue;
  if (p.startsWith('components/') || p.startsWith('hooks/') || p.startsWith('lib/') || p.startsWith('app/') || p.startsWith('public/')) {
    const used = references(f);
    if (!used) candidates.push(p);
  }
}

console.log('Likely unused files (candidates):');
if (candidates.length === 0) {
  console.log('  (none)');
} else {
  for (const c of candidates) console.log('  -', c);
}

// write JSON report
fs.writeFileSync(path.join(ROOT, 'unused-report.json'), JSON.stringify({ candidates }, null, 2));
console.log('\nWrote unused-report.json');
