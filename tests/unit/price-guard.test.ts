import { describe, expect, it } from 'vitest';
import { findPriceText } from '../../src/lib/price-guard';

describe('findPriceText', () => {
  it.each([
    'Only Rs 4500',
    'Rs.4,500',
    'from rs. 3000',
    '4500 LKR',
    'LKR 4,500.00',
    'රු 4500',
    '4500 රු',
    '$25',
    '25 USD',
    'Rs 3500/-',
    '3,500/-',
    '3,500/=',
    '4500 rupees',
    'Rupees 4500',
  ])('flags %j', (text) => {
    expect(findPriceText(text)).not.toBeNull();
  });

  it.each([
    'Order / Ask price on WhatsApp',
    'Two-tier rose cake for 50 guests',
    'Bringing Your Imaginations to Life',
    'Open 9am to 6pm, 7 days',
    'Hers and yours',
  ])('passes %j', (text) => {
    expect(findPriceText(text)).toBeNull();
  });
});
