#!/usr/bin/env node
/**
 * Run after `pnpm build`, before anything is published. Fails if the built
 * site still has a missing fact, a [[KOLLA]] marker, a script, or a request
 * to another domain (spec sections 8 and 10; architecture section 9).
 *
 * Usage: pnpm build && pnpm release-check
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return htmlFiles(path);
    return path.endsWith('.html') ? [path] : [];
  });
}

let files;
try {
  files = htmlFiles(dist);
} catch {
  console.error('No dist/ folder. Run `pnpm build` first.');
  process.exit(1);
}

const problems = [];
for (const file of files) {
  const html = readFileSync(file, 'utf8');
  const name = relative(dist, file);
  const found = (why) => problems.push(`${name}: ${why}`);

  const placeholders = [...html.matchAll(/data-placeholder[^>]*>([^<]*)</g)].map((m) => m[1]);
  if (placeholders.length) {
    found(`missing facts ${[...new Set(placeholders)].join(', ')} (fill in src/config/facts.ts)`);
  }
  if (html.includes('[[KOLLA')) found('a [[KOLLA]] marker is still in the page');
  const tokens = html.match(/\[(Förnamn[^\]]*|Efternamn[^\]]*|telefonnummer|e-postadress|wsm-domän|postadress|org\.nr|Bolagsnamn|källor|status|signatur)\]/g);
  if (tokens) found(`placeholder text ${[...new Set(tokens)].join(', ')}`);
  if (/<meta name="robots" content="noindex/.test(html)) found('the page is marked noindex');
  const scripts = [...html.matchAll(/<script\b([^>]*)>/g)].filter((m) => !/type="application\/ld\+json"/.test(m[1]));
  if (scripts.length) found(`${scripts.length} script(s): the site ships no JavaScript`);
  const ownDomain = html.match(/<link rel="canonical" href="https:\/\/([^/"]+)/)?.[1];
  // Links a visitor clicks are fine; anything loaded by the page is not.
  const loaded = [...html.matchAll(/<(?:img|source|script|link|iframe)\b[^>]*\s(?:src|srcset|href)="(?:https?:)?\/\/([^/"]+)/g)]
    .map((m) => m[1])
    .filter((host) => host !== ownDomain);
  if (loaded.length) found(`loads from another domain: ${[...new Set(loaded)].join(', ')}`);
}

if (problems.length) {
  console.error(`Not ready to publish (${problems.length}):`);
  for (const p of problems) console.error(`- ${p}`);
  process.exit(1);
}
console.log(`Ready to publish: ${files.length} page(s) checked.`);
