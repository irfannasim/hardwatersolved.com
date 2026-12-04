@AGENTS.md

# Content & SEO working conventions

`__content_+_seo/` is organised so that finished work and exploratory work never mix (layout in `__content_+_seo/README.md`):

| Directory | Holds | Rule |
|---|---|---|
| `plan/` | The content plan, plus the content-growth work plan | **Exactly one content plan file.** Superseding it means deleting the old one, not keeping both |
| `prompts/` | Reusable prompt and constraint files | `seo-constraints.md` is authoritative for SEO rules |
| `research/` | Evidence, grouped by kind: `asin/` (product dossier and ASIN checks), `audits/`, `gsc/` (Search Console exports) | See `research/README.md` |
| `content/blog/money-pages/` | Published commercial-intent articles (`.md`) | One file per article; slug = filename |
| `content/blog/info-pages/` | Published informational articles (`.md`) | One file per article; slug = filename |

Rules that apply to every content task here:

- **Put experiments, research, audits and data exports in `__content_+_seo/research/`**, never loose in the repo root or alongside the plan. Throwaway scripts belong in the session scratchpad instead.
- **Delete superseded files rather than leaving them.** Git history is the archive. Stale plans and duplicate outlines get followed by mistake.
- **Never generate articles from a templated outline.** A plan that reuses one outline structure across many articles produces near-duplicate pages and is the thing this plan was rebuilt to fix. Each article carries its own angle.
- Article frontmatter fields the site actually reads: `title`, `seoTitle`, `seoDescription`, `excerpt`, `date`, `updatedDate`, `author`, `category`, `featuredImage`, `ogImageAlt`, `canonical`, `faqs`.
- **FAQs go in frontmatter only** (`faqs:`), never repeated in the body — the renderer emits them as a section plus FAQPage schema.
- **The folders are internal grouping only.** Every article publishes at `/blog/<slug>/` whichever folder holds it; the folder name never appears in a URL. A new commercial article (plan Part 2) goes in `money-pages/`, an informational one in `info-pages/`. Slugs must be unique across both folders: a duplicate fails the build.
- Body content starts at `##`; the `<h1>` comes from `title`.
- Internal links use `/blog/<slug>/` with a trailing slash (`trailingSlash: true`).
- Images: Pexels URLs in markdown, cached to `public/images/pexels/` by `npm run prebuild`. Every image on the site must be unique, with descriptive alt text.
- **Diagrams are SVG, and required wherever a reader needs one.** Every time you write or edit an article, check it for flows, anatomy, sequences, levels, decision chains and scales. Draw those as SVG in `public/diagrams/`, following `__content_+_seo/prompts/diagram-guidelines.md`. Never use ASCII/text diagrams. Never convert diagrams to PNG or JPG. Never use a metaphorical stock photo ("the kind of…", "similar to…") where a diagram belongs. Replace it or delete it. Before finishing, run `npm run check:diagrams` and look at every rendered PNG yourself to confirm nothing overlaps.

## Daily workflow for new articles

New informational and troubleshooting articles come only from `__content_+_seo/plan/master-article-plan.md`. It holds the queue, tick boxes, rules and verification list.

1. **Before writing,** run `npm run plan:status`. It must print `plan:status OK`.
2. **Write only the next 10 unticked items, in order** (the script prints them as "next up"). One commit per article.
3. **After each article is committed,** tick its line in the same commit or the one immediately after it: change `[ ]` to `[x]`, append `done <commit hash> <YYYY-MM-DD>`, and update the Progress line at the top.
4. **After the day's articles,** run `npm run plan:status`, `npm test`, `npm run build` (which also runs `check:affiliate`) and `npm run check:diagrams` on every new SVG.
5. **Never write an article whose slug is not in the plan.** Add it to the plan first, with a new permanent ID, after checking it against the published pages (titles, H2s and intent) and the plan's *Dropped/merged* list. `plan:status` fails if a planned slug is duplicated or already published but not ticked.
6. **Never send a request to Amazon.** Link checks, source checks and any script or writer agent working on an article must skip `amazon.*`, `amzn.to`, `amzn.com` and `a.co` URLs entirely: no `curl`, `fetch`, WebFetch or browser visit, not even a HEAD request. Amazon buttons are verified offline by `check:affiliate` and against `__content_+_seo/research/asin/`, never by visiting the listing. See *Affiliate links* below.

## Affiliate links

- **Hard rule: nothing touches Amazon over the network.** No script, link checker, writer or subagent may send a request to an Amazon host (`amazon.<any tld>` and its subdomains, `amzn.to`, `amzn.com`, `a.co`, Amazon image hosts). This includes one-off checks of a button URL. `check:affiliate` (`scripts/check-affiliate-links.mjs`) checks the tag and format of every Amazon link in the built HTML offline.
- **Any code that makes outbound requests must skip Amazon by default** by calling `isAmazonUrl()` from `scripts/amazon-guard.mjs` before each request, including redirects. `download-images.mjs` already does. When writing a throwaway link checker in a scratchpad, filter Amazon URLs out before the first request, not after.
- **Why this rule is spelled out:** on 2026-12-04 a writer agent's link-check loop for `salty-tasting-well-water` ran `curl` against that page's two `amazon.com/dp/` button URLs. No content was taken from the responses, but the request itself broke the rule.
- ASINs come only from `__content_+_seo/research/asin/` and must already be linked on the site. No price, rating, stock or availability claims.
