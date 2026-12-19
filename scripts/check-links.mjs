// Link checker for the built site (dist/). Run: node scripts/check-links.mjs
// Checks internal links and /go redirects resolve to built pages.

import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = 'dist';
const BASE = 'https://workspacelab.co';

function walk(dir, out = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (f.endsWith('.html')) out.push(p);
  }
  return out;
}

const files = walk(ROOT);
const links = new Set();
const broken = [];

for (const file of files) {
  const html = readFileSync(file, 'utf8');
  const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  for (const h of hrefs) {
    if (h.startsWith('#') || h.startsWith('mailto:') || h.startsWith('tel:')) continue;
    let path = h.split('#')[0].split('?')[0];
    if (path.startsWith('http')) {
      try {
        const u = new URL(path);
        if (u.origin !== new URL(BASE).origin) continue; // external, skip
        path = u.pathname;
      } catch { continue; }
    }
    const local = path.startsWith('/') ? path : '/' + path;
    // normalize trailing slash -> index.html
    if (local === '/404/' || local === '/404') { /* 404.html at root is valid */ continue; }
    let target = join(ROOT, local);
    if (!existsSync(target)) {
      if (existsSync(target + '/index.html')) target += '/index.html';
      else if (existsSync(target.replace(/\/$/, '') + '.html')) target = target.replace(/\/$/, '') + '.html';
    }
    if (!existsSync(target)) {
      broken.push({ file: relative(ROOT, file), link: h });
    }
  }
}

console.log(`Checked ${files.length} HTML files.`);
if (broken.length) {
  console.log(`BROKEN LINKS: ${broken.length}`);
  for (const b of broken) console.log(`  ${b.file} -> ${b.link}`);
  process.exit(1);
} else {
  console.log('All internal links resolve.');
}