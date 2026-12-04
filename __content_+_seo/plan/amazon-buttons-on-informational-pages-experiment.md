# Informational pages with Amazon buttons (experiment, started 2026-12-02)

**Decision:** the site owner, 2026-12-02. Until now no informational page carried an Amazon button. Content plan Linking Rules 3 and 5, and the Publishing Strategy, kept product links on commercial pages only. These informational pages now carry a "Recommended product" block with 1 or 2 Amazon buttons, as a measured exception. The aim is to compare their Amazon clicks and sales with the other informational pages.

## The pages

| Page | ASINs (product name as on the site) | Placement |
|---|---|---|
| `/blog/rusty-water-after-installing-water-softener/` | B004FVZHLC AFWFilters Air Injection Silver 10 | End of "What a Softener Cannot Do About Rust" |
| `/blog/florida-well-water-treatment/` | B0C93PNSS1 Oceanic AIO 12x52; B075ZFYTNH AFWFilters Iron Pro 48k (fine mesh) | "Step Three": after the combined sulfide and iron load paragraph, and after the softener paragraph |
| `/blog/portable-water-softener-in-an-apartment/` | B00KVPNVJ6 On The Go 16,000-grain double; B00KVPNURO On The Go 8,000-grain standard | End of "Which Apartment Hookups a Portable Water Softener Fits" |
| `/blog/how-to-test-well-water-ph/` | B005SR0P6E AFWFilters calcite acid neutralizer | End of "What Your Well Water pH Reading Means" |
| `/blog/brine-tank-smells/` | B07F9XKKS7 AFWFilters 18x33 black round with float and air check | "When the Tank Itself Should Go" |
| `/blog/hard-water-scale-remover-by-surface/` | B00KVPNURO On The Go 8,000-grain standard | "When Scale Removal Becomes a Weekly Job" |
| `/blog/water-refiner-vs-water-softener/` | B088DMT777 AFWFilters Fleck 5600SXT 48k + backwashing carbon; B0794RLQVC Oceanic 64k Fleck + upflow carbon | "When a Separate Carbon Tank Beats a Refiner", one heading line and two product paragraphs (added 2026-12-03, master plan item 009) |
| `/blog/sand-and-sediment-in-well-water/` | B07XLP2T2Y iSpring WSP50ARB; B01M66T6P3 Premier Filter-Ag Plus on Fleck 5600SXT | "Filtering What a Sound Well Still Delivers", after the sand paragraph and after the silt paragraph (added 2026-12-03, master plan item 010) |
| `/blog/types-of-iron-filters-explained/` | B004FVZHLC AFWFilters Air Injection Silver 10; B075QW4RJY WECO KL-1054 Katalox Light | Under "Air Injection: Oxygen From a Pocket of Air" and under "Manganese Dioxide Media: Filox and Katalox Light" (added 2026-12-03, master plan item 011) |
| `/blog/how-well-water-chlorination-systems-work/` | B00VTTFPRO Stenner 45MHP10; B0C4QY29PT IPW / Watts 120-gallon retention tank | Under "Why the pump is wired to the pressure switch" and "What a retention tank actually is" (added 2026-12-03, master plan item 012) |
| `/blog/acid-neutralizer-maintenance/` | B0CJ2SXGXQ Oceanic 1.5 cu ft upflow calcite neutralizer; B0FR69254M LiquaGen 7 gpm backwashing calcite neutralizer (both unranked on the guide, and the blocks say so) | "Backwash Settings for a Backwashing Neutralizer" and "What Maintenance Cannot Fix" (added 2026-12-03, master plan item 013) |
| `/blog/air-injection-iron-filter-troubleshooting/` | B004FVZHLC AFWFilters Air Injection Silver 10; B0C93PNSS1 Oceanic AIO 12x52 | End of "A Backwash Too Weak for the Well" and in "Iron or Sulfide Above What the Unit Is Rated For" (added 2026-12-03, master plan item 014) |
| `/blog/how-to-rebed-a-water-softener/` | B01N7G2UHT ResinTech CG10 | "Before You Start: Measure the Tank and Gather the Parts", after the parts list (added 2026-12-03, master plan item 015) |
| `/blog/uv-water-system-maintenance/` | B00LQK8Y06 VIQUA VH410M; B0054RB5HG VIQUA VH410 | "When the Sensor Reports Low UV" (VH410M) and "When to Replace the Whole Unit" (VH410) (added 2026-12-04, master plan item 019) |
| `/blog/well-water-musty-or-earthy-smell/` | B01M8L30KQ Oceanic 1 cu ft GAC on a Fleck 5600 | "Test, Shock, Then Treat: the Order for Well Odors", after the step where UGA names carbon for an odor that persists (added 2026-12-04, master plan item 021) |
| `/blog/salty-tasting-well-water/` | B00I0ZGOZM APEC ROES-50; B005LJ8EXU iSpring RCC7AK | "Fixing It at the Drinking Tap", after the sentence that makes point-of-use RO the fix for source chloride (added 2026-12-04, master plan item 022) |
| `/blog/fleck-2510-5810-9100-error-codes/` | B0BZK1T59B Fleck 5800SXT meter valve (IPW) | "When the Code Says the Valve Is Finished", as the guide's successor to the discontinued 5810SXT (added 2026-12-04, master plan item 027) |
| `/blog/fleck-5600-mechanical-timer-setting/` | B0BVGSG7DS AFWFilters Fleck 5600SXT metered head; B004N8ADBQ DuraWater Fleck 5600SXT metered head | "Replacing an Old Mechanical Timer With an SXT Head" (added 2026-12-04, master plan item 028) |
| `/blog/autotrol-255-and-performa-timer-setting/` | B004N8ADBQ DuraWater Fleck 5600SXT metered head | "When a Failed 400-Series Timer Is Worth Replacing" (added 2026-12-04, master plan item 029) |

