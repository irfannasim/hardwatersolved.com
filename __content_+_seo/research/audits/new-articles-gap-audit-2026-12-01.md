# New-article gap audit: the 8 Search Console articles against the existing standard

Written 2026-12-01. These figures come from the article Markdown in `content/blog/`, from the renderer `app/_lib/BlogPostView.tsx` and from the GSC Pages sheet (`research/gsc/gsc-performance-2026-12-01.xlsx`). No edits were made to produce this audit.

## The existing standard: the 6 best-performing informational pages

These are the six informational pages with the most clicks in the GSC Pages sheet (web search, last 6 months).

| Page | Clicks / impr. / pos. | Featured image (Pexels id) and alt text | In-body photos | Diagrams (SVG) | Amazon product links | Commercial guide links | FAQ | Disclosure |
|---|---|---|---|---|---|---|---|---|
| brown-water-after-softener-regeneration | 62 / 3,446 / 7.3 | 16981126: "Corroded metal water pipe against a weathered wall, showing the iron staining…" | 0 | 2 | **0** | none | 6 | none (no Amazon link) |
| where-can-a-water-softener-drain | 33 / 2,354 / 8.7 | 8146199: "Small laundry room with a washing machine beside a utility sink whose drain…" | 1 | 1 | **0** | none | 6 | none |
| air-in-faucets-after-softener-service | 33 / 1,728 / 6.4 | 31213992: "Water flowing from a faucet into a white bathroom sink…" | 2 | 2 | **0** | none | 6 | none |
| water-softener-with-no-drain-or-outlet | 29 / 670 / 7.3 | 31602334: "Small laundry room with a top-load washer and dryer, a wall outlet beside…" | 0 | 2 | **0** | best-water-softener-for-apartments | 6 | none |
| how-to-sanitize-a-water-softener | 21 / 1,370 / 12.5 | 1005731: "Small glass measuring cup marked in fluid ounces and milliliters…" | 0 | 2 | **0** | none | 6 | none |
| water-softener-bypass-valve-leaking | 21 / 797 / 6.9 | 34104333: "Wall-mounted valve with its handle on a run of metal pipes…" | 0 | 2 | **0** | none | 6 | none |

**What the standard is:**

- **Featured image.** Every one of the six has a Pexels `featuredImage` with a descriptive `ogImageAlt`. It is cached to `public/images/pexels/` by `npm run prebuild`, and that cache is committed. Across all 268 informational pages, only 3 have no featured image, and all 3 are new articles from this batch.
- **Diagrams.** Each has 1 or 2 SVG diagrams in `public/diagrams/`. In-body photos are rare (0 to 2).
- **Amazon product links: none.** Across all 268 informational pages there are 0 Amazon links, buttons or product blocks. This follows the content plan's rules: "Every troubleshooting article ends by resolving the reader's problem — not by recommending a product. The commercial handoff … points at a *category* decision page, never a product" (`plan/whole-house-water-softener-troubleshooting-first-plan.md`, Publishing Strategy).
- **Commercial links** run only to category guide pages in `money-pages/`, at most 3 per page; four of the top six have none.
- **Product blocks.** Amazon buttons, written as `[Check price on Amazon](https://www.amazon.com/dp/ASIN)` and rendered through `AffiliateLink` with the env tag and `rel="sponsored nofollow noopener noreferrer"`, appear only on commercial pages. On those pages `AffiliateDisclosure` is injected automatically when `containsAmazonLink()` finds a link (BlogPostView.tsx line 221). No informational page triggers it.
- **FAQ.** 6 per page, in frontmatter only.

## The 8 new articles against that standard

| Article | Featured image | Diagrams | Amazon product links | Commercial guide links | Gap against the existing standard |
|---|---|---|---|---|---|
| florida-well-water-treatment | Yes (11268585, Rainbow Springs FL) | 1 | 0 | 3: best-air-injection-iron-filters, best-filters-for-sulfur-smell-in-well-water, best-water-softener-for-well-water | None. At the 3-link cap |
| rusty-water-after-installing-water-softener | **No** | 1 | 0 | 1: best-iron-filters-for-well-water | **Missing featured image.** FAQ has 5, the standard is 6 (minor) |
| water-softener-settings-calculator | **No** | 1 | 0 | none | **Missing featured image** |
| portable-water-softener-in-an-apartment | Yes (7614539, washer/dryer cabinet) | 2 | 0 | 3: best-portable-water-softeners, best-water-softener-for-apartments, on-the-go-portable-water-softener-review | None. At the 3-link cap |
| how-to-test-well-water-ph | Yes (41320074, faucet into glass) | 2 | 0 | 1: best-acid-neutralizers-for-well-water | None |
| water-softener-tripping-breaker-or-gfci | Yes, but **unsuitable** (28950842: open enclosure of DIN-rail breakers, not a US home panel or GFCI outlet) | 2 | 0 | none | **Featured image to replace** with a correct image or a diagram-style graphic |
| brine-tank-smells | **No** | 1 | 0 | 1: best-replacement-brine-tanks | **Missing featured image** |
| hard-water-scale-remover-by-surface | Yes (4239130, gloved hands spraying a chrome faucet) | 1 | 0 | 1: best-portable-water-softeners | None |

