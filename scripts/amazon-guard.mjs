// Hard rule: no script, link checker or writer may send a request to Amazon.
// Affiliate links are checked offline (scripts/check-affiliate-links.mjs reads the built HTML);
// they are never fetched. Any code that makes outbound requests must call isAmazonUrl() first
// and skip the URL when it returns true.

// amazon.<tld> and every subdomain of it (www.amazon.com, smile.amazon.co.uk, m.media-amazon.com …),
// plus the Amazon short-link and redirect hosts.
const AMAZON_HOST = /(^|\.)(amazon\.[a-z.]{2,6}|media-amazon\.com|amazon-adsystem\.com|ssl-images-amazon\.com|amzn\.(to|com|eu|asia)|a\.co)$/i;

/** True if `url` points at an Amazon-owned host. Unparseable input counts as Amazon (fail closed). */
export function isAmazonUrl(url) {
    let host;
    try {
        host = new URL(String(url)).hostname;
    } catch {
        return true;
    }
    return AMAZON_HOST.test(host.replace(/\.$/, ''));
}
