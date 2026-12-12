/**
 * SEO tests over the built site in dist/ (run after `astro build`).
 * Item numbers refer to docs/SEO-CHECKLIST.md.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { parse, type HTMLElement } from 'node-html-parser';
import { describe, expect, it } from 'vitest';
import { findPriceText } from '../../src/lib/price-guard';
import { business, isBusinessComplete, locationLine } from '../../src/data/business';
import { CTA_LABEL } from '../../src/lib/whatsapp';
import { SHOWN_CATEGORIES } from '../../src/data/cakes';
import { NAV_ITEMS } from '../../src/lib/nav';

const DIST = join(process.cwd(), 'dist');

function listFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    return entry.isDirectory() ? listFiles(full) : [full];
  });
}

if (!existsSync(DIST)) {
  throw new Error('dist/ not found. Run `npm run build` before the SEO tests.');
}

const files = listFiles(DIST);
const pages = files
  .filter((f) => f.endsWith('.html'))
  .map((file) => {
    const rel = relative(DIST, file).split(sep).join('/');
    const path = '/' + rel.replace(/index\.html$/, '').replace(/\.html$/, '');
    return { path, root: parse(readFileSync(file, 'utf8')) };
  });

function meta(root: HTMLElement, key: string): string | undefined {
  return (
    root.querySelector(`meta[name="${key}"]`) ?? root.querySelector(`meta[property="${key}"]`)
  )?.getAttribute('content');
}

function jsonLd(root: HTMLElement): Record<string, unknown>[] {
  return root
    .querySelectorAll('script[type="application/ld+json"]')
    .flatMap((s) => {
      const data = JSON.parse(s.textContent) as unknown;
      return Array.isArray(data) ? data : [data];
    }) as Record<string, unknown>[];
}

it('builds at least one page', () => {
  expect(pages.length).toBeGreaterThan(0);
});

describe.each(pages)('$path', ({ path, root }) => {
  it('has a title ≤60 chars and a description ≤155 chars (SEO #1)', () => {
    const title = root.querySelector('title')?.textContent.trim() ?? '';
    const description = meta(root, 'description') ?? '';
    expect(title.length).toBeGreaterThan(0);
    expect(title.length).toBeLessThanOrEqual(60);
    expect(description.length).toBeGreaterThan(0);
    expect(description.length).toBeLessThanOrEqual(155);
  });

  it('has exactly one h1 (SEO #2)', () => {
    expect(root.querySelectorAll('h1')).toHaveLength(1);
  });

  it('gives every image meaningful alt text (SEO #3)', () => {
    for (const img of root.querySelectorAll('img')) {
      expect(img.getAttribute('alt')?.trim(), img.toString()).toBeTruthy();
    }
  });

  it('has a canonical URL (SEO #6)', () => {
    const href = root.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? '';
    expect(href).toMatch(/^https:\/\//);
    expect(new URL(href).pathname).toBe(path);
  });

  it('has Open Graph and Twitter card tags (SEO #7)', () => {
    for (const key of ['og:title', 'og:description', 'og:image', 'og:url', 'twitter:card']) {
      expect(meta(root, key), key).toBeTruthy();
    }
    expect(meta(root, 'og:image')).toMatch(/^https:\/\//);
  });

  it('has BreadcrumbList JSON-LD unless it is Home (SEO #5)', () => {
    const types = jsonLd(root).map((d) => d['@type']);
    if (path === '/') return;
    expect(types).toContain('BreadcrumbList');
  });

  it.skipIf(!isBusinessComplete)('has Bakery JSON-LD with the shared NAP (SEO #4)', () => {
    const bakery = jsonLd(root).find((d) => d['@type'] === 'Bakery');
    expect(bakery).toBeDefined();
    expect(bakery?.name).toBe(business.name);
    expect(bakery?.telephone).toBe(business.telephone);
    expect(bakery?.address).toEqual(expect.objectContaining({ addressLocality: business.address?.addressLocality }));
  });

  it('shows no price text (SEO #10)', () => {
    // Body plus what Google results and share previews show: title, meta tags, JSON-LD.
    const body = root.querySelector('body');
    const head = [
      root.querySelector('title')?.textContent ?? '',
      ...root.querySelectorAll('meta[content]').map((m) => m.getAttribute('content') ?? ''),
      ...root.querySelectorAll('script[type="application/ld+json"]').map((s) => s.textContent),
    ];
    const text = [body?.textContent ?? '', ...head, ...root.querySelectorAll('[alt],[title],[aria-label]').flatMap((el) => [
      el.getAttribute('alt') ?? '',
      el.getAttribute('title') ?? '',
      el.getAttribute('aria-label') ?? '',
    ])].join('\n');
    expect(findPriceText(text)).toBeNull();
  });

  it('shows the shared NAP in the footer (SEO #4)', () => {
    const footer = root.querySelector('footer')?.textContent ?? '';
    expect(footer).toContain(business.name);
    expect(footer).toContain(locationLine);
    expect(footer).toContain(business.telephone ?? '');
  });

  it('has a full footer: page links, category links, WhatsApp, order notes and copyright (DESIGN.md Footer)', () => {
    const footer = root.querySelector('footer')!;
    const hrefs = footer.querySelectorAll('a').map((a) => a.getAttribute('href'));
    const pagePaths = new Set(pages.map((p) => p.path));
    for (const item of NAV_ITEMS.filter((n) => pagePaths.has(n.href))) expect(hrefs, item.href).toContain(item.href);
    for (const c of SHOWN_CATEGORIES) expect(hrefs, c.slug).toContain(`/cakes/${c.slug}/`);
    const wa = footer.querySelector(`a[href^="https://wa.me/${business.whatsapp}?text="]`);
    expect(wa?.textContent.trim()).toBe(CTA_LABEL);
    const text = footer.textContent.replace(/\s+/g, ' ');
    expect(text).toContain(business.tagline);
    expect(text).toContain('Please order at least 4 days ahead');
    expect(text).toContain('Pickup in Nugegoda');
    expect(text).toContain(`© ${new Date().getFullYear()} ${business.name}`);
    expect(footer.querySelector('nav[aria-label]'), 'footer nav is labelled').not.toBeNull();
  });

  it('has a WhatsApp CTA to the owner number with the fixed label', () => {
    const links = root.querySelectorAll(`a[href^="https://wa.me/${business.whatsapp}?text="]`);
    expect(links.length).toBeGreaterThan(0);
    for (const a of links) expect(a.textContent.trim()).toBe(CTA_LABEL);
  });

  it('has no broken internal links (SEO #9)', () => {
    for (const a of root.querySelectorAll('a[href^="/"]')) {
      const href = (a.getAttribute('href') ?? '').split(/[?#]/)[0];
      const target = href.endsWith('/') ? join(DIST, href, 'index.html') : join(DIST, href);
      expect(existsSync(target) || existsSync(`${target}.html`), href).toBe(true);
    }
  });
});

describe('robots.txt and sitemap (SEO #8)', () => {
  it('robots.txt points to a sitemap that lists every page', () => {
    const robots = readFileSync(join(DIST, 'robots.txt'), 'utf8');
    const sitemapUrl = robots.match(/^Sitemap:\s*(\S+)/m)?.[1];
    expect(sitemapUrl).toBeTruthy();
    const sitemapFile = join(DIST, new URL(sitemapUrl!).pathname);
    expect(existsSync(sitemapFile)).toBe(true);

    const allSitemaps = files
      .filter((f) => /sitemap.*\.xml$/.test(f))
      .map((f) => readFileSync(f, 'utf8'))
      .join('\n');
    for (const { root } of pages) {
      const canonical = root.querySelector('link[rel="canonical"]')?.getAttribute('href');
      expect(allSitemaps).toContain(`<loc>${canonical}</loc>`);
    }
  });
});
