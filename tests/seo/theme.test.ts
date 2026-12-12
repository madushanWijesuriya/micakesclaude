/** T11: theme v2 shell on every built page (DESIGN.md Header, WhatsApp button, Footer). */
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { parse } from 'node-html-parser';
import { describe, expect, it } from 'vitest';
import { CTA_LABEL } from '../../src/lib/whatsapp';

const DIST = join(process.cwd(), 'dist');
const list = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? list(join(dir, e.name)) : [join(dir, e.name)]));
const pages = list(DIST)
  .filter((f) => f.endsWith('.html'))
  .map((file) => ({
    path: '/' + relative(DIST, file).split(sep).join('/').replace(/index\.html$/, ''),
    root: parse(readFileSync(file, 'utf8')),
  }));

describe.each(pages)('$path', ({ path, root }) => {
  const header = root.querySelector('header')!;

  it('has the logo mark and the live "Mi Cakes" text with the tagline', () => {
    const brand = header.querySelector('a[href="/"]')!;
    expect(brand.querySelector('img')).not.toBeNull();
    expect(brand.querySelector('[data-brand-name]')?.textContent.replace(/\s+/g, ' ').trim()).toBe('Mi Cakes');
    expect(brand.querySelector('[data-tagline]')?.textContent.trim()).toBe('Bringing Your Imaginations to Life');
  });

  it('marks exactly one nav item as the current page', () => {
    const current = header.querySelectorAll('nav a[aria-current="page"]');
    expect(current).toHaveLength(1);
    const href = current[0].getAttribute('href')!;
    expect(href === '/' ? path === '/' : path.startsWith(href)).toBe(true);
  });

  it('has a round menu button for small screens', () => {
    const button = header.querySelector('button[aria-controls="site-nav"]');
    expect(button?.getAttribute('aria-expanded')).toBe('false');
    expect(button?.getAttribute('aria-label')).toBeTruthy();
  });

  it('gives every WhatsApp button the pink pill with the logo in an icon dot', () => {
    const buttons = root.querySelectorAll('a[href^="https://wa.me/"]');
    expect(buttons.length).toBeGreaterThan(0);
    for (const a of buttons) {
      expect(a.textContent.trim()).toBe(CTA_LABEL);
      expect(a.classList.contains('bg-pink')).toBe(true);
      expect(a.classList.contains('rounded-full')).toBe(true);
      expect(a.querySelector('[data-icon-dot][aria-hidden="true"] svg')).not.toBeNull();
    }
  });

  it('has a floating WhatsApp button', () => {
    expect(root.querySelector('[data-floating-whatsapp] a[href^="https://wa.me/"]')).not.toBeNull();
  });

  it('has a plum rounded footer panel', () => {
    const panel = root.querySelector('footer [data-footer-panel]');
    expect(panel?.classList.contains('bg-plum')).toBe(true);
    expect(panel?.classList.contains('rounded-[28px]')).toBe(true);
  });
});
