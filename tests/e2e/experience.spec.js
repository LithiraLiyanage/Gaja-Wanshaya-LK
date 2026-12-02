import { test, expect } from '@playwright/test';

test('home and all public pages render without runtime failures', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await expect(page.locator('.hero')).toBeVisible();
  await expect(page.locator('#results .profile-card')).toHaveCount(12);
  await expect(page.locator('.journey-section')).toHaveCount(13);
  await expect(page.locator('.gallery-item')).toHaveCount(19);
  await expect(page.locator('.map-marker')).toHaveCount(6);
  await page.getByRole('button', { name: 'Next hero image' }).click();
  await expect(page.locator('.hero-credit')).toContainText('Eli Solidum');
  await page.getByRole('button', { name: 'Open current slideshow photo' }).click();
  await expect(page.locator('#detail-dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  for (const route of [
    'explore',
    'heritage',
    'conservation',
    'learn',
    'planner',
    'collection',
    'gallery',
    'about',
    'credits',
  ]) {
    await page.goto('/#' + route);
    await expect(page.locator('main h1')).toBeVisible();
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
      .toBeTruthy();
  }
  expect(errors).toEqual([]);
});

test('search, favorite persistence, custom profile and gallery', async ({ page }) => {
  await page.goto('/#heritage');
  await expect(page.locator('#results .profile-card')).toHaveCount(12);
  await page.locator('#search').fill('Nadungamuwa');
  await expect(page.locator('#results .profile-card')).toHaveCount(1);
  await page.getByRole('button', { name: 'Read story' }).click();
  await expect(page.locator('#detail-dialog')).toBeVisible();
  await page.locator('#detail-dialog [data-action="favorite"]').click();
  await page.getByRole('button', { name: 'Close dialog' }).click();
  await page.goto('/#collection');
  await expect(page.locator('.profile-card')).toHaveCount(1);
  await page.reload();
  await expect(page.locator('.profile-card')).toHaveCount(1);
  await page.getByRole('button', { name: 'Add profile' }).click();
  await page.getByLabel('Name', { exact: true }).fill('My Safari Profile');
  await page
    .getByLabel('Description', { exact: true })
    .fill('Observation notes from a classroom wildlife exercise.');
  await page.getByRole('button', { name: 'Save profile' }).click();
  await expect(page.locator('.profile-card')).toHaveCount(2);
  await page.goto('/#gallery');
  await expect(page.locator('.gallery-item')).toHaveCount(19);
  await page.locator('.gallery-item').first().click();
  await expect(page.locator('#detail-dialog')).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Escape');
  await expect(page.locator('#detail-dialog')).not.toBeVisible();
});

test('map planner, checklist and learning progress work and persist', async ({ page }) => {
  await page.goto('/#explore');
  await expect(page.locator('.map-marker')).toHaveCount(6);
  await page.locator('.destination-item[data-id="yala"]').click();
  await expect(page.locator('.destination-content h2')).toContainText('යාල');
  await page.getByRole('button', { name: 'Add to visit plan' }).click();
  await page.goto('/#planner');
  await page.locator('#visit-date').fill('2026-12-14');
  await page.locator('#visit-notes').fill('Arrange a licensed guide.');
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download itinerary' }).click();
  expect((await download).suggestedFilename()).toBe('gaja-visit-plan.txt');
  await page.reload();
  await expect(page.locator('#visit-notes')).toHaveValue('Arrange a licensed guide.');
  await page.goto('/#conservation');
  for (let i = 0; i < 5; i++) await page.locator('[data-check]').nth(i).check();
  await expect(page.locator('.guardian-card h2')).toHaveText('Elephant Guardian');
  await expect(page.getByRole('button', { name: 'Download badge' })).toBeVisible();
  await page.goto('/#learn');
  for (const answer of [0, 1, 2, 0, 1, 3]) {
    await page.locator('[data-action="quiz-answer"][data-id="' + answer + '"]').click();
    await page.locator('[data-action="quiz-next"]').click();
  }
  await expect(page.locator('.quiz-finished h2')).toHaveText('6 / 6');
  await page.reload();
  await expect(page.locator('.quiz-finished h2')).toHaveText('6 / 6');
});

test('unified homepage connects the original sections and new features', async ({ page }) => {
  await page.goto('/#home/map');
  await expect(page.locator('#journey-map')).toBeVisible();
  await page.locator('.destination-item[data-id="yala"]').click();
  await page.getByRole('button', { name: 'Related profiles' }).click();
  await expect(page).toHaveURL(/#home\/profiles/);
  await expect(page.locator('#results-count')).toContainText('Related to');
  await page.getByRole('button', { name: 'Clear filters', exact: true }).click();
  await expect(page.locator('#results .profile-card')).toHaveCount(12);
  const comparison = page.locator('#results [data-action="compare-toggle"]');
  await comparison.nth(0).click();
  await comparison.nth(1).click();
  await page.getByRole('button', { name: 'Compare profiles', exact: true }).click();
  await expect(page.locator('.compare-scroll th[scope="col"]')).toHaveCount(3);
  await page.keyboard.press('Escape');
  await page.locator('.compare-strip [data-action="compare-clear"]').click();
  await page.locator('[data-action="quick-search"][data-id="නැදුන්ගමුවේ"]').click();
  await expect(page.locator('#results .profile-card')).toHaveCount(1);
  await page.locator('#results [data-action="favorite"]').click();
  await expect(page.locator('#journey-saved')).toContainText('Saved stories (1)');
  await page.goto('/#home/admin');
  const workshop = page.locator('#journey-custom-form');
  await workshop.locator('[name="name"]').fill('My safari notes');
  await workshop
    .locator('[name="description"]')
    .fill('Observational wildlife notes for my education.');
  await workshop.locator('[type="submit"]').click();
  await expect(page.locator('#results .profile-card')).toHaveCount(13);
  await page.goto('/#home/pledge');
  const pledge = page.locator('#journey-pledge-form');
  await pledge
    .locator('[name="pledge"]')
    .fill('I will respect habitats and never feed wild elephants.');
  await pledge.locator('[type="submit"]').click();
  await expect(pledge.locator('.pledge-success')).toBeVisible();
  await page.reload();
  await expect(pledge.locator('[name="pledge"]')).toHaveValue(
    'I will respect habitats and never feed wild elephants.',
  );
  await expect(page.locator('#results .profile-card')).toHaveCount(13);
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    .toBeTruthy();
});

test('section themes and category colors remain distinct on every viewport', async ({ page }) => {
  await page.goto('/#home/about');
  await expect(page.locator('.species-card')).toHaveCount(4);
  const topicColors = await page
    .locator('.species-card')
    .evaluateAll((cards) =>
      cards.map((card) => getComputedStyle(card).getPropertyValue('--tone').trim()),
    );
  expect(new Set(topicColors).size).toBe(4);
  const sectionColors = await page
    .locator('.journey-section:not(.journey-dark)')
    .evaluateAll((sections) =>
      sections.map((section) => getComputedStyle(section).getPropertyValue('--tone').trim()),
    );
  expect(new Set(sectionColors).size).toBeGreaterThanOrEqual(6);
  const categoryColors = await page
    .locator('#results .profile-card')
    .evaluateAll((cards) =>
      cards.map((card) => [
        card.dataset.category,
        getComputedStyle(card).getPropertyValue('--tone').trim(),
      ]),
    );
  expect(new Map(categoryColors).size).toBeGreaterThanOrEqual(5);
  expect(new Set(categoryColors.map(([, color]) => color)).size).toBeGreaterThanOrEqual(4);
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    .toBeTruthy();
});