**Decision (owner, 2026-12-02): images only.** Fix the featured images: add the 3 missing ones and replace the unsuitable breaker image. Keep the 8 articles consistent with every other informational page: links to commercial guide pages only, no Amazon buttons. The products below stay listed for research.

**Finding.** Against the existing informational standard, the real gaps are featured images: 3 missing and 1 unsuitable. "No Amazon product links" is not a gap; it matches every one of the 268 existing informational pages and the plan's linking rule. Adding Amazon buttons to these 8 would make them the only informational pages on the site with product buttons.

## If product buttons are wanted anyway: verified ASINs available per article

All of these ASINs are already linked on existing pages, are in the product dossier (`research/asin/2026-09-29-amazon-high-ticket-products/`), and are not among the 10 still pending on the verification checklist. Each button would count toward the 3-commercial-link cap.

| Article | Fitting verified product (ASIN, name as already on the site, source page) | Room under the 3-link cap? |
|---|---|---|
| florida-well-water-treatment | B004FVZHLC AFWFilters Air Injection Silver 10; B0C93PNSS1 Oceanic AIO 12x52 (best-air-injection-iron-filters); B075ZFYTNH AFWFilters Iron Pro 48k (best-water-softener-for-well-water) | **No.** Already 3 guide links, which must stay |
| rusty-water-after-installing-water-softener | B004FVZHLC AFWFilters Air Injection Silver 10, B0082BKX3I AFWFilters Filox 10 (best-iron-filters-for-well-water); B07XLP2T2Y iSpring WSP50ARB, B0CL9Q42LV WECO SEDFLUSH (best-sediment-filters-for-well-water) | Yes, 2 slots |
| water-softener-settings-calculator | None fits. A hardness test kit is the natural product, and none is in the dossier | n/a |
| portable-water-softener-in-an-apartment | B00KVPNURO On The Go standard, B00KVPNVJ6 On The Go double OTG4-DBLSOFT, B085Q2LBJV On The Go double with brass adapters (best-portable-water-softeners) | **No.** Already 3 guide links |
| how-to-test-well-water-ph | B005SR0P6E AFWFilters 48k softener + backwashing neutralizer, B0CJ2SXGXQ, B0FR69254M (best-acid-neutralizers-for-well-water) | Yes, 2 slots. But the reader's immediate need is a pH meter or strips, which have no verified ASIN |
| water-softener-tripping-breaker-or-gfci | None fits. A GFCI outlet tester or replacement transformer is the natural product, and none is in the dossier | n/a |
| brine-tank-smells | B07F9XKKS7 AFWFilters 18x33 black round with float and air check, B00AU3Q4HK 18x33 with 2310 safety float (best-replacement-brine-tanks) | Yes, 2 slots |
| hard-water-scale-remover-by-surface | B00KVPNURO On The Go standard (best-portable-water-softeners). The natural product, a scale remover, has no verified ASIN | Yes, 2 slots |

## Needs ASIN research (no verified ASIN exists; nothing was invented)

Most of these products usually sell below the site's $100+ pick rule (plan Part 2), so they would also need an exception to that rule.

| Article | Product type a reader needs | Suggested Amazon search query to verify |
|---|---|---|
| water-softener-settings-calculator | Total hardness drop-test kit (gpg) | `total hardness test kit drop count gpg` |
| how-to-test-well-water-ph | Pocket pH meter with ATC and two-point calibration, ±0.1 pH | `pH meter ATC two point calibration 0.01 resolution` |
| how-to-test-well-water-ph | pH calibration buffer solutions 4.01 / 7.00 | `pH buffer solution 4.01 7.00 calibration` |
| water-softener-tripping-breaker-or-gfci | Plug-in GFCI receptacle tester | `GFCI outlet tester receptacle` |
| water-softener-tripping-breaker-or-gfci | Replacement softener transformer (model-specific: Fleck 24 V AC, Clack 15 V DC) | `Fleck 5600SXT transformer 24V` / `Clack WS1 power adapter 15V` |
| hard-water-scale-remover-by-surface | Acid scale remover safe for plated finishes; stone-safe (non-acid) cleaner | `lime scale remover bathroom` / `natural stone cleaner pH neutral` |
| rusty-water-after-installing-water-softener | Post-softener whole-house sediment cartridge housing | `whole house sediment filter housing 1 inch` |
| portable-water-softener-in-an-apartment | Shower-specific softener (On The Go sells one; not on the site) | `On The Go shower water softener` |
| brine-tank-smells | Replacement float / brine valve assembly (2310) | `Fleck 2310 safety brine valve float` |
