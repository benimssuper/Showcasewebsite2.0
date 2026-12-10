#!/usr/bin/env node
/**
 * Run after `pnpm build`, before anything is published. Fails if the built
 * site still has a missing fact, a [[KOLLA]] marker, a script, or a request
 * to another domain (spec sections 8 and 10; architecture section 9).
 *
 * Usage:
 *   pnpm build && pnpm release-check          checks dist/
 *   pnpm release-check --url https://…/       checks the live page, once after
 *                                             each deploy and after any change
 *                                             to the Cloudflare zone settings
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));

/** Everything that is wrong with one HTML page. */
function checkHtml(html) {
  const problems = [];
  const found = (why) => problems.push(why);

  const placeholders = [...html.matchAll(/data-placeholder[^>]*>([^<]*)</g)].map((m) => m[1]);
  if (placeholders.length) {
    found(`missing facts ${[...new Set(placeholders)].join(', ')} (fill in src/config/facts.ts)`);
  }
  if (html.includes('[[KOLLA')) found('a [[KOLLA]] marker is still in the page');
  const tokens = html.match(
    /\[(Förnamn[^\]]*|Efternamn[^\]]*|telefonnummer|e-postadress|wsm-domän|postadress|org\.nr|Bolagsnamn|källor|status|signatur)\]/g,
  );
  if (tokens) found(`placeholder text ${[...new Set(tokens)].join(', ')}`);
  if (/<meta name="robots" content="noindex/.test(html)) found('the page is marked noindex');

  const scripts = [...html.matchAll(/<script\b([^>]*)>/g)].filter((m) => !/type="application\/ld\+json"/.test(m[1]));
  if (scripts.length) found(`${scripts.length} script(s): the site ships no JavaScript`);
  if (/<[a-z][^>]*\son[a-z]+\s*=/i.test(html.replace(/<style[\s\S]*?<\/style>/g, ''))) {
    found('an inline event handler (on…=): the site ships no JavaScript');
  }

  const ownDomain = html.match(/<link rel="canonical" href="https:\/\/([^/"]+)/)?.[1];
  const foreign = (url) => {
    const host = url.trim().match(/^(?:https?:)?\/\/([^/"'\s)]+)/i)?.[1];
    return host && host !== ownDomain ? host : null;
  };
  // Links a visitor clicks are fine; anything the page loads by itself is not.
  const loaded = [];
  for (const m of html.matchAll(/<(?:img|source|script|link|iframe|video|audio|embed|object)\b[^>]*>/g)) {
    for (const attr of m[0].matchAll(/\s(src|href|srcset|data|poster)="([^"]*)"/g)) {
      const urls = attr[1] === 'srcset' ? attr[2].split(',').map((c) => c.trim().split(/\s+/)[0]) : [attr[2]];
      loaded.push(...urls.map(foreign).filter(Boolean));
    }
  }
  // Fonts, pictures and imports in CSS, in <style> and in style="…".
  const css = [
    ...[...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]),
    ...[...html.matchAll(/\sstyle="([^"]*)"/g)].map((m) => m[1]),
  ].join('\n');
  for (const m of css.matchAll(/url\(\s*['"]?([^'")]+)|@import\s+['"]([^'"]+)/g)) {
    const host = foreign(m[1] ?? m[2]);
    if (host) loaded.push(host);
  }
  if (loaded.length) found(`loads from another domain: ${[...new Set(loaded)].join(', ')}`);

  // Spec section 3, Kontakt: the e-mail address is on WSM's own domain.
  const bare = ownDomain?.replace(/^www\./, '').toLowerCase();
  const mails = [...html.matchAll(/href="mailto:([^"?]+)/g)].map((m) => decodeURIComponent(m[1]).toLowerCase());
  for (const mail of new Set(mails)) {
    if (bare && !mail.endsWith(`@${bare}`)) found(`the e-mail address ${mail} is not on WSM's own domain ${bare}`);
  }
  return problems;
}

function allFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? allFiles(path) : [path];
  });
}

async function checkLive(url) {
  const problems = [];
  let response;
  try {
    response = await fetch(url, { redirect: 'follow' });
  } catch (e) {
    return [`could not load ${url}: ${e.message}`];
  }
  if (!response.ok) problems.push(`${url} answered ${response.status}`);
  if (!response.headers.get('content-security-policy')) {
    problems.push('no Content-Security-Policy header (is public/_headers deployed?)');
  }
  const html = await response.text();
  problems.push(...checkHtml(html));
  // Cloudflare rewrites e-mail addresses when Email Address Obfuscation is on.
  // Its decoding script is blocked by our CSP, so visitors would see
  // "[email protected]" instead of the address (architecture section 9).
  for (const sign of ['/cdn-cgi/', 'email-protection', '__cf_email__']) {
    if (html.includes(sign)) {
      problems.push(`Cloudflare changed the page ("${sign}"): turn off Email Address Obfuscation on the zone`);
    }
  }
  return problems;
}

const urlAt = process.argv.indexOf('--url');
const problems = [];
let checked;

if (urlAt > -1) {
  const url = process.argv[urlAt + 1];
  // http://localhost is allowed so that the check itself can be tried on `node scripts/serve-dist.mjs`.
  if (!url || !/^(https:\/\/|http:\/\/localhost[:/])/.test(url)) {
    console.error('Usage: pnpm release-check --url https://example.se/');
    process.exit(1);
  }
  problems.push(...(await checkLive(url)).map((p) => `${url}: ${p}`));
  checked = `${url} checked`;
} else {
  if (!existsSync(dist)) {
    console.error('No dist/ folder. Run `pnpm build` first.');
    process.exit(1);
  }
  const files = allFiles(dist);
  const pages = files.filter((f) => f.endsWith('.html'));
  for (const file of pages) {
    for (const p of checkHtml(readFileSync(file, 'utf8'))) problems.push(`${relative(dist, file)}: ${p}`);
  }
  // Styles are inlined and the site has no JavaScript, so neither kind of file is expected.
  for (const file of files.filter((f) => /\.(m?js|css)$/.test(f))) {
    problems.push(`${relative(dist, file)}: a ${file.endsWith('.css') ? 'CSS' : 'JavaScript'} file in the build`);
  }
  const headers = join(dist, '_headers');
  if (!existsSync(headers) || !readFileSync(headers, 'utf8').includes('Content-Security-Policy')) {
    problems.push('_headers: missing, or without a Content-Security-Policy (public/_headers)');
  }
  checked = `${pages.length} page(s) checked`;
}

if (problems.length) {
  console.error(`Not ready to publish (${problems.length}):`);
  for (const p of problems) console.error(`- ${p}`);
  process.exit(1);
}
console.log(`Ready to publish: ${checked}.`);
