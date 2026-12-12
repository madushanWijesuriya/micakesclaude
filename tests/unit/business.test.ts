import { describe, expect, it } from 'vitest';
import { business, isBusinessComplete } from '../../src/data/business';
import { bakerySchema } from '../../src/lib/schema';

describe('business data (PRD)', () => {
  it('is complete', () => {
    expect(isBusinessComplete).toBe(true);
  });

  it('uses the owner WhatsApp number in both formats', () => {
    expect(business.whatsapp).toBe('94758573043');
    expect(business.telephone).toBe('+94 75 857 3043');
    expect(business.telephone?.replace(/\D/g, '')).toBe(business.whatsapp);
  });

  it('gives the area only, no street address', () => {
    expect(business.address).toEqual({
      addressLocality: 'Nugegoda',
      addressRegion: 'Western Province',
      addressCountry: 'LK',
    });
    expect(business.areaServed).toBe('Colombo District');
  });
});

describe('bakerySchema (SEO #4)', () => {
  const schema = bakerySchema(new URL('https://example.com/'), 'https://example.com/logo.png');

  it('carries the shared NAP and service area', () => {
    expect(schema).toMatchObject({
      '@type': 'Bakery',
      name: 'Mi Cakes',
      telephone: '+94 75 857 3043',
      address: { '@type': 'PostalAddress', addressLocality: 'Nugegoda', addressCountry: 'LK' },
      areaServed: { '@type': 'AdministrativeArea', name: 'Colombo District' },
    });
  });

  it('has no offers or price fields', () => {
    const json = JSON.stringify(schema);
    expect(json).not.toMatch(/offers|price/i);
  });
});