## The rules for this experiment

- **ASINs.** Only ASINs already linked on commercial pages and recorded in the product dossier (`research/asin/2026-09-29-amazon-high-ticket-products/`). None of them is among the 10 still pending on `research/asin/asin-verification-checklist.md`.
- **Product descriptions.** Each product is described only with facts already on the site for that ASIN. No price, rating, stock or availability claims.
- **Buttons per page.** At most 2. They are in addition to the page's existing links to commercial guide pages; this exception lifts the three-commercial-link cap for these six pages only.
- **Mechanism.** The same as commercial pages: `[Check price on Amazon](https://www.amazon.com/dp/ASIN)` rendered through `AffiliateLink`, with the tag from `NEXT_PUBLIC_AMAZON_TAG` and `rel="sponsored nofollow noopener noreferrer"`. The disclosure is injected automatically because the page now contains an Amazon link. `check:affiliate` verifies every link carries the tag.
- **Placement.** Each block sits where the article concludes the reader needs that equipment, never in the intro and never as a pile at the end.
- **Unchanged.** Commercial pages still never link to other commercial pages.

## Not included, and why

- `/blog/water-softener-settings-calculator/`: no verified product fits; a hardness test kit would need ASIN research.
- `/blog/water-softener-tripping-breaker-or-gfci/`: no verified product fits; a GFCI tester or replacement transformer would need ASIN research.
- **Needs ASIN research** (no verified ASIN; see `research/audits/new-articles-gap-audit-2026-12-01.md`):
  - a pH meter and buffer solutions (pH article)
  - a post-softener sediment cartridge housing (rusty water)
  - a stone-safe cleaner or scale remover (scale article)
  - a 2310 float or brine valve (brine tank)
  - a shower softener (apartment article)

## How to read the result

Compare Amazon clicks and orders by page (Associates tracking or link-level reports), against the other informational pages, over the same period. Ending the experiment means removing the blocks and these exception notes.
