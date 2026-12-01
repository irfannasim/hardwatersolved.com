# Content Growth Audit

_Phase 1, read-only. Generated 2026-12-01 on `master` at `c1f2aea`. Git-ignored through `.git/info/exclude` (no tracked file changed). Nothing in `content/` was edited._

## Sources and limits

- **Content plan used:** `__content_+_seo/plan/whole-house-water-softener-troubleshooting-first-plan.md`. It is the only plan file in the repo (folder rule: exactly one plan). No other plan, roadmap or keyword file exists in the root, `docs/`, `content/` or any other branch (`content-availability-fixes` is identical to `master`). Last plan commit: `d6777c2`. The plan says it superseded a 500-article draft, which is recoverable from commit `0bb9a2b`. I did not use that draft.
- **Writer rules used:** `__content_+_seo/prompts/seo-constraints.md`, `prompt-with-post-outline.md` and `diagram-guidelines.md`, plus `CLAUDE.md`.
- **Product research used:** `__content_+_seo/research/asin/2026-09-29-amazon-high-ticket-products/`, with 141 ASINs seen on amazon.com on 2026-09-29.
- **Local notes read:** `affiliate-availability-audit.md`, `affiliate-fix-plan.md`, `affiliate-verify-asins.md` and `scripts/check-affiliate-links.mjs`.
- **Traffic data: none.** There is no Search Console, analytics or Vercel export in the repo or the project root. `.vercel/` holds only project metadata, and `ClarityAnalytics.tsx` is a tracker, not data. **Every priority below is ranked by commercial intent and topical fit, not traffic. No traffic numbers are stated or implied.**
- **Amazon was not accessed.** Availability, prices and ratings were not checked live. ASIN status comes from the articles' own 1–2 October 2026 checks and the 2026-09-29 research.

## Phase 0: conventions learned

| Area | Convention |
|---|---|
| Location | `content/blog/money-pages/` (112 commercial) and `content/blog/info-pages/` (260 informational). Both publish at `/blog/<slug>/`. Folders are internal only |
| Frontmatter | `title`, `seoTitle` (60 chars max; year only in seoTitle, never in the slug), `seoDescription` (160 max), `excerpt`, `date`, `updatedDate` (on 98 pages), `author: "Irfan Nasim"`, `category`, `featuredImage` (Pexels), `ogImageAlt`, `faqs` (frontmatter only; renders a section plus FAQPage JSON-LD) |
| Categories | Commercial: `Best Picks` 49, `Reviews` 30, `Comparisons` 18, `Prices and Buying` 15. Informational: 10 topic categories |
| Body | Starts at `##`. Bold focus keyword in the first sentence, and the answer in the first 60 words |
| Commercial pattern | Method box (`> **Method.**` or `How These Picks Were Chosen`: included, excluded, "Prices are not listed here") → at-a-glance table → normalised spec table (capacity at 6 lb/cu ft, bed-area flow) → SVG decision chart → picks as `### Best for X: Product` with `**Wrong for:**` → "Buy none of these if…" → "Before you order" |
| Amazon links | Plain `[Check price on Amazon](https://www.amazon.com/dp/ASIN)` in markdown. `BlogPostView` renders them as buttons through `AffiliateLink` (tag plus `rel="sponsored nofollow noopener noreferrer"`). Never hand-write `?tag=` (the check script fails the build) |
| Disclosure | Automatic (`AffiliateDisclosure`) above the body on every page with an Amazon link, plus a footer line. The hand-written line is kept only on 4 money pages with no Amazon link |
| Internal links | `/blog/<slug>/` with a trailing slash. **Plan linking rules:** commercial pages never link to other commercial pages (plain-text naming only). Commercial pages link to informational pages. An informational page carries at most **3** commercial links, placed only where equipment is the real answer |
| Product rules (plan) | Every pick sold on Amazon.com at a normal price of **$100 or more**. No "we tested". Dealer brands (Culligan, Kinetico, EcoWater, RainSoft, Hague, Rheem) are not on Amazon, so their pages carry an "Amazon alternatives" block |
| Diagrams | Hand-drawn SVG in `public/diagrams/`, checked with `npm run check:diagrams`. Every article has at least one |
| Length | Informational: median 1,886 words (range 1,172 to 3,476). Commercial: median 2,092 (range 1,376 to 2,705) |
| Tone | Plain, sourced, US English, no hype, states limits ("Wrong for", "Buy none of these if") |


## (a) Inventory: all 372 articles

Plan # = item number in the plan. Intent: derived from `category` for commercial pages, and from slug pattern for informational pages. Amazon = number of Amazon buttons in the body. Links in and out = internal `/blog/` links between articles. Last commit = date of the last git commit touching the file.

**Intent mix:** informational 217 · how-to 18 · informational (comparison) 25 · best-of 49 · review 30 · comparison 18 · commercial (price/buying) 15

