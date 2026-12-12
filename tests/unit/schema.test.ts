import { describe, expect, it } from 'vitest';
import { imageGallerySchema } from '../../src/lib/schema';

describe('imageGallerySchema', () => {
  const site = new URL('https://example.com/');
  const schema = imageGallerySchema({
    name: 'Cake gallery',
    path: '/gallery/',
    site,
    images: [{ src: '/_astro/a.webp', name: 'Crown cake', caption: 'Cream cake with a crown' }],
  });

  it('builds an ImageGallery with absolute image URLs', () => {
    expect(schema).toEqual({
      '@context': 'https://schema.org',
      '@type': 'ImageGallery',
      name: 'Cake gallery',
      url: 'https://example.com/gallery/',
      image: [
        {
          '@type': 'ImageObject',
          contentUrl: 'https://example.com/_astro/a.webp',
          name: 'Crown cake',
          caption: 'Cream cake with a crown',
        },
      ],
    });
  });
});
