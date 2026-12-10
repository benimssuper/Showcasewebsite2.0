/**
 * What the spec asks of the built page (docs/tech/showcase-site-spec.md,
 * sections 1, 8, 9 and 10). The design may change; these must not.
 */
import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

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
    await expect(page.locator('footer')).toContainText('Vi skickar inga erbjudanden eller fakturor innan bolaget är registrerat.');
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
