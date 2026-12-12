import { expect, test, type Page } from '@playwright/test';
import { cakesIn } from '../../src/data/cakes';
import { cakeMessage, customOrderMessage, formatOrderDate, minOrderDate, orderMessage } from '../../src/lib/whatsapp';

const isoInDays = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const waText = (href: string | null) => new URL(href ?? '').searchParams.get('text');

/** Requests that leave the page while the sheet is used: there must be none besides the site's own files. */
function watchRequests(page: Page) {
  const sent: string[] = [];
  page.on('request', (req) => {
    const url = new URL(req.url());
    if (url.origin !== 'http://localhost:4321' || req.method() !== 'GET') sent.push(`${req.method()} ${req.url()}`);
  });
  return sent;
}

test('a full cake order builds the WhatsApp message and keeps focus in the sheet', async ({ page }) => {
  const cake = cakesIn('birthday-cakes')[0];
  await page.goto('/cakes/birthday-cakes/');
  const sent = watchRequests(page);

  const opener = page.locator(`[data-cake="${cake.slug}"] a[data-order-sheet]`);
  await opener.click();

  const sheet = page.getByRole('dialog', { name: cake.name });
  await expect(sheet).toBeVisible();

  const date = sheet.getByLabel('Date');
  await expect(date).toHaveAttribute('min', minOrderDate());

  await sheet.getByRole('button', { name: 'Chocolate', exact: true }).click();
  await sheet.getByRole('button', { name: '1kg', exact: true }).click();
  const day = isoInDays(10);
  await date.fill(day);
  await sheet.getByLabel('Message on the cake').fill('Happy birthday Amma');
  await sheet.getByRole('button', { name: 'Delivery', exact: true }).click();
  await sheet.getByLabel('Delivery area').fill('Maharagama');

  const expected = orderMessage(cakeMessage(cake.name), {
    flavour: 'Chocolate',
    size: '1kg',
    date: day,
    messageOnCake: 'Happy birthday Amma',
    fulfilment: 'delivery',
    area: 'Maharagama',
  });
  expect(expected).toContain(`Date: ${formatOrderDate(day)}`);
  await expect(sheet.locator('[data-order-preview]')).toHaveText(expected);
  const send = sheet.getByRole('link', { name: 'Order / Ask price on WhatsApp' });
  expect(waText(await send.getAttribute('href'))).toBe(expected);
  await expect(send).toHaveAttribute('target', '_blank');

  // An earlier date is allowed, with a polite note.
  await date.fill(isoInDays(1));
  await expect(sheet.locator('[data-order-date-note]')).not.toBeEmpty();

  // Tab stays inside the sheet.
  for (let i = 0; i < 30; i++) {
    await page.keyboard.press('Tab');
    expect(await sheet.evaluate((el) => el.contains(document.activeElement))).toBe(true);
  }
  await page.keyboard.press('Shift+Tab');
  expect(await sheet.evaluate((el) => el.contains(document.activeElement))).toBe(true);

  // Escape closes it and hands focus back to the card button.
  await page.keyboard.press('Escape');
  await expect(sheet).toBeHidden();
  await expect(opener).toBeFocused();

  // Opening again starts fresh.
  await opener.click();
  await expect(sheet.locator('[data-order-preview]')).toHaveText(cakeMessage(cake.name));
  await sheet.getByRole('button', { name: 'Close' }).click();
  await expect(sheet).toBeHidden();
  await expect(opener).toBeFocused();

  expect(sent).toEqual([]);
});

test('cupcakes get cupcake sizes', async ({ page }) => {
  const cake = cakesIn('cupcakes')[0];
  await page.goto('/cakes/cupcakes/');
  await page.locator(`[data-cake="${cake.slug}"] a[data-order-sheet]`).click();
  const sheet = page.getByRole('dialog', { name: cake.name });
  await expect(sheet.getByRole('button', { name: 'Box of 12' })).toBeVisible();
  await expect(sheet.getByRole('button', { name: '1kg' })).toBeHidden();
});

test('a custom cake order', async ({ page }) => {
  await page.goto('/cakes/');
  const sent = watchRequests(page);
  const opener = page.getByRole('button', { name: 'Plan a custom cake' });
  await opener.click();

  const sheet = page.getByRole('dialog', { name: 'Your custom cake' });
  await expect(sheet).toBeVisible();
  await sheet.getByRole('button', { name: 'Kids birthday' }).click();
  await sheet.getByLabel('Your idea').fill('A dinosaur cake in green');
  await sheet.getByRole('button', { name: 'Butter', exact: true }).click();
  await sheet.getByRole('button', { name: '1.5kg', exact: true }).click();
  await sheet.getByRole('button', { name: 'Pickup in Nugegoda' }).click();
  await expect(sheet.getByLabel('Delivery area')).toBeHidden();

  const expected = customOrderMessage({
    occasion: 'Kids birthday',
    idea: 'A dinosaur cake in green',
    flavour: 'Butter',
    size: '1.5kg',
    fulfilment: 'pickup',
  });
  expect(expected).toContain("I'll send a reference photo in this chat.");
  await expect(sheet.locator('[data-order-preview]')).toHaveText(expected);
  const send = sheet.getByRole('link', { name: 'Order / Ask price on WhatsApp' });
  expect(waText(await send.getAttribute('href'))).toBe(expected);

  await page.keyboard.press('Escape');
  await expect(sheet).toBeHidden();
  await expect(opener).toBeFocused();
  expect(sent).toEqual([]);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('card buttons are plain wa.me links naming the cake', async ({ page }) => {
    const cake = cakesIn('birthday-cakes')[0];
    await page.goto('/cakes/birthday-cakes/');
    const link = page.locator(`[data-cake="${cake.slug}"] a[data-order-sheet]`);
    expect(waText(await link.getAttribute('href'))).toBe(cakeMessage(cake.name));
    await expect(page.getByRole('dialog')).toHaveCount(0);
  });

  test('the custom cake panel falls back to a WhatsApp link', async ({ page }) => {
    await page.goto('/cakes/');
    await expect(page.getByRole('button', { name: 'Plan a custom cake' })).toBeHidden();
    const link = page.locator('main a[href^="https://wa.me/"]');
    await expect(link).toHaveCount(1);
    expect(waText(await link.getAttribute('href'))).toBe(customOrderMessage({}));
  });
});
