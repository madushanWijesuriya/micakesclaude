import { expect, test } from '@playwright/test';
import { cakes } from '../../src/data/cakes';
import { cakeFlavourMessage, cakeMessage } from '../../src/lib/whatsapp';

const waText = (href: string | null) => new URL(href ?? '').searchParams.get('text');
const designs = cakes.filter((c) => !c.flavour);
const birthday = cakes.filter((c) => c.category === 'birthday-cakes');

test('filters by category and flavour, updates the message and keeps the state in the URL', async ({ page }) => {
  await page.goto('/cakes/');
  const cards = page.locator('[data-filter-card]:visible');
  const result = page.locator('[data-filter-result]');
  await expect(cards).toHaveCount(cakes.length);

  // Category.
  await page.getByRole('button', { name: 'Birthday Cakes', exact: true }).click();
  await expect(cards).toHaveCount(birthday.length);
  await expect(result).toHaveText(`Showing ${birthday.length} cakes.`);
  await expect(page.getByRole('button', { name: 'Birthday Cakes', exact: true })).toHaveAttribute('aria-pressed', 'true');
  expect(page.url()).toContain('?cat=birthday-cakes');

  // Flavour: the info line and the WhatsApp message change; the cards stay (a design can be made in any flavour).
  await page.getByRole('button', { name: 'Chocolate', exact: true }).click();
  await expect(cards).toHaveCount(birthday.length);
  await expect(result).toContainText('Every design can be made in chocolate.');
  const first = birthday[0];
  const card = page.locator(`[data-cake="${first.slug}"]`);
  await expect(card.locator('[data-info]')).toContainText('Chocolate');
  expect(waText(await card.locator('a[data-order-sheet]').getAttribute('href'))).toBe(cakeFlavourMessage(first.name, 'Chocolate'));

  // Picking it again clears it, and the message goes back.
  await page.getByRole('button', { name: 'Chocolate', exact: true }).click();
  expect(waText(await card.locator('a[data-order-sheet]').getAttribute('href'))).toBe(cakeMessage(first.name));

  // A link to the filtered view works.
  await page.goto('/cakes/?cat=birthday-cakes&flavour=chocolate');
  await expect(cards).toHaveCount(birthday.length);
  await expect(page.getByRole('button', { name: 'Chocolate', exact: true })).toHaveAttribute('aria-pressed', 'true');
});

test('flavour hides only the plain cakes of other flavours, and a mismatch shows the empty state', async ({ page }) => {
  await page.goto('/cakes/?flavour=ribbon');
  const cards = page.locator('[data-filter-card]:visible');
  await expect(cards).toHaveCount(designs.length + 1);

  await page.getByRole('button', { name: 'Fondant topper', exact: true }).click();
  await page.getByRole('button', { name: 'Kids Cakes', exact: true }).click();
  await expect(cards).toHaveCount(0);
  await expect(page.locator('[data-filter-result]')).toHaveText('No cakes match these filters.');
  const empty = page.locator('[data-filter-empty]');
  await expect(empty).toBeVisible();
  await expect(empty.getByRole('link', { name: 'Order / Ask price on WhatsApp' })).toBeVisible();

  await empty.getByRole('button', { name: 'Clear filters' }).click();
  await expect(cards).toHaveCount(cakes.length);
  expect(new URL(page.url()).search).toBe('');
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('the category chips are links and every cake is listed', async ({ page }) => {
    await page.goto('/cakes/');
    await expect(page.getByRole('link', { name: 'Birthday Cakes', exact: true })).toHaveAttribute('href', '/cakes/birthday-cakes/');
    await expect(page.getByRole('button', { name: 'Chocolate', exact: true })).toBeHidden();
    await expect(page.locator('[data-filter-card]')).toHaveCount(cakes.length);
  });
});
