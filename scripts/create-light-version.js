const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DEST = path.join(ROOT, 'light-version');
const ITEMS = ['app','components','hooks','lib','public','package.json','pnpm-lock.yaml','next.config.mjs','next-env.d.ts','postcss.config.mjs','tsconfig.json'];

function rm(p) {
  if (!fs.existsSync(p)) return;
  const stat = fs.statSync(p);
  if (stat.isDirectory()) {
    for (const file of fs.readdirSync(p)) {
      rm(path.join(p, file));
    }
    fs.rmdirSync(p);
  } else {
    fs.unlinkSync(p);
  }
}

function copy(src, destDir) {
  const stat = fs.statSync(src);
  const base = path.basename(src);
  const target = path.join(destDir, base);
  if (stat.isDirectory()) {
    fs.mkdirSync(target);
    for (const child of fs.readdirSync(src)) {
      copy(path.join(src, child), target);
    }
  } else {
    fs.copyFileSync(src, target);
  }
}

if (fs.existsSync(DEST)) {
  rm(DEST);
}
fs.mkdirSync(DEST);

for (const item of ITEMS) {
  const src = path.join(ROOT, item);
  if (fs.existsSync(src)) {
    copy(src, DEST);
  }
}

const readme = `# Light Version

This folder contains a minimal copy of the site source for distribution.

## Contents
- app/
- components/
- hooks/
- lib/
- public/
- package.json
- pnpm-lock.yaml
- next.config.mjs
- next-env.d.ts
- postcss.config.mjs
- tsconfig.json

## Usage

Install dependencies and run locally:

\`\`\`bash
cd light-version
pnpm install
pnpm dev
\`\`\`

If you need a zip file, compress the \`light-version\` folder.
`;
fs.writeFileSync(path.join(DEST, 'README.md'), readme);
console.log('Created light-version folder');
