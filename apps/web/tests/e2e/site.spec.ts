/**
 * What the spec asks of the built page (docs/tech/showcase-site-spec.md,
 * sections 1, 8, 9 and 10). The design may change; these must not.
 */
import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { facts } from '../../src/config/facts';
import { copy } from '../../src/content/copy';

/** Same text, ignoring line breaks and non-breaking spaces. */
const norm = (s: string) => s.replace(/\*\*/g, '').replace(/[\u00a0\u202f]/g, ' ').replace(/\s+/g, ' ').trim();

/** The lines of one block of S11 in the scripts, from its heading to the next empty line. */
const s11Block = (heading: string) => {
  const scripts = readFileSync(new URL('../../../../docs/sales/scripts-sv.md', import.meta.url), 'utf8');
  const lines = scripts.slice(scripts.indexOf('## S11.'), scripts.indexOf('## S12.')).split('\n').map(norm);
  const from = lines.indexOf(heading);
  return lines.slice(from + 1, lines.indexOf('', from));
};

/** A sentence from copy.ts as it reads with every missing fact still a placeholder. */
const withoutPlaceholders = (s: string) => norm(s).split(/\[[^\]]+\]/).filter((piece) => piece.trim());

test.describe('the one-page site', () => {
  test('is in Swedish and its title names WSM and Tyresö', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'sv');
    await expect(page).toHaveTitle(/WSM.*Tyresö/);
  });

  test('sets no cookie and loads nothing from another domain', async ({ page, context, baseURL }) => {
    const foreign: string[] = [];
    page.on('request', (r) => {
      const url = r.url();
      if (!url.startsWith(baseURL!) && !url.startsWith('data:')) foreign.push(url);
    });
    await page.goto('/', { waitUntil: 'networkidle' });
    expect(foreign).toEqual([]);
    expect(await context.cookies()).toEqual([]);
  });

  test('ships no JavaScript', async ({ page }) => {
    await page.goto('/');
    expect(await page.locator('script:not([type="application/ld+json"])').count()).toBe(0);
  });

  test('has the sections of the minimal page, in order', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toContainText('Tyresö');
    const h2 = await page.locator('main h2').allInnerTexts();
    expect(h2).toEqual(['Vad kostar det?', 'Vad binder jag mig till?', 'Har vi ringt er?', 'Priser', 'Villkor', 'Kontakt']);
    await expect(page.locator('#villkor ol > li')).toHaveCount(7);
    await expect(page.locator('#priser .plan')).toHaveCount(3);
    await expect(page.locator('#har-vi-ringt .called__stop')).toHaveCount(1);
    await expect(page.locator('#har-vi-ringt .picture-note')).toHaveCount(1);
  });

  test('prints the seven terms and three prices of S11, word for word', async ({ page }) => {
    await page.goto('/');
    const termsOnPage = await page.locator('#villkor ol > li').allTextContents();
    expect(termsOnPage.map((t, i) => norm(`${i + 1}. ${t}`))).toEqual(s11Block('VILLKOREN I KLARTEXT'));
    const plansOnPage = await page
      .locator('#priser .plan')
      .evaluateAll((plans) =>
        plans.map((p) => `${p.querySelector('h3')!.textContent}: ${p.querySelector('.plan__price')!.textContent}`),
      );
    expect(plansOnPage.map(norm)).toEqual(s11Block('TRE SÄTT ATT BETALA').filter((l) => /^[ABC]\. /.test(l)));
  });

  test('prints "Har vi ringt er?" and the picture block in full', async ({ page }) => {
    await page.goto('/');
    const called = norm((await page.locator('#har-vi-ringt').textContent())!);
    for (const text of [...copy.called.paragraphs, copy.called.stop, copy.picture.heading, copy.picture.text]) {
      for (const piece of withoutPlaceholders(text)) expect(called).toContain(piece);
    }
  });

  test('the footer tells the truth about the company', async ({ page }) => {
    await page.goto('/');
    const { company } = facts;
    if (company.stage === 'registered') {
      await expect(page.locator('.site-footer__status')).toHaveCount(0);
      await expect(page.locator('footer')).toContainText(company.orgNumber!);
    } else {
      await expect(page.locator('.site-footer__status')).toHaveText(copy.status[company.stage]);
    }
  });

  test('keeps every number on one line with the word after it', async ({ page }) => {
    await page.goto('/');
    // A phone number is not a quantity: the line may break after it.
    const text = await page.locator('main').evaluate((main) => {
      const copy = main.cloneNode(true) as HTMLElement;
      copy.querySelectorAll('.tel').forEach((tel) => tel.replaceWith('TEL'));
      return copy.textContent!;
    });
    expect(text.match(/\S*\d (?=[%\p{L}])\S*/gu) ?? []).toEqual([]);
  });

  test('breaks no security rule and logs no error', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(e.message));
    await page.addInitScript(() => {
      document.addEventListener('securitypolicyviolation', (e) =>
        ((window as unknown as { violations: string[] }).violations ||= []).push(e.violatedDirective),
      );
    });
    const response = await page.goto('/', { waitUntil: 'networkidle' });
    expect(response!.headers()['content-security-policy']).toContain("default-src 'none'");
    expect(await page.evaluate(() => (window as unknown as { violations?: string[] }).violations ?? [])).toEqual([]);
    expect(errors).toEqual([]);
  });

  test('shows the number WSM calls from at the top, as text', async ({ page }) => {
    await page.goto('/');
    const phone = page.locator('header .header-phone');
    await expect(phone).toBeInViewport();
    await expect(phone).toContainText(/\d|\[telefonnummer\]/);
  });

  test('has no serious accessibility problem', async ({ page }) => {
    await page.goto('/');
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
  });

  test('text contrast is also checked in the header and footer', async ({ page }) => {
    await page.goto('/');
    // The decorative sweep's box covers the panel text, so axe cannot measure it otherwise.
    await page.addStyleTag({ content: '.swoosh { display: none !important; }' });
    const r = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze();
    expect([...r.violations, ...r.incomplete].flatMap((v) => v.nodes.map((n) => n.target.join(' ')))).toEqual([]);
  });

  test('every link has somewhere to go', async ({ page }) => {
    await page.goto('/');
    for (const href of await page.locator('a').evaluateAll((as) => as.map((a) => a.getAttribute('href')))) {
      expect(href).toBeTruthy();
      if (href!.startsWith('#')) await expect(page.locator(href!)).toHaveCount(1);
    }
  });
});

test.describe('on a phone', () => {
  test.skip(({ isMobile }) => !isMobile, 'phone only');

  test('answers who, what it costs and what it ties you to within one scroll (the ten-second test)', async ({ page }) => {
    await page.goto('/');
    const screen = page.viewportSize()!.height;
    const tied = await page.locator('.answers').boundingBox();
    expect(tied).not.toBeNull();
    expect(tied!.y + tied!.height).toBeLessThanOrEqual(screen * 2);
  });

  test('never scrolls sideways, even at 320 px', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto('/');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test('base text is at least 17 px', async ({ page }) => {
    await page.goto('/');
    const size = await page.locator('.terms li').first().evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    expect(size).toBeGreaterThanOrEqual(17);
  });
});
