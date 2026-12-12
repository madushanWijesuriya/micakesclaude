import { describe, expect, it } from 'vitest';
import {
  CTA_LABEL,
  cakeMessage,
  customOrderMessage,
  flavourCardMessage,
  formatOrderDate,
  minOrderDate,
  orderMessage,
  plainCakeMessage,
  categoryMessage,
  generalMessage,
  whatsappLink,
} from '../../src/lib/whatsapp';

describe('whatsappLink', () => {
  it('builds a wa.me link with an encoded message', () => {
    expect(whatsappLink('94771234567', 'Hi & hello?')).toBe(
      'https://wa.me/94771234567?text=Hi%20%26%20hello%3F',
    );
  });

  it('rejects numbers that are not digits only', () => {
    expect(() => whatsappLink('+94 77 123 4567', 'Hi')).toThrow();
    expect(() => whatsappLink('077-1234567', 'Hi')).toThrow();
    expect(() => whatsappLink('', 'Hi')).toThrow();
  });
});

describe('messages', () => {
  it('names the cake', () => {
    expect(cakeMessage('Two-tier rose cake')).toBe(
      "Hi Mi Cakes, I'd like to order / ask the price of: Two-tier rose cake",
    );
  });

  it('names the category', () => {
    expect(categoryMessage('birthday cake')).toBe(
      "Hi Mi Cakes, I'd like to order / ask the price of a birthday cake",
    );
    expect(categoryMessage('cupcake order')).toBe(
      "Hi Mi Cakes, I'd like to order / ask the price of a cupcake order",
    );
  });

  it('has a general message', () => {
    expect(generalMessage()).toBe("Hi Mi Cakes, I'd like to order a cake.");
  });

  it('uses the fixed CTA label', () => {
    expect(CTA_LABEL).toBe('Order / Ask price on WhatsApp');
  });
});

describe('order sheet messages (DESIGN.md "Order sheet")', () => {
  const cake = cakeMessage('Pink butterfly birthday cake');

  it('puts every field on its own line, in order', () => {
    expect(
      orderMessage(cake, {
        flavour: 'Chocolate',
        size: '1kg',
        date: '2026-12-20',
        messageOnCake: 'Happy birthday Amma',
        fulfilment: 'delivery',
        area: 'Maharagama',
      }),
    ).toBe(
      [
        "Hi Mi Cakes, I'd like to order / ask the price of: Pink butterfly birthday cake",
        'Flavour: Chocolate',
        'Size: 1kg',
        'Date: 20 Dec 2026',
        'Message on cake: "Happy birthday Amma"',
        'Delivery to: Maharagama',
      ].join('\n'),
    );
  });

  it('is just the cake line when only the cake is given', () => {
    expect(orderMessage(cake, {})).toBe(cake);
    expect(orderMessage(cake, { flavour: '', size: '  ', messageOnCake: ' ', date: '', area: '' })).toBe(cake);
  });

  it('names a plain cake by its flavour and asks for pickup', () => {
    expect(plainCakeMessage('Ribbon')).toBe("Hi Mi Cakes, I'd like to order / ask the price of: normal ribbon cake");
    expect(orderMessage(plainCakeMessage('Ribbon'), { size: '500g', fulfilment: 'pickup' })).toBe(
      [
        "Hi Mi Cakes, I'd like to order / ask the price of: normal ribbon cake",
        'Size: 500g',
        'Pickup from Nugegoda',
      ].join('\n'),
    );
  });

  it('takes cupcake sizes', () => {
    expect(orderMessage(cakeMessage('Pastel rose cupcakes'), { flavour: 'Butter', size: 'Box of 12', date: '2027-01-03' })).toBe(
      [
        "Hi Mi Cakes, I'd like to order / ask the price of: Pastel rose cupcakes",
        'Flavour: Butter',
        'Size: Box of 12',
        'Date: 3 Jan 2027',
      ].join('\n'),
    );
  });

  it('leaves out the delivery line when no area is typed', () => {
    expect(orderMessage(cake, { fulfilment: 'delivery', area: ' ' })).toBe(cake);
  });

  it('names a flavour card as "a <flavour> cake"', () => {
    expect(flavourCardMessage('Chocolate ganache')).toBe(
      "Hi Mi Cakes, I'd like to order / ask the price of: a chocolate ganache cake",
    );
  });
});

describe('custom cake message (DESIGN.md "Custom cake")', () => {
  it('has occasion, idea, the normal lines and the reference photo line', () => {
    expect(
      customOrderMessage({
        occasion: 'Kids birthday',
        idea: 'A dinosaur cake in green',
        flavour: 'Chocolate',
        size: '1.5kg',
        date: '2026-12-24',
        messageOnCake: 'Happy 5th Nimal',
        fulfilment: 'pickup',
      }),
    ).toBe(
      [
        "Hi Mi Cakes, I'd like a custom cake.",
        'Occasion: Kids birthday',
        'Idea: A dinosaur cake in green',
        'Flavour: Chocolate',
        'Size: 1.5kg',
        'Date: 24 Dec 2026',
        'Message on cake: "Happy 5th Nimal"',
        'Pickup from Nugegoda',
        "I'll send a reference photo in this chat.",
      ].join('\n'),
    );
  });

  it('keeps the reference photo line when nothing else is filled in', () => {
    expect(customOrderMessage({})).toBe(
      ["Hi Mi Cakes, I'd like a custom cake.", "I'll send a reference photo in this chat."].join('\n'),
    );
  });
});

describe('order dates', () => {
  it('formats a date input value as "20 Dec 2026"', () => {
    expect(formatOrderDate('2026-12-20')).toBe('20 Dec 2026');
    expect(formatOrderDate('2027-05-01')).toBe('1 May 2027');
    expect(formatOrderDate('not a date')).toBe('');
  });

  it('sets the earliest date to today + 4 days, across month ends', () => {
    expect(minOrderDate(new Date(2026, 11, 12))).toBe('2026-12-16');
    expect(minOrderDate(new Date(2026, 11, 30))).toBe('2027-01-03');
  });
});