| Plan # | Slug | Title | Category | Intent | Words | Amazon | ASINs | In | Out | Date / updated | Last commit |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | problems-mistaken-for-hard-water | Household Problems Commonly Mistaken for Hard Water | Hard Water Symptoms | informational | 1671 | 0 |  | 15 | 10 | 2026-09-08 / 2026-09-25 | 2026-10-01 |
| 2 | white-spots-on-faucets | White Spots on Faucets: Hard Water or Something Else? | Hard Water Symptoms | informational | 1172 | 0 |  | 14 | 4 | 2026-09-07 | 2026-10-01 |
| 3 | scale-on-faucet-aerators | Why Scale Keeps Forming Around Faucet Aerators | Hard Water Symptoms | informational | 1360 | 0 |  | 8 | 4 | 2026-09-08 / 2026-09-25 | 2026-10-01 |
| 4 | soap-wont-lather-in-hard-water | Why Soap Won't Lather in Hard Water | Hard Water Symptoms | informational | 1238 | 0 |  | 11 | 4 | 2026-09-07 / 2026-09-25 | 2026-10-01 |
| 5 | hard-water-and-dry-skin | Can Hard Water Make Skin Feel Dry After Showering? | Hard Water Symptoms | informational | 1202 | 0 |  | 5 | 4 | 2026-09-08 / 2026-09-25 | 2026-10-01 |
| 6 | hard-water-and-hair | Why Hair Feels Waxy or Dull in Hard Water | Hard Water Symptoms | informational | 1287 | 0 |  | 4 | 6 | 2026-09-08 / 2026-09-25 | 2026-10-03 |
| 7 | laundry-stiff-after-washing | Why Laundry Feels Stiff After Washing | Hard Water Symptoms | informational | 1326 | 0 |  | 4 | 5 | 2026-09-08 / 2026-09-25 | 2026-10-01 |
| 8 | cloudy-glasses-etching-or-hard-water | Cloudy Glasses After Dishwashing: Etching or Hard Water? | Hard Water Symptoms | informational | 1371 | 0 |  | 6 | 4 | 2026-09-09 / 2026-09-25 | 2026-10-01 |
| 9 | dishwasher-white-film-on-dishes | Why a Dishwasher Leaves a White Film on Dishes | Hard Water Symptoms | informational | 1370 | 0 |  | 3 | 4 | 2026-09-09 / 2026-09-25 | 2026-10-01 |
| 10 | hard-water-ring-in-toilet | What Causes a Hard Water Ring in the Toilet? | Hard Water Symptoms | informational | 1598 | 0 |  | 2 | 4 | 2026-09-09 / 2026-09-25 | 2026-10-01 |
| 11 | hard-water-clogged-showerhead | Why Hard Water Clogs Showerheads | Hard Water Symptoms | informational | 1491 | 0 |  | 4 | 4 | 2026-09-09 / 2026-09-25 | 2026-10-01 |
| 12 | scale-reducing-water-pressure | Can Scale Buildup Reduce Household Water Pressure? | Hard Water Symptoms | informational | 1612 | 0 |  | 7 | 5 | 2026-09-09 / 2026-09-25 | 2026-10-01 |
| 13 | scale-in-tankless-water-heater | Signs of Scale Inside a Tankless Water Heater | Hard Water Symptoms | informational | 1830 | 0 |  | 8 | 6 | 2026-09-10 / 2026-09-25 | 2026-10-01 |
| 14 | hard-water-sediment-in-water-heater | Hard Water Sediment in a Storage Water Heater | Hard Water Symptoms | informational | 1705 | 0 |  | 14 | 3 | 2026-09-10 / 2026-09-25 | 2026-10-01 |
| 15 | humidifier-white-dust | Why a Humidifier Leaves White Dust | Hard Water Symptoms | informational | 1761 | 0 |  | 3 | 4 | 2026-09-10 / 2026-09-25 | 2026-10-01 |
| 16 | limescale-in-kettles-coffee-makers-and-irons | Scale in Kettles, Coffee Makers and Steam Irons | Hard Water Symptoms | informational | 1910 | 0 |  | 4 | 4 | 2026-09-10 / 2026-09-25 | 2026-10-01 |
| 17 | hard-water-and-refrigerator-ice-makers | Can Hard Water Damage a Refrigerator Ice Maker? | Hard Water Symptoms | informational | 1901 | 0 |  | 3 | 4 | 2026-09-10 / 2026-09-25 | 2026-10-01 |
| 18 | hard-water-spots-on-car | Why Hard Water Leaves Spots After Washing a Car | Hard Water Symptoms | informational | 2545 | 0 |  | 1 | 3 | 2026-09-11 / 2026-09-25 | 2026-10-01 |
| 19 | why-hot-water-causes-more-scale | Why Hot Water Shows More Scale Than Cold Water | Hard Water Fundamentals | informational | 3085 | 0 |  | 4 | 3 | 2026-09-11 / 2026-09-25 | 2026-10-01 |
| 20 | why-is-well-water-hard | Why Is Well Water Often Hard? | Well Water | informational | 1601 | 0 |  | 7 | 5 | 2026-09-11 / 2026-09-25 | 2026-10-01 |
| 21 | how-to-test-water-hardness-at-home | How to Test Water Hardness at Home | Water Testing | how-to | 1270 | 0 |  | 39 | 5 | 2026-09-07 / 2026-09-25 | 2026-10-01 |
| 22 | hardness-test-strips-vs-drop-test-kits | Hardness Test Strips vs Drop Test Kits | Water Testing | informational (comparison) | 2455 | 0 |  | 8 | 3 | 2026-09-11 / 2026-09-25 | 2026-10-01 |
| 23 | home-water-test-vs-lab-test | Home Water Test Kit vs Certified Laboratory Test | Water Testing | informational (comparison) | 1565 | 0 |  | 10 | 3 | 2026-09-11 | 2026-10-01 |
| 24 | how-to-read-a-water-hardness-report | How to Read Your Water Hardness Report | Water Testing | how-to | 2314 | 0 |  | 10 | 6 | 2026-09-14 / 2026-09-25 | 2026-10-01 |
| 25 | water-hardness-units-gpg-ppm | Water Hardness Units: GPG, PPM and mg/L | Water Testing | informational | 1787 | 0 |  | 13 | 5 | 2026-09-14 / 2026-09-25 | 2026-10-01 |
| 26 | what-hardness-level-is-too-hard | What Water Hardness Level Is Considered Too Hard? | Hard Water Fundamentals | informational | 1361 | 0 |  | 30 | 5 | 2026-09-07 / 2026-09-25 | 2026-10-01 |
| 27 | do-you-need-a-whole-house-water-softener | Do You Actually Need a Whole-House Water Softener? | Hard Water Fundamentals | informational | 1706 | 0 |  | 15 | 8 | 2026-09-14 / 2026-09-25 | 2026-10-03 |
| 28 | water-hardness-sampling-mistakes | Common Water Hardness Sampling Mistakes | Water Testing | informational | 2752 | 0 |  | 11 | 6 | 2026-09-14 / 2026-09-25 | 2026-10-01 |
| 29 | hardness-test-differs-between-faucets | Why Hardness Test Results Differ Between Faucets | Water Testing | informational | 1439 | 0 |  | 7 | 5 | 2026-09-14 / 2026-09-25 | 2026-10-01 |
| 30 | how-to-test-well-water-hardness | How to Test Hardness in Private Well Water | Well Water | how-to | 2338 | 0 |  | 8 | 9 | 2026-09-15 / 2026-09-25 | 2026-10-01 |
| 31 | test-iron-and-manganese-before-sizing | Test Iron and Manganese Before Sizing a Softener | Well Water | informational | 2161 | 0 |  | 30 | 7 | 2026-09-15 / 2026-09-25 | 2026-10-03 |
| 32 | interpreting-ph-and-hardness-together | How to Interpret pH and Hardness Together | Water Testing | informational | 2080 | 0 |  | 17 | 7 | 2026-09-15 / 2026-09-25 | 2026-10-03 |
| 33 | hardness-test-zero-but-scale-remains | Why a Hardness Test Reads Zero but Scale Remains | Water Testing | informational | 2384 | 0 |  | 8 | 7 | 2026-09-15 / 2026-09-25 | 2026-10-01 |
| 34 | water-still-hard-after-installing-softener | Why Water Is Still Hard After Installing a Softener | Softener Troubleshooting | informational | 2633 | 0 |  | 15 | 9 | 2026-09-15 / 2026-09-25 | 2026-10-01 |
| 35 | hardness-returns-before-regeneration | Why Hardness Returns Before the Next Regeneration | Softener Troubleshooting | informational | 2213 | 0 |  | 21 | 8 | 2026-09-16 / 2026-09-25 | 2026-10-01 |
| 36 | why-softened-water-tastes-salty | Why Softened Water Tastes Salty | Softener Troubleshooting | informational | 2074 | 0 |  | 10 | 5 | 2026-09-16 / 2026-09-25 | 2026-10-01 |
| 37 | why-soft-water-feels-slippery | Why Soft Water Feels Slippery | Softener Troubleshooting | informational | 1602 | 0 |  | 7 | 8 | 2026-09-16 / 2026-09-25 | 2026-10-01 |
| 38 | why-softened-water-looks-cloudy | Why Softened Water Looks Cloudy | Softener Troubleshooting | informational | 1823 | 0 |  | 3 | 6 | 2026-09-16 / 2026-09-25 | 2026-10-01 |
| 39 | brown-water-after-softener-regeneration | Why Water Turns Brown After Softener Regeneration | Softener Troubleshooting | informational | 2308 | 0 |  | 12 | 7 | 2026-09-16 / 2026-09-25 | 2026-10-01 |
| 40 | why-softened-water-looks-yellow | Why Softened Water Looks Yellow | Softener Troubleshooting | informational | 2493 | 0 |  | 5 | 11 | 2026-09-17 / 2026-09-25 | 2026-10-03 |
| 41 | black-specks-in-water-after-softener | What Causes Black Specks After a Water Softener? | Softener Troubleshooting | informational | 1882 | 0 |  | 5 | 8 | 2026-09-17 / 2026-09-25 | 2026-10-03 |
| 42 | resin-beads-in-household-plumbing | Why Resin Beads Appear in Household Plumbing | Softener Troubleshooting | informational | 1725 | 0 |  | 11 | 6 | 2026-09-17 / 2026-09-25 | 2026-10-01 |
| 43 | softened-water-metallic-taste | Why Softened Water Has a Metallic Taste | Softener Troubleshooting | informational | 1865 | 0 |  | 6 | 9 | 2026-09-17 / 2026-09-25 | 2026-10-01 |
| 44 | sulfur-smell-after-water-softener | Why a Sulfur Smell Remains After Softening | Well Water | informational | 1958 | 0 |  | 8 | 7 | 2026-09-17 / 2026-09-25 | 2026-10-03 |
| 45 | chlorine-taste-after-water-softener | Why Chlorine Taste Remains After a Water Softener | Softener Troubleshooting | informational | 2032 | 0 |  | 5 | 8 | 2026-09-20 / 2026-09-25 | 2026-10-01 |
| 46 | white-spots-remain-after-softening | Why White Spots and Soap Scum Remain After Softening | Softener Troubleshooting | informational | 1772 | 0 |  | 2 | 9 | 2026-09-20 / 2026-09-25 | 2026-10-01 |
| 47 | dry-skin-after-installing-a-softener | Why Dry Skin Can Continue After Installing a Softener | Softener Troubleshooting | informational | 1783 | 0 |  | 2 | 10 | 2026-09-20 / 2026-09-25 | 2026-10-01 |
| 48 | hot-water-hard-cold-water-soft | Why Hot Water Is Hard but Cold Water Is Soft | Softener Troubleshooting | informational | 2078 | 0 |  | 5 | 11 | 2026-09-20 / 2026-09-25 | 2026-10-01 |
| 49 | only-some-faucets-have-soft-water | Why Only Some Faucets Have Soft Water | Softener Troubleshooting | informational | 1811 | 0 |  | 6 | 10 | 2026-09-20 / 2026-09-25 | 2026-10-01 |
| 50 | how-to-check-if-water-softener-is-working | How to Check If Your Water Softener Is Working | Softener Troubleshooting | how-to | 1895 | 0 |  | 19 | 8 | 2026-09-21 / 2026-09-25 | 2026-10-01 |
| 51 | water-softener-resin-fouling | What Is Water Softener Resin Fouling? | Softener Troubleshooting | informational | 1885 | 0 |  | 19 | 7 | 2026-09-21 / 2026-09-25 | 2026-10-01 |
| 52 | water-softener-resin-life-and-replacement | Water Softener Resin Life and When to Replace It | Softener Troubleshooting | informational | 1926 | 0 |  | 18 | 9 | 2026-09-21 / 2026-09-25 | 2026-10-03 |
| 53 | how-chlorine-damages-softener-resin | How Chlorine Damages Water Softener Resin | Softener Troubleshooting | informational | 1791 | 0 |  | 19 | 8 | 2026-09-21 / 2026-09-25 | 2026-10-03 |
| 54 | water-softener-resin-channeling | What Is Resin Channeling in a Water Softener? | Softener Troubleshooting | informational | 1829 | 0 |  | 13 | 5 | 2026-09-21 / 2026-09-25 | 2026-10-01 |
| 55 | water-softener-salt-bridge | How to Identify and Break a Salt Bridge | Softener Troubleshooting | informational | 2031 | 0 |  | 15 | 7 | 2026-09-22 / 2026-09-25 | 2026-10-01 |
| 56 | salt-mushing-in-brine-tank | What Causes Salt Mushing in a Brine Tank? | Softener Troubleshooting | informational | 2151 | 0 |  | 10 | 5 | 2026-09-22 / 2026-09-25 | 2026-10-01 |
| 57 | water-softener-salt-looks-brown-or-dirty | Why Softener Salt Looks Brown or Dirty | Softener Troubleshooting | informational | 1855 | 0 |  | 7 | 9 | 2026-09-22 / 2026-09-25 | 2026-10-01 |
| 58 | how-much-salt-in-a-brine-tank | How High Should Salt Be in a Brine Tank? | Softener Troubleshooting | informational | 1861 | 0 |  | 8 | 5 | 2026-09-22 / 2026-09-25 | 2026-10-01 |
| 59 | how-to-clean-a-water-softener-brine-tank | How to Clean a Water Softener Brine Tank | Softener Troubleshooting | how-to | 2061 | 0 |  | 13 | 6 | 2026-09-22 / 2026-09-25 | 2026-10-01 |
| 60 | water-softener-resin-and-iron-cleaners | Resin and Iron Cleaners: When and How to Use Them | Softener Troubleshooting | informational | 2486 | 0 |  | 10 | 7 | 2026-09-23 / 2026-09-25 | 2026-10-01 |
| 61 | sediment-prefilter-before-a-softener | When to Replace a Sediment Prefilter Before a Softener | Softener Troubleshooting | informational | 2303 | 0 |  | 17 | 6 | 2026-09-23 / 2026-09-25 | 2026-10-03 |
| 62 | water-softener-maintenance-schedule | Water Softener Maintenance Schedule: Monthly and Annual | Softener Troubleshooting | informational | 2152 | 0 |  | 12 | 8 | 2026-09-23 / 2026-09-25 | 2026-10-01 |
| 63 | when-to-call-a-water-softener-technician | Signs a Water Softener Needs Professional Service | Softener Troubleshooting | informational | 2281 | 0 |  | 12 | 5 | 2026-09-23 / 2026-09-25 | 2026-10-03 |
| 64 | water-softener-not-using-salt | Why a Water Softener Is Not Using Salt | Softener Troubleshooting | informational | 2683 | 0 |  | 16 | 20 | 2026-09-23 / 2026-09-25 | 2026-10-01 |
| 65 | water-softener-using-too-much-salt | Why a Water Softener Uses Too Much Salt | Softener Troubleshooting | informational | 2347 | 0 |  | 8 | 6 | 2026-09-23 / 2026-09-25 | 2026-10-01 |
| 66 | brine-tank-full-of-water-or-overflowing | Why the Brine Tank Is Full of Water or Overflowing | Softener Troubleshooting | informational | 2508 | 0 |  | 11 | 6 | 2026-09-23 / 2026-09-25 | 2026-10-03 |
| 67 | no-water-in-brine-tank | Why There Is No Water in the Brine Tank | Softener Troubleshooting | informational | 2296 | 0 |  | 5 | 6 | 2026-09-23 / 2026-09-25 | 2026-10-01 |
| 68 | water-softener-constantly-draining | Why a Water Softener Keeps Draining | Softener Troubleshooting | informational | 2521 | 0 |  | 13 | 7 | 2026-09-23 / 2026-09-25 | 2026-10-01 |
| 69 | water-softener-stuck-in-regeneration | Why a Water Softener Is Stuck in Regeneration | Softener Troubleshooting | informational | 2145 | 0 |  | 13 | 5 | 2026-09-23 / 2026-09-25 | 2026-10-01 |
| 70 | water-softener-will-not-regenerate | Why a Water Softener Will Not Regenerate | Softener Troubleshooting | informational | 2408 | 0 |  | 5 | 6 | 2026-09-23 / 2026-09-25 | 2026-10-01 |
| 71 | water-softener-error-code-or-blank-display | Softener Display Blank or Showing an Error Code | Softener Troubleshooting | informational | 2547 | 0 |  | 8 | 7 | 2026-09-23 / 2026-09-25 | 2026-10-03 |
| 72 | water-softener-making-noise | Water Softener Noises: Motor, Clicking and Humming | Softener Troubleshooting | informational | 2949 | 0 |  | 3 | 6 | 2026-09-23 / 2026-09-25 | 2026-10-01 |
| 73 | water-softener-leaking-at-control-head | Why a Water Softener Leaks at the Control Head | Softener Troubleshooting | informational | 2536 | 0 |  | 9 | 6 | 2026-09-23 / 2026-09-25 | 2026-10-01 |
| 74 | water-softener-bypass-valve-leaking | Why a Water Softener Bypass Valve Leaks | Softener Troubleshooting | informational | 2356 | 0 |  | 4 | 5 | 2026-09-23 / 2026-09-25 | 2026-10-01 |
| 75 | water-softener-drain-line-leaking | Why a Water Softener Drain Line Leaks | Softener Troubleshooting | informational | 2640 | 0 |  | 8 | 5 | 2026-09-23 / 2026-09-25 | 2026-10-03 |
| 76 | low-water-pressure-after-water-softener | Why Water Pressure Drops After a Softener | Softener Troubleshooting | informational | 2542 | 0 |  | 11 | 6 | 2026-09-23 / 2026-09-25 | 2026-10-01 |
| 77 | water-hammer-after-water-softener | Water Hammer and Pressure Surges After a Softener | Softener Troubleshooting | informational | 2579 | 0 |  | 4 | 4 | 2026-09-23 / 2026-09-25 | 2026-10-01 |
| 78 | no-water-after-installing-water-softener | Why There Is No Water After Softener Installation | Softener Troubleshooting | informational | 2414 | 0 |  | 1 | 6 | 2026-09-23 / 2026-09-25 | 2026-10-01 |
| 79 | air-in-faucets-after-softener-service | Why Air Appears in Faucets After Softener Service | Softener Troubleshooting | informational | 2418 | 0 |  | 8 | 4 | 2026-09-23 / 2026-09-25 | 2026-10-01 |
| 80 | water-softener-keeps-losing-settings | Why a Water Softener Keeps Losing Its Settings | Softener Troubleshooting | informational | 2365 | 0 |  | 4 | 5 | 2026-09-24 / 2026-09-25 | 2026-10-01 |
| 81 | how-to-manually-regenerate-a-water-softener | How to Start a Manual Regeneration Safely | Softener Troubleshooting | how-to | 2036 | 0 |  | 13 | 11 | 2026-09-24 / 2026-09-25 | 2026-10-01 |
| 82 | how-to-clean-a-water-softener-injector | How to Clean a Water Softener Injector and Venturi | Softener Troubleshooting | how-to | 2334 | 0 |  | 8 | 9 | 2026-09-24 / 2026-09-25 | 2026-10-01 |
| 83 | servicing-a-water-softener-control-valve | How to Clean and Service a Water Softener Control Valve | Softener Troubleshooting | informational | 2342 | 0 |  | 12 | 9 | 2026-09-24 / 2026-09-25 | 2026-10-03 |
| 84 | how-a-water-softener-control-valve-works | Water Softener Control Valve: How It Works | Softener Troubleshooting | informational | 2232 | 0 |  | 11 | 18 | 2026-09-24 / 2026-09-25 | 2026-10-03 |
| 85 | what-a-water-softener-injector-does | What Does a Softener Injector or Venturi Do? | Softener Troubleshooting | informational | 1756 | 0 |  | 5 | 7 | 2026-09-24 / 2026-09-25 | 2026-10-01 |
| 86 | water-softener-brine-tank-internals | Brine Tank Internals: Float, Safety Float and Brine Well | Softener Troubleshooting | informational | 2231 | 0 |  | 6 | 7 | 2026-09-24 / 2026-09-25 | 2026-10-03 |
| 87 | inside-a-water-softener-mineral-tank | Inside a Water Softener Mineral Tank | Softener Troubleshooting | informational | 1956 | 0 |  | 5 | 6 | 2026-09-24 / 2026-09-25 | 2026-10-03 |
| 88 | water-softener-bypass-valve-testing | How to Inspect and Exercise a Bypass Valve | Softener Troubleshooting | informational | 2083 | 0 |  | 11 | 6 | 2026-09-24 / 2026-09-25 | 2026-10-01 |
| 89 | frozen-water-softener | What to Do if a Water Softener Freezes | Softener Troubleshooting | informational | 1714 | 0 |  | 5 | 4 | 2026-09-24 / 2026-09-25 | 2026-10-01 |
| 90 | how-to-winterize-a-water-softener | How to Winterize a Water Softener | Softener Troubleshooting | how-to | 1876 | 0 |  | 6 | 4 | 2026-09-24 / 2026-09-25 | 2026-10-01 |
| 91 | water-softener-ran-out-of-salt | How to Restart a Softener After Running Out of Salt | Softener Troubleshooting | informational | 2133 | 0 |  | 2 | 12 | 2026-09-24 / 2026-09-25 | 2026-10-01 |
| 92 | water-softener-after-basement-flooding | What to Do With a Softener After Basement Flooding | Softener Troubleshooting | informational | 2444 | 0 |  | 1 | 8 | 2026-09-24 / 2026-09-25 | 2026-10-01 |
| 93 | water-softener-for-well-water | Can a Water Softener Be Used on Private Well Water? | Well Water | informational | 1951 | 0 |  | 17 | 21 | 2026-09-24 / 2026-09-25 | 2026-10-03 |
| 94 | where-to-install-softener-on-well-system | Where to Install a Softener on a Well Water System | Well Water | informational | 1672 | 0 |  | 7 | 8 | 2026-09-24 / 2026-09-25 | 2026-10-01 |
| 95 | can-a-water-softener-remove-iron | Can a Water Softener Remove Iron From Well Water? | Well Water | informational | 1911 | 0 |  | 14 | 10 | 2026-09-24 / 2026-09-25 | 2026-10-03 |
| 96 | dissolved-vs-oxidized-iron-in-well-water | Dissolved vs Oxidized Iron in Well Water | Well Water | informational (comparison) | 1956 | 0 |  | 7 | 9 | 2026-09-24 / 2026-09-25 | 2026-10-03 |
| 97 | how-iron-changes-water-softener-sizing | How Iron Changes Water Softener Sizing | Well Water | informational | 1616 | 0 |  | 21 | 9 | 2026-09-24 / 2026-09-25 | 2026-10-01 |
| 98 | iron-filter-before-water-softener | Pretreatment Order: Sediment and Iron Filters Before a Softener | Well Water | informational | 1953 | 0 |  | 14 | 12 | 2026-09-24 / 2026-09-25 | 2026-10-03 |
| 99 | water-softener-vs-iron-filter | Water Softener vs Iron Filter: Which One Do You Need? | Well Water | informational (comparison) | 1647 | 0 |  | 15 | 8 | 2026-09-24 / 2026-09-25 | 2026-10-03 |
| 100 | best-water-softener-salt-for-iron | What Salt Works Best With Iron in Well Water? | Well Water | informational | 2280 | 0 |  | 3 | 9 | 2026-09-25 | 2026-10-01 |
| 101 | can-a-water-softener-remove-manganese | Can a Water Softener Remove Manganese? | Well Water | informational | 2085 | 0 |  | 5 | 7 | 2026-09-25 | 2026-10-03 |
| 102 | iron-bacteria-in-well-water | Why Iron Bacteria Requires More Than a Softener | Well Water | informational | 2111 | 0 |  | 8 | 9 | 2026-09-25 | 2026-10-03 |
| 103 | can-a-water-softener-remove-tannins | Can a Water Softener Remove Tannins? | Well Water | informational | 1886 | 0 |  | 5 | 8 | 2026-09-25 | 2026-10-03 |
| 104 | low-ph-well-water-treatment | Why Low-pH Well Water Needs Separate Treatment | Well Water | informational | 2465 | 0 |  | 11 | 8 | 2026-09-25 | 2026-10-03 |
| 105 | water-softener-vs-acid-neutralizer | Water Softener vs Acid Neutralizer | Well Water | informational (comparison) | 2048 | 0 |  | 8 | 4 | 2026-09-25 | 2026-10-01 |
| 106 | why-well-water-chemistry-changes | Why Private Well Chemistry Changes Over Time | Well Water | informational | 1959 | 0 |  | 7 | 10 | 2026-09-25 | 2026-10-03 |
| 107 | well-water-treatment-train-order | Well Water Treatment Train Order | Well Water | informational | 2486 | 0 |  | 13 | 18 | 2026-09-25 | 2026-10-03 |
| 108 | well-pump-flow-and-backwashing | How Well Pump Flow Limits Treatment Backwashing | Well Water | informational | 2361 | 0 |  | 14 | 5 | 2026-09-25 | 2026-10-03 |
| 109 | sizing-a-softener-for-a-low-yield-well | Sizing a Softener for a Low-Yield Well | Well Water | informational | 1995 | 0 |  | 7 | 5 | 2026-09-25 | 2026-10-01 |
| 110 | shock-chlorination-and-water-softener | How to Protect a Softener During Well Shock Chlorination | Well Water | informational | 1807 | 0 |  | 9 | 8 | 2026-09-25 | 2026-10-03 |
| 111 | water-softener-with-septic-system | Water Softener Planning for a Home With Septic | Well Water | informational | 1895 | 0 |  | 12 | 5 | 2026-09-25 | 2026-10-01 |
| 112 | do-you-need-a-water-softener-on-city-water | Do You Need a Water Softener on City Water? | Water Treatment | informational | 1893 | 0 |  | 5 | 13 | 2026-09-25 | 2026-10-01 |
| 113 | carbon-filter-before-water-softener | When City Chlorine Requires Carbon Pretreatment | Water Treatment | informational | 1847 | 0 |  | 11 | 7 | 2026-09-25 | 2026-10-03 |
| 114 | how-chloramine-affects-a-water-softener | How Chloramine Affects a Water Softener | Water Treatment | informational | 1799 | 0 |  | 11 | 8 | 2026-09-25 | 2026-10-03 |
| 115 | what-a-water-softener-does-not-remove | What a Water Softener Does Not Remove | Water Treatment | informational | 2251 | 0 |  | 15 | 10 | 2026-09-25 | 2026-10-01 |
| 116 | lead-service-line-work-and-water-softener | How Lead Service Line Work Can Affect a Softener | Water Treatment | informational | 2399 | 0 |  | 5 | 8 | 2026-09-25 | 2026-10-01 |
| 117 | carbon-filter-and-water-softener-together | How a Whole-House Carbon Filter and Softener Work Together | Water Treatment | informational | 2143 | 0 |  | 9 | 10 | 2026-09-25 | 2026-10-01 |
| 118 | reverse-osmosis-and-water-softener-together | How Reverse Osmosis and a Water Softener Work Together | Water Treatment | informational | 1943 | 0 |  | 21 | 9 | 2026-09-25 | 2026-10-03 |
| 119 | water-softener-vs-whole-house-water-filter | Water Softener vs Whole-House Water Filter | Water Treatment | informational (comparison) | 1782 | 0 |  | 6 | 11 | 2026-09-25 | 2026-10-03 |
| 120 | water-softener-vs-reverse-osmosis | Water Softener vs Reverse Osmosis System | Water Treatment | informational (comparison) | 2040 | 0 |  | 6 | 6 | 2026-09-26 | 2026-10-01 |
| 121 | filter-before-or-after-water-softener | Should a Water Filter Go Before or After a Softener? | Water Treatment | informational | 1838 | 0 |  | 2 | 5 | 2026-09-26 | 2026-10-01 |
| 122 | how-to-sanitize-a-water-softener | How to Sanitize a Water Softener | Softener Troubleshooting | how-to | 1770 | 0 |  | 3 | 4 | 2026-09-26 | 2026-10-01 |
| 123 | how-does-a-whole-house-water-softener-work | How Does a Whole-House Water Softener Work? | Hard Water Fundamentals | informational | 1779 | 0 |  | 5 | 3 | 2026-09-26 | 2026-10-01 |
| 124 | hard-water-vs-tds-and-alkalinity | Hard Water vs TDS, Alkalinity and Mineral Water | Hard Water Fundamentals | informational (comparison) | 1767 | 0 |  | 2 | 4 | 2026-09-26 | 2026-10-01 |
| 125 | types-of-water-hardness-explained | Types of Hardness: Temporary, Permanent, Calcium and Magnesium | Hard Water Fundamentals | informational | 1969 | 0 |  | 2 | 4 | 2026-09-26 | 2026-10-01 |
| 126 | why-water-hardness-changes | Why Water Hardness Changes by Season and Location | Hard Water Fundamentals | informational | 1901 | 0 |  | 1 | 4 | 2026-09-26 | 2026-10-01 |
| 127 | does-boiling-or-filtering-soften-water | Do Boiling, Filters or Water Heaters Soften Water? | Hard Water Fundamentals | informational | 1927 | 0 |  | 1 | 4 | 2026-09-26 | 2026-10-03 |
| 128 | point-of-entry-vs-point-of-use-water-softening | Point-of-Entry vs Point-of-Use Water Softening | Hard Water Fundamentals | informational (comparison) | 1919 | 0 |  | 5 | 4 | 2026-09-26 | 2026-10-01 |
| 129 | can-water-be-too-soft | Can Household Water Be Too Soft? | Hard Water Fundamentals | informational | 1861 | 0 |  | 4 | 4 | 2026-09-26 | 2026-10-01 |
| 130 | does-soft-water-damage-or-protect-pipes | Does Soft Water Damage or Protect Household Pipes? | Hard Water Fundamentals | informational | 1968 | 0 |  | 6 | 4 | 2026-09-26 | 2026-10-01 |
| 131 | should-softened-water-test-at-zero | Should Softened Water Always Test at Zero Hardness? | Hard Water Fundamentals | informational | 1621 | 0 |  | 4 | 4 | 2026-09-26 | 2026-10-01 |
| 132 | is-a-higher-grain-rating-always-better | Is a Higher Grain Rating Always Better? | Sizing and Buying | informational | 1443 | 0 |  | 4 | 4 | 2026-09-26 | 2026-10-01 |
| 133 | how-to-size-a-water-softener | How to Calculate the Right Water Softener Size | Sizing and Buying | how-to | 2133 | 0 |  | 46 | 17 | 2026-09-26 | 2026-10-01 |
| 134 | what-does-grain-capacity-mean | What Does Grain Capacity Mean on a Water Softener? | Sizing and Buying | informational | 1504 | 0 |  | 7 | 6 | 2026-09-26 | 2026-10-01 |
| 135 | advertised-vs-usable-softener-capacity | Advertised vs Usable Water Softener Capacity | Sizing and Buying | informational (comparison) | 1968 | 0 |  | 47 | 7 | 2026-09-26 | 2026-10-03 |
| 136 | water-softener-reserve-capacity | How Much Reserve Capacity Does a Softener Need? | Sizing and Buying | informational | 1983 | 0 |  | 5 | 5 | 2026-09-26 | 2026-10-01 |
| 137 | grain-capacity-vs-peak-flow-rate | Grain Capacity vs Peak Flow Rate | Sizing and Buying | informational (comparison) | 1961 | 0 |  | 10 | 6 | 2026-09-26 | 2026-10-03 |
| 138 | water-softener-pressure-drop | How Pressure Drop Affects Softener Sizing | Sizing and Buying | informational | 1815 | 0 |  | 9 | 7 | 2026-09-26 | 2026-10-03 |
| 139 | signs-a-water-softener-is-undersized | Signs a Water Softener Is Undersized | Sizing and Buying | informational | 1856 | 0 |  | 4 | 5 | 2026-09-26 | 2026-10-01 |
| 140 | can-a-water-softener-be-too-large | Can a Water Softener Be Too Large? | Sizing and Buying | informational | 2283 | 0 |  | 8 | 7 | 2026-09-26 | 2026-10-01 |
| 141 | resizing-a-softener-after-adding-a-bathroom | How to Resize a Softener After Adding a Bathroom | Sizing and Buying | informational | 1858 | 0 |  | 4 | 5 | 2026-09-26 | 2026-10-01 |
| 142 | salt-based-vs-salt-free-water-treatment | Salt-Based vs Salt-Free Water Treatment | Sizing and Buying | informational (comparison) | 2160 | 0 |  | 60 | 34 | 2026-09-26 | 2026-10-03 |
| 143 | single-tank-vs-twin-tank-water-softeners | Single-Tank vs Twin-Tank Water Softeners | Sizing and Buying | informational (comparison) | 1825 | 0 |  | 14 | 6 | 2026-09-26 | 2026-10-01 |
| 144 | metered-vs-timer-based-water-softeners | Metered vs Timer-Based Water Softeners | Sizing and Buying | informational (comparison) | 1920 | 0 |  | 17 | 7 | 2026-09-26 | 2026-10-03 |
| 145 | upflow-vs-downflow-regeneration | Upflow vs Downflow Regeneration: Which Uses Less Salt? | Sizing and Buying | informational (comparison) | 1990 | 0 |  | 12 | 5 | 2026-09-26 | 2026-10-01 |
| 146 | proportional-brining-vs-fixed-salt-dosing | Proportional Brining vs Fixed Salt Dosing Explained | Sizing and Buying | informational (comparison) | 1795 | 0 |  | 4 | 4 | 2026-09-26 | 2026-10-01 |
| 147 | electric-vs-non-electric-water-softeners | Electric vs Non-Electric Water Softeners: Real Tradeoffs | Sizing and Buying | informational (comparison) | 1967 | 0 |  | 9 | 7 | 2026-09-26 | 2026-10-03 |
| 148 | standard-vs-fine-mesh-resin | Standard vs Fine-Mesh Softener Resin: When Fine Mesh Wins | Sizing and Buying | informational (comparison) | 1850 | 0 |  | 7 | 5 | 2026-09-26 | 2026-10-03 |
| 149 | standard-vs-chlorine-resistant-softener-resin | Chlorine-Resistant Softener Resin: Is 10 Percent Worth It? | Sizing and Buying | informational (comparison) | 1774 | 0 |  | 13 | 4 | 2026-09-26 | 2026-10-01 |
| 150 | water-softener-vs-electronic-descaler | Water Softener vs Electronic and Magnetic Descalers | Sizing and Buying | informational (comparison) | 1900 | 0 |  | 7 | 6 | 2026-09-26 | 2026-10-03 |
| 151 | portable-exchange-tank-vs-installed-softener | Portable Exchange Tank vs Installed Softener | Sizing and Buying | informational (comparison) | 1663 | 0 |  | 8 | 6 | 2026-09-26 | 2026-10-03 |
| 152 | how-to-compare-water-softener-spec-sheets | How to Compare Water Softener Spec Sheets | Sizing and Buying | how-to | 1840 | 0 |  | 12 | 6 | 2026-09-26 | 2026-10-03 |
| 153 | how-does-a-salt-free-water-conditioner-work | How Does a Salt-Free Water Conditioner Work? | Sizing and Buying | informational | 1764 | 0 |  | 10 | 7 | 2026-09-26 | 2026-10-03 |
| 154 | does-a-salt-free-system-actually-soften-water | Does a Salt-Free System Actually Soften Water? | Sizing and Buying | informational | 1593 | 0 |  | 11 | 4 | 2026-09-26 | 2026-10-01 |
| 155 | hardness-limits-for-salt-free-conditioners | How Hard Can Water Be for Salt-Free Conditioning? | Sizing and Buying | informational | 1859 | 0 |  | 11 | 5 | 2026-09-26 | 2026-10-03 |
| 156 | salt-free-conditioners-city-vs-well-water | Salt-Free Conditioners on City vs Well Water | Sizing and Buying | informational (comparison) | 1719 | 0 |  | 6 | 5 | 2026-09-26 | 2026-10-03 |
| 157 | salt-free-water-conditioner-maintenance | What Maintenance Does a Salt-Free System Need? | Sizing and Buying | informational | 1517 | 0 |  | 9 | 7 | 2026-09-26 | 2026-10-03 |
| 158 | salt-free-conditioner-existing-scale | Can a Salt-Free Conditioner Remove Existing Scale? | Sizing and Buying | informational | 1589 | 0 |  | 3 | 5 | 2026-09-26 | 2026-10-01 |
| 159 | salt-free-conditioning-for-tankless-and-boilers | Salt-Free Conditioning for Tankless Heaters and Boilers | Sizing and Buying | informational | 1641 | 0 |  | 4 | 4 | 2026-09-26 | 2026-10-01 |
| 160 | when-a-salt-free-conditioner-is-wrong | When a Salt-Free Conditioner Is the Wrong Choice | Sizing and Buying | informational | 1858 | 0 |  | 7 | 5 | 2026-09-26 | 2026-10-03 |
| 161 | where-to-install-a-water-softener | Where Should a Whole-House Water Softener Be Installed? | Installation and Setup | informational | 2353 | 0 |  | 7 | 39 | 2026-09-26 | 2026-10-01 |
| 162 | water-softener-before-or-after-water-heater | Should a Softener Go Before or After the Water Heater? | Installation and Setup | informational | 1830 | 0 |  | 3 | 5 | 2026-09-26 | 2026-10-01 |
| 163 | softener-in-basement-garage-crawl-space-or-closet | Installing a Softener in a Basement, Garage, Crawl Space or Closet | Installation and Setup | informational | 1924 | 0 |  | 3 | 4 | 2026-09-26 | 2026-10-01 |
| 164 | outdoor-water-softener-installation | Outdoor Water Softener Installation: Freeze and Heat Protection | Installation and Setup | informational | 1930 | 0 |  | 1 | 4 | 2026-09-26 | 2026-10-01 |
| 165 | how-much-space-does-a-water-softener-need | How Much Space Does a Water Softener Need? | Installation and Setup | informational | 2028 | 0 |  | 6 | 5 | 2026-09-26 | 2026-10-01 |
| 166 | water-softener-with-no-drain-or-outlet | Installing a Softener Without a Drain or Outlet Nearby | Installation and Setup | informational | 1889 | 0 |  | 8 | 5 | 2026-09-26 | 2026-10-01 |
| 167 | water-softener-for-condo-or-apartment | Water Softeners in Condos, Apartments and HOA Properties | Installation and Setup | informational | 1687 | 0 |  | 5 | 7 | 2026-09-26 | 2026-10-01 |
| 168 | water-softener-for-mobile-and-manufactured-homes | Water Softeners in Mobile, Manufactured and Tiny Homes | Installation and Setup | informational | 1708 | 0 |  | 2 | 5 | 2026-09-26 | 2026-10-01 |
| 169 | water-softener-loop-new-construction | Water Softener Planning for New Construction | Installation and Setup | informational | 1783 | 0 |  | 4 | 4 | 2026-09-26 | 2026-10-01 |
| 170 | water-softener-with-galvanized-pipe | Installing a Softener in an Older Home With Galvanized Pipe | Installation and Setup | informational | 2042 | 0 |  | 3 | 4 | 2026-09-26 | 2026-10-01 |
| 171 | how-to-install-a-whole-house-water-softener | How to Install a Whole-House Water Softener | Installation and Setup | how-to | 2323 | 0 |  | 9 | 7 | 2026-09-26 | 2026-10-03 |
| 172 | connecting-a-softener-to-copper-pex-cpvc | Connecting a Softener to Copper, PEX, CPVC and Push-Fit | Installation and Setup | informational | 1903 | 0 |  | 3 | 4 | 2026-09-26 | 2026-10-01 |
| 173 | water-softener-loop-flow-direction | How to Confirm Water Flow Direction at a Softener Loop | Installation and Setup | informational | 1836 | 0 |  | 3 | 4 | 2026-09-26 | 2026-10-01 |
| 174 | how-to-connect-water-softener-drain-tubing | How to Connect Water Softener Drain Tubing | Installation and Setup | how-to | 1785 | 0 |  | 3 | 3 | 2026-09-26 | 2026-10-01 |
| 175 | water-softener-startup-procedure | Water Softener Startup Procedure After Installation | Installation and Setup | informational | 2057 | 0 |  | 5 | 4 | 2026-09-26 | 2026-10-01 |
| 176 | how-to-set-hardness-on-a-water-softener | How to Set Water Hardness on a Control Valve | Installation and Setup | how-to | 2000 | 0 |  | 7 | 4 | 2026-09-26 | 2026-10-01 |
| 177 | common-water-softener-installation-mistakes | Common Water Softener Installation Mistakes | Installation and Setup | informational | 1936 | 0 |  | 9 | 7 | 2026-09-26 | 2026-10-03 |
| 178 | do-you-need-a-permit-for-a-water-softener | Do You Need a Permit to Install a Water Softener? | Installation and Setup | informational | 1770 | 0 |  | 5 | 4 | 2026-09-26 | 2026-10-01 |
| 179 | water-softener-plumbing-bonding-and-grounding | How a Softener Affects Plumbing Bonding and Grounding | Installation and Setup | informational | 1939 | 0 |  | 3 | 5 | 2026-09-26 | 2026-10-03 |
| 180 | water-softener-drain-line-requirements | Water Softener Drain Line Requirements | Installation and Setup | informational | 1855 | 0 |  | 9 | 6 | 2026-09-26 | 2026-10-01 |
| 181 | water-softener-drain-air-gap | Why a Water Softener Drain Needs an Air Gap | Installation and Setup | informational | 1602 | 0 |  | 7 | 4 | 2026-09-26 | 2026-10-01 |
| 182 | where-can-a-water-softener-drain | Where Can a Water Softener Drain? | Installation and Setup | informational | 1612 | 0 |  | 8 | 4 | 2026-09-26 | 2026-10-01 |
| 183 | water-softener-drain-lift-height | How High Can a Softener Pump Its Drain Water? | Installation and Setup | informational | 1678 | 0 |  | 2 | 4 | 2026-09-26 | 2026-10-01 |
| 184 | brine-tank-overflow-line-requirements | Brine Tank Overflow Line Requirements | Installation and Setup | informational | 1541 | 0 |  | 2 | 4 | 2026-09-26 | 2026-10-01 |
| 185 | water-softener-backflow-protection | Does a Water Softener Need Backflow Protection? | Installation and Setup | informational | 2147 | 0 |  | 3 | 4 | 2026-09-26 | 2026-10-01 |
| 186 | water-softener-pressure-requirements | Minimum and Maximum Pressure for a Water Softener | Installation and Setup | informational | 1830 | 0 |  | 5 | 5 | 2026-09-26 | 2026-10-01 |
| 187 | how-water-softener-regeneration-works | How Water Softener Regeneration Works | Installation and Setup | informational | 1878 | 0 |  | 7 | 4 | 2026-09-26 | 2026-10-01 |
| 188 | how-often-should-a-water-softener-regenerate | How Often Should a Water Softener Regenerate? | Installation and Setup | informational | 1835 | 0 |  | 3 | 3 | 2026-09-26 | 2026-10-01 |
| 189 | how-long-does-water-softener-regeneration-take | How Long Does Water Softener Regeneration Take? | Installation and Setup | informational | 1788 | 0 |  | 1 | 4 | 2026-09-26 | 2026-10-01 |
| 190 | how-much-water-does-regeneration-use | How Much Water Does Softener Regeneration Use? | Installation and Setup | informational | 1788 | 0 |  | 7 | 5 | 2026-09-26 | 2026-10-01 |
| 191 | can-you-use-water-during-regeneration | Can You Use Water While a Softener Regenerates? | Installation and Setup | informational | 1511 | 0 |  | 4 | 5 | 2026-09-26 | 2026-10-01 |
| 192 | what-time-should-a-water-softener-regenerate | What Time Should a Water Softener Regenerate? | Installation and Setup | informational | 1671 | 0 |  | 3 | 4 | 2026-09-26 | 2026-10-01 |
| 193 | how-to-set-softener-capacity-and-reserve | How to Set Capacity and Reserve on a Water Softener | Installation and Setup | how-to | 1636 | 0 |  | 9 | 5 | 2026-09-26 | 2026-10-01 |
| 194 | how-to-set-the-salt-dose-on-a-water-softener | How to Set the Salt Dose on a Water Softener | Installation and Setup | how-to | 1705 | 0 |  | 10 | 4 | 2026-09-26 | 2026-10-01 |
| 195 | optimize-softener-for-salt-and-water-efficiency | How to Optimize a Water Softener for Salt and Water Efficiency | Installation and Setup | informational | 2216 | 0 |  | 7 | 7 | 2026-09-26 | 2026-10-01 |
| 196 | how-much-salt-does-a-water-softener-use | How Much Salt Does a Water Softener Use? | Installation and Setup | informational | 1859 | 0 |  | 6 | 6 | 2026-09-26 | 2026-10-01 |
| 197 | water-softener-salt-types-compared | Water Softener Salt Types Compared | Installation and Setup | informational | 1931 | 0 |  | 4 | 5 | 2026-09-26 | 2026-10-01 |
| 198 | potassium-chloride-vs-sodium-chloride-softener | Potassium Chloride vs Sodium Chloride in a Softener | Installation and Setup | informational (comparison) | 1728 | 0 |  | 9 | 5 | 2026-09-26 | 2026-10-01 |
| 199 | water-softener-installation-cost | How Much Does Water Softener Installation Cost? | Cost and Ownership | informational | 1891 | 0 |  | 19 | 9 | 2026-09-26 | 2026-10-03 |
| 200 | total-cost-of-owning-a-water-softener | Total Cost of Owning a Water Softener | Cost and Ownership | informational | 2284 | 0 |  | 14 | 6 | 2026-09-26 | 2026-10-03 |
| 201 | water-softener-repair-costs | Common Water Softener Repair Costs Explained | Cost and Ownership | informational | 1721 | 0 |  | 5 | 4 | 2026-09-26 | 2026-10-01 |
| 202 | renting-vs-buying-a-water-softener | Renting vs Buying a Water Softener | Cost and Ownership | informational (comparison) | 1740 | 0 |  | 10 | 7 | 2026-09-26 | 2026-10-03 |
| 203 | water-softener-service-contract-worth-it | Is a Water Softener Service Contract Worth It? | Cost and Ownership | informational | 1790 | 0 |  | 8 | 7 | 2026-09-26 | 2026-10-03 |
| 204 | repair-or-replace-an-old-water-softener | Should You Repair or Replace an Old Water Softener? | Cost and Ownership | informational | 1907 | 0 |  | 8 | 7 | 2026-09-26 | 2026-10-03 |
| 205 | how-long-does-a-water-softener-last | How Long Does a Whole-House Water Softener Last? | Cost and Ownership | informational | 2009 | 0 |  | 7 | 7 | 2026-09-26 | 2026-10-03 |
| 206 | signs-a-water-softener-needs-replacing | Signs a Water Softener Is Near the End of Its Life | Cost and Ownership | informational | 1671 | 0 |  | 4 | 6 | 2026-09-26 | 2026-10-03 |
| 207 | moving-a-water-softener-to-a-new-house | Can a Water Softener Be Moved to a New House? | Cost and Ownership | informational | 1677 | 0 |  | 0 | 4 | 2026-09-26 | 2026-10-01 |
| 208 | how-to-read-a-water-softener-warranty | How to Read a Water Softener Warranty | Cost and Ownership | how-to | 1944 | 0 |  | 30 | 7 | 2026-09-26 | 2026-10-03 |
| 209 | homeowners-insurance-water-softener-leak | Does Homeowners Insurance Cover Softener Leaks? | Cost and Ownership | informational | 1627 | 0 |  | 5 | 6 | 2026-09-26 | 2026-10-03 |
| 210 | water-softener-rebates-and-incentives | Are Water Softener Rebates or Tax Credits Available? | Cost and Ownership | informational | 2138 | 0 |  | 5 | 5 | 2026-09-26 | 2026-10-03 |
| 211 | one-water-softener-for-multiple-units | One Softener for Multiple Units: Duplex and Apartments | Cost and Ownership | informational | 1957 | 0 |  | 2 | 4 | 2026-09-26 | 2026-10-01 |
| 212 | water-softeners-in-rental-properties | Water Softeners in Rentals: Landlord and Tenant | Cost and Ownership | informational | 1950 | 0 |  | 7 | 6 | 2026-09-26 | 2026-10-03 |
| 213 | water-softener-planning-during-a-remodel | Water Softener Planning During a Remodel | Cost and Ownership | informational | 1752 | 0 |  | 3 | 3 | 2026-09-26 | 2026-10-01 |
| 214 | inspecting-a-water-softener-after-moving-in | How to Inspect an Existing Softener After Moving In | Cost and Ownership | informational | 2094 | 0 |  | 2 | 4 | 2026-09-26 | 2026-10-01 |
| 215 | should-outdoor-faucets-bypass-a-water-softener | Should Outdoor Faucets Bypass a Water Softener? | Cost and Ownership | informational | 2060 | 0 |  | 7 | 4 | 2026-09-26 | 2026-10-01 |
| 216 | should-a-kitchen-tap-bypass-the-softener | Should a Kitchen Drinking Tap Bypass the Softener? | Cost and Ownership | informational | 1758 | 0 |  | 11 | 7 | 2026-09-26 | 2026-10-03 |
| 217 | water-softener-care-for-seasonal-homes | Water Softener Care for Seasonal Homes and Cabins | Cost and Ownership | informational | 2087 | 0 |  | 2 | 4 | 2026-09-26 | 2026-10-01 |
| 218 | disposing-of-old-softener-resin-and-components | How to Dispose of Old Softener Resin and Components | Cost and Ownership | informational | 1789 | 0 |  | 1 | 5 | 2026-09-26 | 2026-10-03 |
| 219 | water-softener-vacation-mode | How to Put a Water Softener in Vacation Mode | Cost and Ownership | informational | 1546 | 0 |  | 2 | 4 | 2026-09-26 | 2026-10-01 |
| 220 | water-main-break-and-your-water-softener | Water Main Breaks and Supply Outages: Protecting Your Softener | Cost and Ownership | informational | 2180 | 0 |  | 1 | 4 | 2026-09-26 | 2026-10-01 |
| 221 | boil-water-notice-and-your-water-softener | What to Do With a Softener During a Boil-Water Notice | Cost and Ownership | informational | 1858 | 0 |  | 2 | 5 | 2026-09-26 | 2026-10-03 |
| 222 | where-water-softener-regeneration-waste-goes | Where Water Softener Regeneration Waste Goes | Cost and Ownership | informational | 1773 | 0 |  | 7 | 5 | 2026-09-26 | 2026-10-01 |
| 223 | water-softener-brine-restrictions | Softener Brine Restrictions and Drought Rules | Cost and Ownership | informational | 1766 | 0 |  | 6 | 4 | 2026-09-26 | 2026-10-01 |
| 224 | water-softener-salt-efficiency | What Is Water Softener Salt Efficiency? | Cost and Ownership | informational | 1818 | 0 |  | 15 | 6 | 2026-09-26 | 2026-10-03 |
| 225 | how-much-water-does-a-softener-use-per-year | How Much Water Does a Water Softener Use Each Year? | Cost and Ownership | informational | 2017 | 0 |  | 3 | 4 | 2026-09-26 | 2026-10-01 |
| 226 | does-a-water-softener-increase-your-water-bill | How a Water Softener Can Affect the Water Bill | Cost and Ownership | informational | 1865 | 0 |  | 1 | 4 | 2026-09-26 | 2026-10-01 |
| 227 | how-much-electricity-does-a-water-softener-use | How Much Electricity Does a Water Softener Use? | Cost and Ownership | informational | 1812 | 0 |  | 2 | 4 | 2026-09-26 | 2026-10-01 |
| 228 | annual-water-softener-maintenance-cost | Annual Water Softener Maintenance Cost | Cost and Ownership | informational | 1744 | 0 |  | 2 | 5 | 2026-09-26 | 2026-10-01 |
| 229 | sodium-in-softened-water | How Much Sodium Does a Water Softener Add? | Living With Softened Water | informational | 1739 | 0 |  | 13 | 15 | 2026-09-26 | 2026-10-03 |
| 230 | is-softened-water-safe-to-drink | Is Softened Water Safe to Drink? | Living With Softened Water | informational | 1946 | 0 |  | 5 | 8 | 2026-09-26 | 2026-10-01 |
| 231 | softened-water-for-baby-formula | Should Softened Water Be Used for Baby Formula? | Living With Softened Water | informational | 1807 | 0 |  | 3 | 4 | 2026-09-26 | 2026-10-01 |
| 232 | softened-water-for-pets-plants-and-aquariums | Softened Water for Pets, Plants, Gardens and Aquariums | Living With Softened Water | informational | 1767 | 0 |  | 2 | 5 | 2026-09-26 | 2026-10-01 |
| 233 | softened-water-coffee-tea-and-cooking | How Softened Water Changes Coffee, Tea and Cooking | Living With Softened Water | informational | 1766 | 0 |  | 1 | 6 | 2026-09-26 | 2026-10-01 |
| 234 | softened-water-in-pools-and-hot-tubs | Can Softened Water Be Used in Pools and Hot Tubs? | Living With Softened Water | informational | 1754 | 0 |  | 0 | 3 | 2026-09-26 | 2026-10-01 |
| 235 | washing-hair-and-skin-with-soft-water | How Soft Water Changes Hair and Skin Washing | Living With Softened Water | informational | 1976 | 0 |  | 3 | 5 | 2026-09-26 | 2026-10-03 |
| 236 | how-much-detergent-to-use-with-soft-water | How Much Soap and Detergent to Use With Soft Water | Living With Softened Water | informational | 2047 | 0 |  | 3 | 4 | 2026-09-26 | 2026-10-01 |
| 237 | softened-water-and-washing-machines | How Softened Water Affects a Washing Machine | Living With Softened Water | informational | 1818 | 0 |  | 1 | 3 | 2026-09-26 | 2026-10-01 |
| 238 | water-softener-and-storage-water-heater | How a Water Softener Affects a Storage Water Heater | Living With Softened Water | informational | 2036 | 0 |  | 2 | 4 | 2026-09-26 | 2026-10-03 |
| 239 | softened-water-and-tankless-water-heaters | How Softened Water Affects a Tankless Water Heater | Living With Softened Water | informational | 1965 | 0 |  | 2 | 5 | 2026-09-26 | 2026-10-01 |
| 240 | adjusting-a-dishwasher-after-a-water-softener | How to Adjust a Dishwasher After Installing a Softener | Living With Softened Water | informational | 1908 | 0 |  | 2 | 4 | 2026-09-26 | 2026-10-01 |
| 241 | softened-water-in-boilers-and-hydronic-systems | Softened Water in Boilers and Hydronic Heating Systems | Living With Softened Water | informational | 1854 | 0 |  | 1 | 4 | 2026-09-26 | 2026-10-01 |
| 242 | softened-water-and-household-fixtures | Softened Water and Fixtures: Faucets, Showerheads and Glass | Living With Softened Water | informational | 1816 | 0 |  | 0 | 4 | 2026-09-26 | 2026-10-01 |
| 243 | should-a-humidifier-use-softened-water | Should a Humidifier Use Softened Water? | Living With Softened Water | informational | 1831 | 0 |  | 1 | 3 | 2026-09-26 | 2026-10-01 |
| 244 | softened-water-in-small-appliances | Softened Water in Small Appliances: Steam Ovens, Irons and Coolers | Living With Softened Water | informational | 1838 | 0 |  | 1 | 4 | 2026-09-26 | 2026-10-01 |
| 245 | is-hard-water-bad-for-you | Is Hard Water Unhealthy to Drink? | Living With Softened Water | informational | 2316 | 0 |  | 2 | 4 | 2026-09-26 | 2026-10-01 |
| 246 | does-a-water-softener-change-ph | Does a Water Softener Raise or Lower pH? | Living With Softened Water | informational | 1796 | 0 |  | 6 | 7 | 2026-09-26 | 2026-10-01 |
| 247 | what-nsf-ansi-44-means | What Does NSF/ANSI 44 Mean for Water Softeners? | Living With Softened Water | informational | 1814 | 0 |  | 8 | 6 | 2026-09-26 | 2026-10-03 |
| 248 | how-to-verify-a-softener-certification | How to Verify a Softener Certification and Performance Claim | Living With Softened Water | how-to | 1786 | 0 |  | 9 | 6 | 2026-09-26 | 2026-10-03 |
| 249 | evaluating-salt-free-and-maintenance-free-claims | How to Evaluate Maintenance-Free and Salt-Free Marketing Claims | Living With Softened Water | informational | 1899 | 0 |  | 7 | 7 | 2026-09-26 | 2026-10-03 |
| 250 | scale-prevention-vs-hardness-removal | Scale Prevention vs Hardness Removal | Living With Softened Water | informational (comparison) | 2019 | 0 |  | 4 | 5 | 2026-09-26 | 2026-10-03 |
| 251 | water-softener-environmental-impact | The Lifecycle Environmental Impact of a Water Softener | Living With Softened Water | informational | 1767 | 0 |  | 2 | 4 | 2026-09-26 | 2026-10-01 |
| 252 | can-you-reuse-water-softener-discharge | Can Water Softener Discharge Be Reused Safely? | Living With Softened Water | informational | 1750 | 0 |  | 0 | 3 | 2026-09-26 | 2026-10-01 |
| 253 | softener-brine-and-wastewater-treatment | How Softener Brine Affects Municipal Wastewater Treatment | Living With Softened Water | informational | 1904 | 0 |  | 1 | 3 | 2026-09-26 | 2026-10-01 |
| 254 | water-softener-myths-corrected | Water Softener Myths, Corrected | Living With Softened Water | informational | 1813 | 0 |  | 2 | 23 | 2026-09-26 | 2026-10-01 |
| 255 | water-softener-glossary | Water Softener Glossary | Living With Softened Water | informational | 3476 | 0 |  | 0 | 50 | 2026-09-26 | 2026-10-01 |
| 256 | what-is-hard-water-and-why-does-it-matter | What Is Hard Water and Why Does It Matter | Hard Water Fundamentals | informational | 1742 | 0 |  | 5 | 5 | 2026-08-06 / 2026-09-25 | 2026-10-01 |
| 257 | what-does-water-softener-resin-do | What Does Water Softener Resin Actually Do? | Softener Troubleshooting | informational | 1738 | 0 |  | 1 | 4 | 2026-09-26 | 2026-10-01 |
| 258 | water-test-panel-before-treatment | How to Build a Water Test Panel Before Treatment | Water Testing | informational | 1854 | 0 |  | 5 | 6 | 2026-09-26 | 2026-10-03 |
| 259 | storing-changing-and-disposing-of-softener-salt | Storing, Changing and Disposing of Softener Salt | Cost and Ownership | informational | 1960 | 0 |  | 2 | 4 | 2026-09-26 | 2026-10-01 |
| 260 | annual-water-softener-salt-cost | How to Estimate Annual Water Softener Salt Cost | Cost and Ownership | informational | 2116 | 0 |  | 5 | 4 | 2026-09-26 | 2026-10-01 |
| 261 | best-water-softeners | Best Water Softeners for Whole-House Use, Picked by Situation | Best Picks | best-of | 2599 | 10 | B00YFOTWZG B07F175C2R B004LUJ6L4 B00F3CAHR6 B07KY5SPSJ | 2 | 8 | 2026-10-01 | 2026-11-23 |
| 262 | best-water-softener-for-well-water | Best Water Softener for Well Water, Sorted by Iron Level | Best Picks | best-of | 2086 | 10 | B075ZFYTNH B0855MSHTH (B0855SBJ7D until 2026-12-01) B004LUJ6L4 B075ZH2TDR B0761Y6G1K B075ZCNBVM | 3 | 7 | 2026-10-01 | 2026-11-23 |
| 263 | best-water-softener-for-city-water | Best Water Softener for City Water: Picks That Survive Chlorine | Best Picks | best-of | 1994 | 6 | B00YFOTWZG B07M7B5G9M B07KY5SPSJ | 3 | 7 | 2026-10-01 | 2026-11-23 |
| 264 | best-water-softener-for-a-family-of-4 | Best Water Softener for a Family of 4, Sized at Three Hardness Levels | Best Picks | best-of | 1695 | 6 | B071JCX9NK B00OGN3162 B000GC2LL8 B07F175C2R B07KY5SPSJ B00MYEV6VC | 2 | 7 | 2026-10-01 | 2026-11-23 |
| 265 | best-water-softeners-for-large-homes | Best Water Softeners for Large Homes, Chosen by Flow Rate | Best Picks | best-of | 2029 | 7 | B000GC2LL8 B075ZH2TDR B00F3CAHR6 | 3 | 6 | 2026-10-01 | 2026-11-23 |
| 266 | best-water-softener-for-very-hard-water | Best Water Softener for Very Hard Water: 3 Picks Sized for 20+ GPG | Best Picks | best-of | 2300 | 6 | B075ZH2TDR B00A6GSI0M B07KY521BT | 2 | 12 | 2026-10-01 | 2026-11-23 |
| 267 | best-twin-tank-water-softeners | Best Twin-Tank Water Softeners: 3 Dual-Tank Picks and How They Switch | Best Picks | best-of | 2030 | 7 | B000GE8T6M B000GE8T6C B07T8K6HSP B00A6GSI0M | 2 | 4 | 2026-10-01 | 2026-11-23 |
| 268 | best-water-softener-for-apartments | Best Water Softener for Apartments and Condos: 3 Picks Scored for Rent | Best Picks | best-of | 1523 | 6 | B0DMTX9L8C B01N5S983U B00KVPNVJ6 | 3 | 4 | 2026-10-01 | 2026-11-23 |
| 269 | best-portable-water-softeners | Best Portable Water Softeners: 3 RV Picks and Real Gallons per Regener | Best Picks | best-of | 1639 | 6 | B00KVPNVJ6 B085Q2LBJV B00KVPNURO | 2 | 4 | 2026-10-01 | 2026-11-23 |
| 270 | best-water-softener-for-tankless-water-heaters | Best Water Softener for Tankless Water Heaters: Picks Matched to 5 War | Best Picks | best-of | 1579 | 6 | B07KY5SPSJ B00YFOTWZG B01LQYM5X8 | 2 | 5 | 2026-10-01 | 2026-11-23 |
| 271 | best-cabinet-water-softeners | Best Cabinet Water Softeners for Tight Utility Rooms | Best Picks | best-of | 2245 | 7 | B01N5S92DK B0DMTX9L8C B09PRTTMGL B01N5S983U | 2 | 5 | 2026-10-01 | 2026-11-23 |
| 272 | best-budget-water-softeners | Best Budget Water Softeners: Cheapest to Own, Not Just to Buy | Best Picks | best-of | 1998 | 8 | B0DMTX9L8C B07F18VG8L B000R8UN34 B071JCX9NK | 2 | 5 | 2026-10-01 | 2026-11-23 |
| 273 | best-water-softener-and-filter-combos | Best Water Softener and Filter Combos, and When to Buy Them Separately | Best Picks | best-of | 2090 | 7 | B088DMT777 B0794RLQVC B0855MSHTH (B0855SBJ7D until 2026-12-01) B0794YTXRH | 2 | 5 | 2026-10-01 | 2026-11-23 |
| 274 | best-smart-water-softeners | Best Smart Water Softeners and the Smart Add-Ons That Matter | Best Picks | best-of | 2003 | 4 | B00C03D01Q B081HT5LD6 B07LFQFWX2 B00YFOTWZG | 2 | 4 | 2026-10-01 | 2026-11-23 |
| 275 | best-water-softener-for-septic-systems | Best Water Softener for Septic Systems: Picks Ranked on Discharge | Best Picks | best-of | 1890 | 4 | B07KY5SPSJ B07KY432XV B000GE8T6M B00OGN3162 | 3 | 5 | 2026-10-01 | 2026-11-23 |
| 276 | best-water-softener-for-low-water-pressure | Best Water Softener for Low Water Pressure Homes | Best Picks | best-of | 1801 | 3 | B07KY5SPSJ B00OGN3162 B07F18VG8L | 2 | 4 | 2026-10-01 | 2026-11-23 |
| 277 | best-salt-free-water-conditioners | Best Salt-Free Water Conditioners: 3 Picks Graded on Evidence and Limi | Best Picks | best-of | 2361 | 6 | B01H273O4M B01ASXMI44 B00XAJK0S0 | 3 | 5 | 2026-10-02 | 2026-11-23 |
| 278 | best-electronic-water-descalers | Best Electronic Water Descalers: 3 Picks Ranked on Buyer Protection | Best Picks | best-of | 2239 | 6 | B003Z96GR4 B0CCW7L18V B00K80MWVM | 2 | 3 | 2026-10-02 | 2026-11-23 |
| 279 | water-softener-alternatives | 7 Water Softener Alternatives Worth Buying, Matched to the Symptom Eac | Best Picks | best-of | 2173 | 5 | B01H273O4M B01ASXMI44 B01LQYM5X8 B003Z96GR4 B07P1XFYJP | 2 | 3 | 2026-10-02 | 2026-11-23 |
| 280 | best-whole-house-filter-for-hard-water | Best Whole-House Filter for Hard Water: 5 With a Real Scale Stage | Best Picks | best-of | 2379 | 10 | B01H273O4M B00XAJK0S0 B0CKJ49ZNV B0BGYJQ5BR B0BW5L6MNK | 2 | 3 | 2026-10-02 | 2026-11-23 |
| 281 | best-ro-systems-to-pair-with-a-water-softener | Best RO Systems to Pair With a Water Softener: 3 NSF/ANSI 58 Picks | Best Picks | best-of | 1929 | 6 | B00I0ZGOZM B005LJ8EXU B07P1XFYJP | 3 | 4 | 2026-10-02 | 2026-11-23 |
| 282 | best-salt-free-water-softener-for-well-water | Best Salt-Free Water Softener for Well Water, and the Pretreatment Eac | Best Picks | best-of | 2048 | 4 | B0FT44VNJR B004FVZHLC B07NP8JY4G B00LC1KRKO | 2 | 3 | 2026-10-02 | 2026-11-23 |
| 283 | best-iron-filters-for-well-water | Best Iron Filters for Well Water, Matched to Iron Type | Best Picks | best-of | 2617 | 10 | B004FVZHLC B0C93PNSS1 B0082BKX3I B0083ESJAS B075QW4RJY | 3 | 5 | 2026-10-02 | 2026-11-23 |
| 284 | best-air-injection-iron-filters | Best Air Injection Iron Filters, Checked Against Your Well Pump | Best Picks | best-of | 2177 | 9 | B004FVZHLC B07WBWLB3K B0C93PNSS1 B071G9L3YK B078C82XF8 B079ZLM1HT | 2 | 3 | 2026-10-02 | 2026-11-23 |
| 285 | best-filters-for-sulfur-smell-in-well-water | Best Filters for Sulfur Smell in Well Water, by H2S Level | Best Picks | best-of | 2348 | 9 | B00D0HQE64 B07ZWKGMSM B0C93PNSS1 B004FVZHLC B071G9L3YK B075QZKF3X | 2 | 3 | 2026-10-02 | 2026-11-23 |
| 286 | best-water-softener-and-iron-filter-combo | Best Water Softener and Iron Filter Combo Systems, Both Halves Checked | Best Picks | best-of | 2602 | 11 | B004LUJ6L4 B075ZFYTNH B075ZH2TDR B0FT423F94 B0761Y6G1K B075ZCNBVM B00JGWYRHA | 1 | 3 | 2026-10-02 | 2026-11-23 |
| 287 | best-whole-house-well-water-systems | Best Whole-House Well Water Systems: 4 Complete Builds From Your Water | Best Picks | best-of | 2468 | 7 | B07XLP2T2Y B00YFOTWZG B005A3WOOC B01FI3BLYM B075ZFYTNH B0FT44VNJR B0054RB5HG | 3 | 4 | 2026-10-02 | 2026-11-23 |
| 288 | best-sediment-filters-for-well-water | Best Sediment Filters for Well Water: Spin-Down, Self-Cleaning and Bac | Best Picks | best-of | 2358 | 6 | B07XLP2T2Y B0CL9Q42LV B01M66T6P3 | 2 | 3 | 2026-10-02 | 2026-11-23 |
| 289 | best-acid-neutralizers-for-well-water | Best Acid Neutralizers for Well Water, Chosen by Starting pH | Best Picks | best-of | 2468 | 3 | B005SR0P6E B0CJ2SXGXQ B0FR69254M | 2 | 4 | 2026-10-02 | 2026-11-23 |
| 290 | best-uv-systems-for-well-water | Best UV Systems for Well Water, and the Pretreatment Each One Needs | Best Picks | best-of | 2306 | 6 | B00LQK8Y06 B0054RB5HG B08HW1VRJC | 3 | 4 | 2026-10-02 | 2026-11-23 |
| 291 | best-chlorine-injection-systems-for-well-water | Best Chlorine Injection Systems for Well Water: The 4 Parts and How to | Best Picks | best-of | 2604 | 8 | B00VTTFPRO B073WKQMSC B0C4QY29PT B00D0I7WN2 | 2 | 3 | 2026-10-02 | 2026-11-23 |
| 292 | best-tannin-filters | Best Tannin Filters for Tea-Colored Well Water: Combo Tank or Separate | Best Picks | best-of | 2092 | 6 | B06WLNB3P6 B07P64M3MV B07P64RJQ4 | 2 | 3 | 2026-10-02 | 2026-11-23 |
| 293 | best-manganese-filters-for-well-water | Best Manganese Filters for Well Water, Chosen by Your pH | Best Picks | best-of | 1948 | 10 | B075QW4RJY B079ZLM1HT B0081T7GPE B0C93PNSS1 B004LUJ6L4 | 2 | 3 | 2026-10-02 | 2026-11-23 |
| 294 | best-water-softener-brands | Best Water Softener Brands Ranked by Who Can Fix Them | Best Picks | best-of | 2326 | 5 | B00YFOTWZG B00MYEV6VC B07KY5SPSJ B07F175C2R B01MXF7G6C | 2 | 8 | 2026-10-01 | 2026-11-23 |
| 295 | culligan-water-softener-review | Culligan Water Softener Review: The Franchise Is the Product | Reviews | review | 1832 | 3 | B07KY5SPSJ B00YFOTWZG B000GE8T6M | 1 | 7 | 2026-10-01 | 2026-11-23 |
| 296 | kinetico-water-softener-review | Kinetico Water Softener Review: The 15-Year Cost Test | Reviews | review | 1704 | 2 | B000GE8T6M B07KY5SPSJ | 2 | 5 | 2026-10-01 | 2026-11-23 |
| 297 | ecowater-water-softener-review | EcoWater Water Softener Review: What Each Tier Unlocks | Reviews | review | 1747 | 3 | B01N5S92DK B0GMYSW7MG B00C03D01Q | 1 | 5 | 2026-10-01 | 2026-11-23 |
| 298 | rainsoft-water-softener-review | RainSoft Water Softener Review: Read This Before the Sales Visit | Reviews | review | 1605 | 3 | B07F175C2R B0CM8CLZZ4 B00YFOTWZG | 1 | 5 | 2026-10-01 | 2026-11-23 |
| 299 | hague-watermax-review | Hague WaterMax Review: The Three-Compartment Tank, Costs and Limits | Reviews | review | 2498 | 3 | B088DMT777 B004LUJ6L4 B0GMYSW7MG | 1 | 6 | 2026-10-01 | 2026-11-23 |
| 300 | springwell-water-softener-review | SpringWell Water Softener Review: The Valve, Resin, Capacity and Guara | Reviews | review | 2655 | 0 |  | 2 | 7 | 2026-10-01 | 2026-11-23 |
| 301 | springwell-futuresoft-review | SpringWell FutureSoft Review: The Scale Claim, the Limits and the Fine | Reviews | review | 2143 | 0 |  | 2 | 7 | 2026-10-01 | 2026-11-23 |
| 302 | fleck-5600sxt-review | Fleck 5600SXT Review: Judging the Valve and the Softener Separately | Reviews | review | 1984 | 5 | B00MYEV6VC B00OGN3162 B00YFOTWZG B004GET6Z6 B004N8ADBQ | 2 | 6 | 2026-10-01 | 2026-11-23 |
| 303 | fleck-9100sxt-review | Fleck 9100SXT Review: Twin-Tank Capacity, Reserve and Cost Against a 5 | Reviews | review | 1837 | 4 | B000GE8T6M B00YB586K6 B000GE8T6C B07T8K6HSP | 2 | 7 | 2026-10-01 | 2026-11-23 |
| 304 | clack-ws1-water-softener-review | Clack WS1 Water Softener Review: Programming, Parts and Repairs | Reviews | review | 2587 | 1 | B010MR6T2I | 2 | 7 | 2026-10-01 | 2026-11-23 |
| 305 | aquasure-harmony-review | Aquasure Harmony Review: What's in the Box and What It Really Costs In | Reviews | review | 2130 | 10 | B07F18VG8L B07F175C2R B07F1W1JBD B0DFHT2BV2 B0855MSHTH B010MR6T2I | 1 | 8 | 2026-10-01 | 2026-11-23 |
| 306 | pelican-water-softener-review | Pelican Water Softener Review: Salt-Based vs NaturSoft, and Where the  | Reviews | review | 1761 | 3 | B07F175C2R B010MR6T2I B01H273O4M | 2 | 8 | 2026-10-01 | 2026-11-23 |
| 307 | whirlpool-water-softener-review | Whirlpool Water Softener Review: Who Makes It, What the Warranty Cover | Reviews | review | 1905 | 3 | B0GMYSW7MG B0FWTXRMW6 B07F175C2R | 1 | 7 | 2026-10-01 | 2026-11-23 |
| 308 | ge-water-softener-review | GE Water Softener Review: Leftover Models, the 2025 Smart Range and Wh | Reviews | review | 1866 | 5 | B0FWTXRMW6 B0FWTY3PT8 B0GMYSW7MG | 1 | 6 | 2026-10-01 | 2026-11-23 |
| 309 | morton-water-softener-review | Morton Water Softener Review: Do the Salt Savings Add Up? | Reviews | review | 1858 | 2 | B0GMYSW7MG B01N5S92DK | 2 | 7 | 2026-10-01 | 2026-11-23 |
| 310 | rheem-water-softener-review | Rheem Water Softener Review: Does Matching Your Heater Matter? | Reviews | review | 1604 | 3 | B0GMYSW7MG B01N5S92DK B0FWTXRMW6 | 1 | 4 | 2026-10-01 | 2026-11-23 |
| 311 | waterboss-water-softener-review | WaterBoss Water Softener Review: Is It Really Iron-Ready? | Reviews | review | 1667 | 1 | B000R8UN34 | 1 | 6 | 2026-10-01 | 2026-11-23 |
| 312 | nuvo-h2o-review | Nuvo H2O Review: What Citric Acid Conditioning Really Does | Reviews | review | 1430 | 3 | B0042A8HFY B01ASXMI44 B0CKJ49ZNV | 2 | 3 | 2026-10-01 | 2026-11-23 |
| 313 | aquasana-water-softener-review | Aquasana Water Softener Review: A Filter Brand's Scale Claims | Reviews | review | 1376 | 2 | B00LC1KRKO B00XAJJVHQ | 2 | 5 | 2026-10-01 | 2026-11-23 |
| 314 | softpro-elite-review | SoftPro Elite Review: What Upflow Brining Saves in Three Real Househol | Reviews | review | 2692 | 3 | B07KY432XV B07KY5SPSJ B07KY521BT | 2 | 5 | 2026-10-01 | 2026-11-23 |
| 315 | halo-5-review | HALO 5 Review: Each Stage, What It Costs to Run, and What Replaced It | Reviews | review | 2033 | 3 | B07F175C2R B07G3N721S B0CFGDTFPX | 1 | 3 | 2026-10-01 | 2026-11-23 |
| 316 | culligan-vs-kinetico | Culligan vs Kinetico: Two Dealer Quotes, Read Line by Line | Comparisons | comparison | 2371 | 2 | B000GE8T6M B07KY5SPSJ | 1 | 4 | 2026-10-02 | 2026-11-23 |
| 317 | culligan-vs-ecowater | Culligan vs EcoWater: The Warranty Clauses and Smart Features, Side by | Comparisons | comparison | 2054 | 3 | B07KY5SPSJ B0FWTXRMW6 B01N5S92DK | 2 | 4 | 2026-10-02 | 2026-11-23 |
| 318 | kinetico-vs-ecowater | Kinetico vs EcoWater: Water-Powered Twin Tank or App-Connected Smart S | Comparisons | comparison | 1942 | 2 | B000GE8T6M B0FWTXRMW6 | 1 | 3 | 2026-10-02 | 2026-11-23 |
| 319 | culligan-vs-rainsoft | Culligan vs RainSoft: What to Ask Each Sales Rep, and What Financing R | Comparisons | comparison | 2021 | 2 | B07F175C2R B0CM8CLZZ4 | 1 | 3 | 2026-10-02 | 2026-11-23 |
| 320 | springwell-vs-pelican | SpringWell vs Pelican: Four Systems, One Table, and Which You Can Actu | Comparisons | comparison | 2509 | 3 | B07F175C2R B010MR6T2I B01H273O4M | 1 | 9 | 2026-10-02 | 2026-11-23 |
| 321 | fleck-vs-clack | Fleck vs Clack: Inside the Two Valves Behind Most DIY Softeners | Comparisons | comparison | 2603 | 3 | B00OGN3162 B010MR6T2I B004N8ADBQ | 1 | 8 | 2026-10-02 | 2026-11-23 |
| 322 | fleck-5600sxt-vs-7000sxt | Fleck 5600SXT vs 7000SXT: When a House Outgrows the Smaller Valve | Comparisons | comparison | 2246 | 2 | B00OGN3162 B004GET6Z6 | 2 | 4 | 2026-10-02 | 2026-11-23 |
| 323 | whirlpool-vs-ge-water-softener | Whirlpool vs GE Water Softener: Three Matched Pairs at the Same Salt D | Comparisons | comparison | 2193 | 5 | B0FWTXRMW6 B0FWTY3PT8 B0GMYSW7MG | 2 | 6 | 2026-10-02 | 2026-11-23 |
| 324 | morton-vs-whirlpool-water-softener | Morton vs Whirlpool Water Softener: Salt, Water and 10-Year Running Co | Comparisons | comparison | 2051 | 2 | B0GMYSW7MG B01N5S92DK | 1 | 8 | 2026-10-02 | 2026-11-23 |
| 325 | dealer-vs-online-water-softener | Dealer vs Online Water Softener: What the Price Gap Buys Over 15 Years | Comparisons | comparison | 2112 | 3 | B00OGN3162 B07F175C2R B07KY5SPSJ | 2 | 9 | 2026-10-02 | 2026-11-23 |
| 326 | home-depot-vs-lowes-water-softeners | Home Depot vs Lowe's Water Softeners: Which Store Sells What, and for  | Comparisons | comparison | 2034 | 7 | B07F18VG8L B07F175C2R B0CM8CLZZ4 B091FXNCHB | 1 | 6 | 2026-10-02 | 2026-11-23 |
| 327 | springwell-futuresoft-vs-nuvo-h2o | SpringWell FutureSoft vs Nuvo H2O: TAC Media vs Citric Acid, and What  | Comparisons | comparison | 1956 | 2 | B07NP8JY4G B01ASXMI44 | 2 | 8 | 2026-10-02 | 2026-11-23 |
| 328 | kinetico-vs-rainsoft | Kinetico vs RainSoft: What Each Warranty Covers, and What Voids It | Comparisons | comparison | 2315 | 2 | B000GE8T6M B07KY5SPSJ | 1 | 3 | 2026-10-02 | 2026-11-23 |
| 329 | culligan-vs-whirlpool-water-softener | Culligan vs Whirlpool Water Softener: Three Homes, Three Answers | Comparisons | comparison | 2152 | 2 | B0GMYSW7MG B0FWTXRMW6 | 1 | 2 | 2026-10-02 | 2026-11-23 |
| 330 | aquasure-vs-springwell | Aquasure vs SpringWell: What Ships in the Box and the True Installed P | Comparisons | comparison | 1937 | 2 | B07F175C2R B086Q7NS7S | 2 | 4 | 2026-10-02 | 2026-11-23 |
| 331 | water-softener-warranties-compared | Water Softener Warranties Compared: Tank, Valve, Electronics and Labor | Comparisons | comparison | 2528 | 6 | B00YFOTWZG B00MYEV6VC B07F175C2R B07KY5SPSJ B0GMYSW7MG B0FWTXRMW6 | 2 | 3 | 2026-10-02 | 2026-11-23 |
| 332 | water-softener-prices | Water Softener Prices by Type, Size and Brand | Prices and Buying | commercial (price/buying) | 2284 | 8 | B0FWTXRMW6 B01N5S92DK B00OGN3162 B00YFOTWZG B004LUJ6L4 B07KY5SPSJ B000GE8T6M B07NP8JY4G | 1 | 9 | 2026-10-02 | 2026-11-23 |
| 333 | culligan-water-softener-cost | Culligan Water Softener Cost: Purchase, Install, Service | Prices and Buying | commercial (price/buying) | 2184 | 2 | B00YFOTWZG B07KY5SPSJ | 1 | 4 | 2026-10-02 | 2026-11-23 |
| 334 | kinetico-water-softener-cost | Kinetico Water Softener Cost and Whether It Pays Back | Prices and Buying | commercial (price/buying) | 2209 | 1 | B000GE8T6M | 1 | 3 | 2026-10-02 | 2026-11-23 |
| 335 | ecowater-water-softener-cost | EcoWater Water Softener Cost by Series and Features | Prices and Buying | commercial (price/buying) | 1951 | 2 | B0FWTXRMW6 B01N5S92DK | 1 | 5 | 2026-10-02 | 2026-11-23 |
| 336 | rainsoft-water-softener-cost | RainSoft Water Softener Cost: Turn a Monthly Quote Into a Cash Price | Prices and Buying | commercial (price/buying) | 2246 | 3 | B07MC633R1 B0CM8CLZZ4 B00YFOTWZG | 1 | 3 | 2026-10-02 | 2026-11-23 |
| 337 | culligan-water-softener-rental-cost | Culligan Water Softener Rental Cost: Monthly Rates, Terms and the Mont | Prices and Buying | commercial (price/buying) | 1923 | 4 | B00YFOTWZG B07F18VG8L | 2 | 3 | 2026-10-02 | 2026-11-23 |
| 338 | salt-free-water-conditioner-cost | Salt-Free Water Conditioner Cost: Purchase, Install and 10 Years of Me | Prices and Buying | commercial (price/buying) | 1910 | 3 | B01H273O4M B01ASXMI44 B07F175C2R | 2 | 3 | 2026-10-02 | 2026-11-23 |
| 339 | well-water-treatment-system-cost | Well Water Treatment System Cost for the 4 Most Common Well Profiles | Prices and Buying | commercial (price/buying) | 1822 | 10 | B004LUJ6L4 B004FVZHLC B01FI3BLYM B0CJ2SXGXQ B0054RB5HG | 2 | 2 | 2026-10-02 | 2026-11-23 |
| 340 | water-softener-resin-replacement-cost | Water Softener Resin Replacement Cost: DIY vs Pro by Tank Size | Prices and Buying | commercial (price/buying) | 2190 | 3 | B01N7G2UHT B0DKPHHNM4 B00OGN3162 | 2 | 3 | 2026-10-02 | 2026-11-23 |
| 341 | water-softener-quotes | Water Softener Quotes: How to Compare Them Line by Line | Prices and Buying | commercial (price/buying) | 2182 | 3 | B00YFOTWZG B07F175C2R B07KY5SPSJ | 1 | 2 | 2026-10-02 | 2026-11-23 |
| 342 | water-softener-financing | Water Softener Financing: What the Same System Really Costs | Prices and Buying | commercial (price/buying) | 1923 | 2 | B07F175C2R B07KY5SPSJ | 2 | 3 | 2026-10-02 | 2026-11-23 |
| 343 | water-softener-replacement-cost | Water Softener Replacement Cost: Swap vs Full Reinstall | Prices and Buying | commercial (price/buying) | 1781 | 4 | B00OGN3162 B07F175C2R B004N8ADBQ B01N7G2UHT | 2 | 3 | 2026-10-02 | 2026-11-23 |
| 344 | best-replacement-water-softener-resin | Best Replacement Water Softener Resin: Which Grade, and How Much Your  | Best Picks | best-of | 2109 | 8 | B01N7G2UHT B09KYGS915 B0DKPHHNM4 B00KO0CSN8 | 2 | 4 | 2026-10-02 | 2026-11-23 |
| 345 | best-water-softener-replacement-valves | Best Water Softener Replacement Valves: Check the Fit, Then Pick the H | Best Picks | best-of | 1938 | 3 | B0BVGSG7DS B004N8ADBQ B0BZK1T59B | 2 | 3 | 2026-10-02 | 2026-11-23 |
| 346 | best-replacement-brine-tanks | Best Replacement Brine Tanks: Size, Salt Capacity and the Parts That M | Best Picks | best-of | 1897 | 8 | B07F9XKKS7 B0FS86PSGH B00AU3MBLI B00AU3Q4HK | 2 | 3 | 2026-10-02 | 2026-11-23 |
| 347 | best-leak-detectors-for-water-softeners | Best Leak Detectors for Water Softeners: Sensors, Shutoffs and Where t | Best Picks | best-of | 2012 | 8 | B00C03D01Q B081HT5LD6 B07LFQFWX2 B0DZ9SBCPX | 2 | 3 | 2026-10-02 | 2026-11-23 |
| 348 | best-carbon-prefilters-for-water-softeners | Best Carbon Prefilters Before a Water Softener: Months of Protection o | Best Picks | best-of | 2036 | 9 | B00XAJJVHQ B00D0I7WN2 B07G3N721S B01M8L30KQ B014RPT130 | 2 | 3 | 2026-10-02 | 2026-11-23 |
| 349 | how-to-choose-a-water-softener-installer | How to Choose a Water Softener Installer: 9 Questions Tied to the Code | Prices and Buying | commercial (price/buying) | 2260 | 0 |  | 2 | 7 | 2026-10-02 | 2026-10-03 |
| 350 | water-softener-buying-guide | Water Softener Buying Guide: Seven Steps From Water Test to Soft Water | Prices and Buying | commercial (price/buying) | 2203 | 0 |  | 2 | 11 | 2026-10-02 | 2026-10-03 |
| 351 | best-water-softener-for-hair-and-skin | Best Water Softener for Hair and Skin: 3 Setups Matched to the Cause | Best Picks | best-of | 2354 | 7 | B07KY5SPSJ B088DMT777 B00XAJJVHQ B00YFOTWZG | 2 | 4 | 2026-10-02 | 2026-11-23 |
| 352 | water-softener-return-policies | Water Softener Return Policies and Trial Periods: 7 Brands and Amazon  | Prices and Buying | commercial (price/buying) | 2494 | 7 | B086Q7NS7S B07KY5SPSJ B01ASXMI44 B0DMTX9L8C B003Z96GR4 B00K80MWVM B0CQS3HQ8F | 1 | 6 | 2026-10-02 | 2026-11-23 |
| 353 | water-softener-for-low-sodium-diets | Best Water Softener for Low-Sodium Diets: 3 Setups Compared on Sodium  | Best Picks | best-of | 2207 | 4 | B00I0ZGOZM B07P1XFYJP B005A3WM6C B07MC633R1 | 2 | 6 | 2026-10-02 | 2026-11-23 |
| 354 | nsf-certified-water-softeners | NSF Certified Water Softeners: 14 Popular Models Checked on the Offici | Best Picks | best-of | 2142 | 9 | B01N5S983U B01N5S92DK B000R8UN34 B0FWTXRMW6 B07KY5SPSJ | 2 | 4 | 2026-10-02 | 2026-11-23 |
| 355 | best-32000-grain-water-softener | Best 32,000 Grain Water Softener for Small Homes, Sized From Real Capa | Best Picks | best-of | 2101 | 11 | B071JCX9NK B07F18VG8L B07KY432XV B010E88YBE B077BNRG9B B075XTFHR2 | 2 | 5 | 2026-10-01 | 2026-11-23 |
| 356 | best-64000-grain-water-softener | Best 64,000 Grain Water Softener, and the Household and Well That Just | Best Picks | best-of | 2114 | 4 | B004GET6Z6 B004LUJ6L4 B07F1W1JBD B07KY521BT | 2 | 5 | 2026-10-01 | 2026-11-23 |
| 357 | best-80000-grain-water-softener | Best 80,000 Grain Water Softener, and When a Twin Tank Is the Better B | Best Picks | best-of | 2044 | 4 | B075ZH2TDR B00RY944U2 B00F3CAHR6 B000GE8T6M | 2 | 6 | 2026-10-01 | 2026-11-23 |
| 358 | best-water-softener-and-reverse-osmosis-bundles | Best Water Softener and Reverse Osmosis Bundles | Best Picks | best-of | 2705 | 6 | B0CM8CLZZ4 B07MC633R1 B0CMDZVJB1 | 2 | 4 | 2026-10-01 | 2026-11-23 |
| 359 | best-tankless-reverse-osmosis-system | Best Tankless Reverse Osmosis Systems for Hard Water | Best Picks | best-of | 2168 | 8 | B07P1XFYJP B0987FCQQW B07WK457JX B0C7GFMP8Z | 2 | 3 | 2026-10-01 | 2026-11-23 |
| 360 | best-countertop-reverse-osmosis-system | Best Countertop Reverse Osmosis Systems for Renters | Best Picks | best-of | 2062 | 6 | B0CQS3HQ8F B0CLHP2LRC B0FHTNW69T | 2 | 3 | 2026-10-01 | 2026-11-23 |
| 361 | best-alkaline-reverse-osmosis-system | Best Alkaline Reverse Osmosis Systems | Best Picks | best-of | 1825 | 8 | B005LJ8EXU B005A3WM6C B00N2941N8 B0C7GFMP8Z | 1 | 4 | 2026-10-01 | 2026-11-23 |
| 362 | afwfilters-iron-pro-2-review | AFWFilters Iron Pro 2 Review: Sizing It for Real Well Water | Reviews | review | 2672 | 4 | B075ZFYTNH B004LUJ6L4 B075ZH2TDR | 2 | 5 | 2026-10-01 | 2026-11-23 |
| 363 | waterdrop-g3p600-review | Waterdrop G3P600 Review: Filter Costs, the TDS Faucet and Hard Water | Reviews | review | 2178 | 2 | B07P1XFYJP B0987FCQQW | 1 | 4 | 2026-10-01 | 2026-11-23 |
| 364 | ispring-rcc7ak-review | iSpring RCC7AK Review: Alkaline Tank RO vs Going Tankless | Reviews | review | 2002 | 2 | B005LJ8EXU B006T3HYQ0 | 1 | 3 | 2026-10-01 | 2026-11-23 |
| 365 | apec-roes-50-review | APEC ROES-50 Review: The Plain RO That Suits a Softened Home | Reviews | review | 2022 | 2 | B00I0ZGOZM B0D6QFQZ6L | 1 | 4 | 2026-10-01 | 2026-11-23 |
| 366 | aquatru-classic-review | AquaTru Classic Review: What Countertop RO Really Costs Per Gallon | Reviews | review | 1786 | 1 | B0CQS3HQ8F | 1 | 3 | 2026-10-01 | 2026-11-23 |
| 367 | on-the-go-portable-water-softener-review | On The Go Portable Water Softener Review: A Trip Planner for Real Camp | Reviews | review | 2152 | 3 | B00KVPNVJ6 B085Q2LBJV B0FMYSFNFT | 1 | 4 | 2026-10-02 | 2026-11-23 |
| 368 | tier1-water-softener-review | Tier1 Water Softener Review: The Ceramic-Disc Valve, Real Capacity and | Reviews | review | 2295 | 4 | B094X9XQVV B07TV749H9 B01MXF7G6C B09PRTTMGL | 1 | 5 | 2026-10-02 | 2026-11-23 |
| 369 | ecopure-water-softener-review | EcoPure Water Softener Review: EP31, EP42 and the EPHS Hybrid Against  | Reviews | review | 2190 | 3 | B01N5S983U B01N5S92DK B01MSADC34 | 1 | 6 | 2026-10-02 | 2026-11-23 |
| 370 | eddy-vs-scaleblaster | Eddy vs ScaleBlaster: Which Electronic Descaler Is Safer to Try? | Comparisons | comparison | 2307 | 2 | B003Z96GR4 B00K80MWVM | 1 | 3 | 2026-10-02 | 2026-11-23 |
| 371 | afwfilters-vs-durawater | AFWFilters vs DuraWater: Same Fleck Valve, Different Box | Comparisons | comparison | 2277 | 4 | B00YFOTWZG B09NF2D5GB B075ZFYTNH B0761Y6G1K | 1 | 4 | 2026-10-02 | 2026-11-23 |
| 372 | watts-oneflow-plus-review | Watts OneFlow Plus Review: Salt-Free Claims and Cartridge Costs Checke | Reviews | review | 1980 | 1 | B01H273O4M | 1 | 4 | 2026-10-02 | 2026-11-23 |

