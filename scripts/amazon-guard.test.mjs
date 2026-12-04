import { describe, expect, it } from 'vitest';
import { isAmazonUrl } from './amazon-guard.mjs';

describe('isAmazonUrl', () => {
    it.each([
        'https://www.amazon.com/dp/B00I0ZGOZM',
        'https://amazon.com/dp/B00I0ZGOZM?tag=hardwatersolv-20',
        'https://smile.amazon.co.uk/dp/B00I0ZGOZM',
        'https://www.amazon.de/dp/B00I0ZGOZM',
        'https://amzn.to/3abcdEF',
        'https://amzn.com/B00YFOTWZG',
        'https://a.co/d/abc123',
        'https://m.media-amazon.com/images/I/x.jpg',
        'HTTPS://WWW.AMAZON.COM/dp/B00I0ZGOZM',
        'not a url',
    ])('blocks %s', (url) => {
        expect(isAmazonUrl(url)).toBe(true);
    });

    it.each([
        'https://images.pexels.com/photos/1/pexels-photo-1.jpeg',
        'https://www.epa.gov/privatewells',
        'https://www.pentair.com/manual.pdf',
        'https://notamazon.com/page',
        'https://amazon.com.evil.example/page',
        'https://www.data.co/page',
    ])('allows %s', (url) => {
        expect(isAmazonUrl(url)).toBe(false);
    });
});