## (b) Plan vs reality

| Status | Items |
|---|---|
| **Published** (file exists at the plan's slug) | **372 of 372.** Part 1: 260 informational. Part 2: 112 commercial (C1 to C9) |
| Partially covered | 0 by status. Quality gaps inside published items are listed under (c) |
| Not started | **0** |
| Articles that exist but are not in the plan | **0** |

The plan is fully executed. **Any new article is an extension of the plan, not an unwritten plan item.** Under the folder rules, new items have to be added to the single plan file before they are written.

Plan cross-checks, all passing:

- All **196 required informational → commercial feeder links** from Appendix D are present.
- **0** commercial → commercial links (Linking Rule 1).
- **0** informational pages above the 3-link feeder cap.
- **0** broken internal links.
- Every commercial page has at least one informational page linking in.

Plan file defect: **62 headings contain a stray carriage return** in mid-line (`### 283. Best Iron Filters for Well Water\r ✅ Published …`). Some Markdown viewers split them into two lines, and scripts that parse the plan miss them.

## (c) Problems

Severity: **High** = compliance or revenue risk now. **Medium** = clear sales upside. **Low** = hygiene.

### C1. Compliance (High)

| # | Page | Line | Problem |
|---|---|---|---|
| 1 | `ecopure-water-softener-review` | 140 | Publishes Amazon customer ratings: "the EP31 averaged 4.1 out of 5 from 100 ratings and the EPHS 4.0 from 131". The Associates Operating Agreement does not allow displaying Amazon ratings or reviews except through the Product Advertising API |
| 2 | `tier1-water-softener-review` | 137 | Same: "4.2 out of 5 for the 48,000-grain listing (309 ratings) and 3.7 for the 32,000-grain listing (58 ratings)" |
| 3 | `best-32000-grain-water-softener` | 39, 105 | "Lowest price" used as a pick label and as a "Good:" point (a price claim) |
| 4 | `best-budget-water-softeners` | 87 | H2 "WaterBoss 22k: Lowest Price, Least Certain Decade" |
| 5 | `best-water-softener-and-reverse-osmosis-bundles` | 29, 70, 90 | "Lowest price" pick label and H2. Line 70 says Home Depot listed a unit "on sale, low enough that buying the two halves separately cost about the same as the bundle" (a sale claim) |
| 6 | `best-alkaline-reverse-osmosis-system` | 100 | "certified RO … at the lowest price" |
| 7 | `waterdrop-g3p600-review` | 87 | "Subscription pricing on Waterdrop's store takes about 5% off" (a discount claim) |
| 8 | `culligan-water-softener-rental-cost` | 80 | "The $700 DIY figure assumes an Aquasure Harmony 32,000-grain softener at its retail price when this page was written", directly above that product's Amazon button: an implied product price |
| 9 | **12 price and cost pages** (`water-softener-prices` 67 dollar figures, `water-softener-financing` 71, `rainsoft-water-softener-cost` 65, `kinetico-water-softener-cost` 60, `well-water-treatment-system-cost` 55, `culligan-water-softener-rental-cost` 51, `water-softener-replacement-cost` 43, `dealer-vs-online-water-softener` 40, `water-softener-resin-replacement-cost` 39, `culligan-water-softener-cost` 38, `salt-free-water-conditioner-cost` 37, `ecowater-water-softener-cost` 24) | — | They state undated "about $X" price ranges for product classes bought online (for example "Single-tank metered softeners: about $760 to $1,050"), with representative Amazon buttons under the same headings. Dealer quotes and labour are not Amazon prices, but the online-equipment ranges read as product prices. **This needs a policy decision from you** (see the plan, section 4) |

Checked and **not** a problem: "hands-on" appears only as "It is not a hands-on test" and as a diagram label. "Rated N" hits are grain and iron ratings. "On sale" in the Pelican and Morton pages means "for sale" or is conditional. No "we tested" claims. No hand-written `?tag=`. Disclosures render correctly (verified in the last build).

### C2. Weak buying path on high-intent pages (Medium, sales)

**C2a. Best-of pages where the first Amazon button sits far down the page, or with no early multi-pick table.** Readers with "best X" intent have to scroll past the method and sizing sections before seeing any pick. Position = share of body words before the first button.

| Page | First button | Early pick table? |
|---|---|---|
| `best-80000-grain-water-softener` | 68% | no |
| `best-replacement-brine-tanks` | 59% | yes, but late |
| `best-64000-grain-water-softener` | 50% | no |
| `best-water-softener-replacement-valves` | 50% | no |
| `best-water-softener-for-low-water-pressure` | 48% | no |
| `best-carbon-prefilters-for-water-softeners` | 46% | yes, but late |
| `best-water-softener-for-tankless-water-heaters` | 46% | late |
| `best-water-softeners-for-large-homes` | 44% | no |
| `best-replacement-water-softener-resin` | 42% | late |
| `best-salt-free-water-softener-for-well-water` | 41% | no |
| `best-water-softener-brands` | 37% | no |
| `best-water-softener-for-septic-systems` | 35% | no |
| `best-smart-water-softeners` | 33% | no |
| `best-water-softener-for-a-family-of-4` | 31% | no |
| `water-softener-for-low-sodium-diets` | 42% | no |
| `water-softener-alternatives` | 29% | no |
| `best-acid-neutralizers-for-well-water` | 10% (early) | no: only 3 buttons and no summary table. Low priority |

**C2b. Dealer-brand and unavailable-product pages put their only Amazon path at the very bottom.** The first button sits at 77% to 93% on:
- **Dealer reviews:** `culligan-water-softener-review`, `kinetico-water-softener-review`, `rainsoft-water-softener-review`, `ecowater-water-softener-review`, `hague-watermax-review`, `rheem-water-softener-review`
- **Dealer cost pages:** `culligan-water-softener-cost`, `kinetico-water-softener-cost`, `rainsoft-water-softener-cost`, `ecowater-water-softener-cost`
- **Dealer comparisons:** `culligan-vs-ecowater`, `culligan-vs-kinetico`, `culligan-vs-rainsoft`, `culligan-vs-whirlpool-water-softener`, `kinetico-vs-ecowater`, `kinetico-vs-rainsoft`
- **Unavailable subjects:** `morton-water-softener-review`, `morton-vs-whirlpool-water-softener`, `whirlpool-water-softener-review`, `pelican-water-softener-review`, `springwell-vs-pelican`, `waterboss-water-softener-review`, `clack-ws1-water-softener-review`, `fleck-5600sxt-vs-7000sxt`, `fleck-vs-clack`, `aquasure-vs-springwell`, `water-softener-warranties-compared`

These pages attract brand shoppers. The "Amazon alternatives" block is their only conversion path.

**C2c. Commercial pages with no Amazon link at all:**
- `springwell-water-softener-review` and `springwell-futuresoft-review`: SpringWell's listings were unavailable on 1 October 2026, and the pages offer no alternative.
- `water-softener-buying-guide`: a buying-process page with no shortlist.
- `how-to-choose-a-water-softener-installer`: service intent, so no products is reasonable.

Pages with a single button: `aquatru-classic-review`, `clack-ws1-water-softener-review`, `kinetico-water-softener-cost`, `waterboss-water-softener-review`, `watts-oneflow-plus-review`.

### C3. Missing "who it is wrong for" or "buy neither" sections (Medium, trust)

These comparison and review pages have no such section, against plan rule 7 ("State the limits"):

- `afwfilters-vs-durawater`
- `aquasure-vs-springwell`
- `aquatru-classic-review`
- `eddy-vs-scaleblaster`
- `fleck-5600sxt-vs-7000sxt`
- `fleck-vs-clack`
- `springwell-futuresoft-vs-nuvo-h2o`
- `waterdrop-g3p600-review`
- `home-depot-vs-lowes-water-softeners`
- `dealer-vs-online-water-softener`
- `water-softener-prices`
- the six dealer `X-vs-Y` pages

### C4. Overlapping intent (Medium or Low; cannot be confirmed without Search Console)

| Pages | Overlap | Assessment |
|---|---|---|
| `best-smart-water-softeners` vs `best-leak-detectors-for-water-softeners` | Same 3 Amazon picks (Moen Flo 3/4", Moen Flo 1", Guardian kit). The smart page concluded there is no Wi-Fi softener to buy, so its picks became leak shutoffs | **Real risk.** Two best-of pages competing for shutoff-device queries with identical picks |
| `best-water-softener-and-iron-filter-combo` vs `best-water-softener-for-well-water` | 5 shared ASINs (63% of picks) | Moderate. Focus keywords differ ("combo" vs "for well water"). Watch in Search Console |
| `best-replacement-water-softener-resin` vs `water-softener-resin-replacement-cost` | "Which resin" vs "what a re-bed costs" | Low. Intents differ |
| `best-salt-free-water-conditioners`, `water-softener-alternatives`, `best-electronic-water-descalers`, `best-whole-house-filter-for-hard-water`, `best-salt-free-water-softener-for-well-water` | Same products recur (Watts OneFlow+, NuvoH2O, Aquasana Rhino) | Low to moderate. Each has a different angle. Keep the angles distinct when editing |
| Dealer pages sharing the same 2 or 3 Amazon alternatives | By design (plan rule 14) | Not cannibalization. The queries are brand-specific |
| Informational vs commercial pairs (for example `water-softener-vs-iron-filter` vs `best-water-softener-and-iron-filter-combo`) | Deliberate "whether" vs "which" split, with `Do not cannibalize` lines in the plan | Fine |

### C5. Doubtful or high-exposure ASINs (Medium)

- **The 11 ASINs in `affiliate-verify-asins.md`** were called unavailable (or unconfirmed) on 1–2 October 2026. The links were kept with neutral wording.
  - Phyn `B0DZ9SBCPX`
  - SpringWell SS `B086Q7NS7S`
  - FutureSoft `B07NP8JY4G`
  - WaterBoss 900 `B091FXNCHB`
  - EcoPure EPHS `B01MSADC34`
  - Rhino + descaler `B00XAJK0S0`
  - SpringWell combo `B0FT423F94`
- **10 linked ASINs never appear in the research files** (provenance unrecorded). Two have very high exposure:
  - `B0FWTXRMW6` (GE GXSH35W), on 11 pages
  - `B0GMYSW7MG` (EcoPure EPH130), on 10 pages

  The rest:
  - `B000GC2LL8` (2 pages)
  - `B00RY944U2`
  - `B07M7B5G9M`
  - `B0855MSHTH`
  - `B0DFHT2BV2`
  - `B0CLHP2LRC`
  - `B0FHTNW69T`
  - `B0FWTY3PT8` (2 pages)
- **Listings whose identity the articles themselves could not confirm:**
  - WaterBoss 22k `B000R8UN34` (model not confirmed)
  - Oceanic AIO `B07WBWLB3K`
  - AFW sulfur unit `B07ZWKGMSM`
  - 9100SXT `B07T8K6HSP` (seller unknown)
- **Concentration risk:**
  - SoftPro Elite `B07KY5SPSJ` is on **22** pages
  - Aquasure Harmony 48k `B07F175C2R` is on **18**
  - AFW 48k 10% `B00YFOTWZG` is on **17**

  If one of these goes unavailable, a large share of buttons go dead at once.

### C6. Internal links (Low)

- **5 orphan pages** (no inbound links), all informational:
  - `can-you-reuse-water-softener-discharge`
  - `moving-a-water-softener-to-a-new-house`
  - `softened-water-and-household-fixtures`
  - `softened-water-in-pools-and-hot-tubs`
  - `water-softener-glossary`
- **148 informational pages carry no commercial link.** The plan only required 196 feeder links. Several decision-stage pages have spare feeder capacity where equipment is the natural answer:
  - `low-water-pressure-after-water-softener` (0)
  - `standard-vs-chlorine-resistant-softener-resin` (0)
  - `upflow-vs-downflow-regeneration` (1)
  - `water-softener-pressure-requirements` (1)
  - `signs-a-water-softener-is-undersized` (1)
  - `grain-capacity-vs-peak-flow-rate` (2)
  - `single-tank-vs-twin-tank-water-softeners` (2)
- No broken links. No rule violations.

### C7. Freshness (Low now; Medium from about April 2027)

- All articles are dated August to October 2026, and the availability checks are dated 1–2 October 2026.
- Plan rule 10 asks for a refresh of every best-of and price page within 12 months.
- Pages whose reviewed product was unavailable on Amazon lean on the alternatives block for revenue (C2b), so they gain most from a re-check: Morton, Whirlpool, Pelican, HALO 5, Clack, WaterBoss 900, both SpringWell reviews, and the older GE models.

### C8. Not found (checked)

- No thin pages: the shortest is 1,172 words.
- No missing FAQs: every page has frontmatter FAQs.
- No title or description length violations.
- No informational page carries an Amazon link.
- No duplicate slugs.

## (d) Strengths to copy

These commercial pages score 7 of 7 on a structural checklist: method box, early pick table, at-a-glance table, "wrong for" section, at least one diagram, first button in the top fifth, and 5 or more FAQs.

- `best-32000-grain-water-softener` (first button at 13%)
- `best-cabinet-water-softeners`
- `best-iron-filters-for-well-water`
- `best-manganese-filters-for-well-water`
- `best-air-injection-iron-filters`
- `best-filters-for-sulfur-smell-in-well-water`
- `best-chlorine-injection-systems-for-well-water`
- `best-electronic-water-descalers`
- `best-countertop-reverse-osmosis-system`
- `afwfilters-iron-pro-2-review` (first button at 7%)
- `aquasure-harmony-review`
- `aquasana-water-softener-review`

What they do that weaker pages do not:

1. **The answer and the picks come early.** A situation → pick → button table sits within the first fifth of the page, before any sizing theory.
2. **Normalised numbers** (capacity at 6 lb/cu ft, bed-area flow) instead of box ratings. This is the site's differentiator and it supports every claim.
3. **Each pick has "Why it is here", a normalised spec and "Wrong for".** This is honest and specific, and it pre-qualifies the click.
4. **A decision-chart SVG** that routes the reader by water test.
5. **"Buy none of these if…" and "Before you order"** checklists that hand off to informational pages for the "why".
6. **A method box** stating inclusions, exclusions and "Prices are not listed here".

`best-water-softeners` (the CH1 pillar) is the template to copy. It has all of these, and its first button sits right after the method box.

