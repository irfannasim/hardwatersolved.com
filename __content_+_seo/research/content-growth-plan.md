# Content Growth Plan

_Phase 2, read-only proposal. Written 2026-12-01 from `content-growth-audit.md`. Git-ignored through `.git/info/exclude`. Nothing is executed until you approve specific items (Q1 to Q13, N1 to N10)._

**Ranking basis:** commercial intent, product fit and internal-link value. **No traffic or Search Console data exists**, so nothing here is ranked on traffic. Keyword choices for new articles are hypotheses to check against the live SERP at writing time, following the writer prompt. I have no keyword-volume data.

**Constraints every item follows:**
- Amazon links only as plain `/dp/ASIN` markdown, tagged by the existing pipeline.
- No prices, discounts, ratings or availability stated as fact.
- No "we tested".
- Commercial pages never link to other commercial pages.
- An informational page carries at most 3 commercial links.
- Every pick sells on Amazon at $100 or more.
- SVG diagrams where needed.
- FAQs in frontmatter only.

---

## Section 1: Quick wins on existing articles

Ordered by priority. Effort: **S** = under 1 hour per page, **M** = a few hours, **L** = a day or more.

| # | Target | Current problem | Exact change | Effort | Why it helps sales |
|---|---|---|---|---|---|
| **Q1** | `ecopure-water-softener-review` (line 140), `tier1-water-softener-review` (line 137) | Publish Amazon star ratings and rating counts ("4.1 out of 5 from 100 ratings") | Delete the rating sentences. Where the paragraph needs a point, replace it with a sourced, non-Amazon fact already on the page (warranty term, NSF listing) or nothing | S | Removes an Associates policy breach. Protects all affiliate income on the site |
| **Q2** | `best-32000-grain-water-softener` (39, 105), `best-budget-water-softeners` (H2 at 87), `best-water-softener-and-reverse-osmosis-bundles` (29, 70, 90), `best-alkaline-reverse-osmosis-system` (100), `waterdrop-g3p600-review` (87), `culligan-water-softener-rental-cost` (80) | "Lowest price" labels, a Home Depot "on sale" claim, "takes about 5% off", and "$700 … at its retail price when this page was written" next to an Amazon button | Replace price labels with feature labels (for example "Budget pick: smallest proprietary-valve system" or "Simplest two-tank system"). Drop the sale and discount sentences. Reword the $700 note so it does not imply the linked product's price (for example "an illustrative $700 DIY budget for a 32,000-grain system plus fittings"), and move the button out of that note | S | Same compliance reason. The labels still guide the reader to a pick |
| **Q3** | High-intent sizing pages: `best-80000-grain-water-softener` (first button at 68%), `best-64000-grain-water-softener` (50%), `best-water-softener-for-low-water-pressure` (48%), `best-water-softeners-for-large-homes` (44%), `best-water-softener-for-septic-systems` (35%), `best-water-softener-for-a-family-of-4` (31%) | Picks start halfway down. No summary table before the sizing theory | Add a short "Quick picks" table straight after the intro or method box: Situation · Pick · Key normalised spec · `[Check price on Amazon]`. **Only the page's existing picks and ASINs.** Keep the sizing sections, and shorten any intro paragraph that repeats them. Copy the layout of `best-water-softeners` | M (6 × S) | Best-of readers decide fast. Putting the buttons in the first screen is the biggest conversion lever with no new claims |
| **Q4** | Equipment and pillar best-ofs: `best-water-softener-replacement-valves` (CH6 pillar, 50%), `best-salt-free-water-softener-for-well-water` (41%), `best-water-softener-brands` (CH2 pillar, 37%), `best-smart-water-softeners` (33%), `water-softener-for-low-sodium-diets` (42%). Move the existing late tables up on `best-replacement-brine-tanks` (59%), `best-carbon-prefilters-for-water-softeners` (46%), `best-water-softener-for-tankless-water-heaters` (46%), `best-replacement-water-softener-resin` (42%) | Same problem, or the table exists but sits below long theory | Same as Q3. On the 4 pages that already have a table, move it, without rewriting it | M | Same. Two of these are cluster pillars |
| **Q5** | 16 dealer-brand pages: the reviews `culligan-`, `kinetico-`, `rainsoft-`, `ecowater-` (all `…-water-softener-review`), `hague-watermax-review` and `rheem-water-softener-review`; the cost pages `culligan-`, `kinetico-`, `rainsoft-` and `ecowater-water-softener-cost`; and the comparisons `culligan-vs-ecowater`, `culligan-vs-kinetico`, `culligan-vs-rainsoft`, `culligan-vs-whirlpool-water-softener`, `kinetico-vs-ecowater` and `kinetico-vs-rainsoft` | The only Amazon path (the "Amazon alternatives" block) sits at 77% to 93% of the page | Add one or two sentences after the opening verdict, for example: "Buying online instead? The closest Amazon equivalents by resin volume and design are compared [at the end of this page](#…)". This is an in-page anchor to the existing section. **No new products and no links to other commercial pages** | M (16 × S) | Dealer shoppers have the biggest budgets. This gives them the online route without turning the page into a sales page |
| **Q6** | Pages whose reviewed product was unavailable on 1 October 2026: `morton-water-softener-review`, `morton-vs-whirlpool-water-softener`, `whirlpool-water-softener-review`, `pelican-water-softener-review`, `springwell-vs-pelican`, `waterboss-water-softener-review`, `clack-ws1-water-softener-review`, `fleck-5600sxt-vs-7000sxt`, `fleck-vs-clack`, `aquasure-vs-springwell`, `water-softener-warranties-compared`, `halo-5-review` | Same: alternatives sit at the bottom | Same in-page pointer, worded neutrally ("If you are shopping on Amazon, the closest equivalents are…"). **It does not say the product is unavailable** (no live claims) | M (12 × S) | Brand searchers who cannot buy the brand convert on the alternative |
| **Q7** | `springwell-water-softener-review`, `springwell-futuresoft-review` | **No Amazon link at all.** They rank for brand queries and earn nothing | Add an "Amazon alternatives" block in the format of the dealer pages, never under SpringWell's name. Salt-based page: SoftPro Elite 48k `B07KY5SPSJ` and AFW Fleck 5600SXT 48k 10% `B00YFOTWZG`. FutureSoft page: Watts OneFlow Plus `B01H273O4M` and NuvoH2O Manor `B01ASXMI44` (the same swap `water-softener-alternatives` already makes). Each with a one-line "closest because…" and "differs because…". The hand-written disclosure line then gives way to the automatic one | M | Turns two zero-income pages into earning pages using products already on the site |
| **Q8** | `water-softener-buying-guide` | A buying-process page with no shortlist (0 links) | Add a short "If you are ready to shortlist" section: a table of 3 to 4 situations (city, well with iron, large home, low salt) using the same picks and ASINs as `best-water-softeners`, naming that page in plain text only (no link: Linking Rule 1) | M | Highest-funnel commercial page currently ends with no product path |
| **Q9** | `afwfilters-vs-durawater`, `fleck-vs-clack`, `eddy-vs-scaleblaster`, `springwell-futuresoft-vs-nuvo-h2o`, `aquatru-classic-review`, `waterdrop-g3p600-review`, `aquasure-vs-springwell` | No "who should buy neither" or "wrong for" section (plan rule 7) | Add a 3 to 5 bullet "Who should buy neither / Wrong for" section linking the relevant informational pages | S each | Trust. Pre-qualified clicks convert better and return less |
| **Q10** | `best-smart-water-softeners` vs `best-leak-detectors-for-water-softeners` | Identical 3 picks (Moen Flo 3/4" and 1", Guardian kit). Two best-ofs competing | Keep full product write-ups on `best-leak-detectors-…`. On `best-smart-…`, keep the thesis (which smart features matter), compress the three write-ups into one compact table with buttons, and point to the leak-detector page **in plain text**. Adjust `seoTitle` and `seoDescription` so the smart page targets "smart water softener" features rather than shutoff devices | M | Reduces self-competition. **Best confirmed with Search Console first**. You may prefer to hold this until you have data |
| **Q11** | New feeder links (informational → commercial, cap 3) | Decision-stage informational pages with spare feeder capacity | Add one contextual link each, only at the point where equipment is the answer: `low-water-pressure-after-water-softener` → `best-water-softener-for-low-water-pressure` (0 → 1); `standard-vs-chlorine-resistant-softener-resin` → `best-water-softener-for-city-water` (0 → 1); `signs-a-water-softener-is-undersized` → `best-water-softeners-for-large-homes` (1 → 2). Record each in plan Appendix D | S | Moves problem-aware readers to the matching category page |
| **Q12** | 5 orphan informational pages | No inbound links | Add one natural inbound link each from the page that already covers the parent topic: `where-water-softener-regeneration-waste-goes` → `can-you-reuse-water-softener-discharge`; `inspecting-a-water-softener-after-moving-in` → `moving-a-water-softener-to-a-new-house`; `white-spots-remain-after-softening` → `softened-water-and-household-fixtures`; `should-outdoor-faucets-bypass-a-water-softener` → `softened-water-in-pools-and-hot-tubs`; `how-does-a-whole-house-water-softener-work` → `water-softener-glossary` | S | Crawl discovery. Indirect value |
| **Q13** | Plan file | 62 headings contain a stray carriage return. The plan does not yet record any growth work | Strip the stray `\r` characters. Add the approved new items as "Batch C10" entries in the plan's format, including Feeders, Do-not-cannibalize and Unique-angle lines. Update Appendix D for every new feeder | S | Keeps the single plan authoritative, as the folder rules require |

**Suggested execution order:** Q1 and Q2 (compliance), then Q7 and Q3, then Q4 to Q6, then Q8, Q9, Q11, Q12 and Q13. Q10 waits for Search Console data.

---

## Section 2: New articles

**The plan has no unwritten items** (372 of 372 published). These are proposed as a plan extension, "Batch C10". Each one fills a gap confirmed in the audit:
- No page compares SoftPro with the Fleck 5600SXT, or Aquasure with the Fleck 5600SXT.
- No page covers the 2510SXT, the buyable alternative to the 7000SXT (the 5600 vs 7000 page never mentions it).
- No page compares a Kinetico with a Fleck 9100SXT twin.
- DuraWater is named on 19 pages but has no review.

The order follows plan logic: a comparison is written only after both of its products are reviewed (Part 2 publishing rule), so N3 and N4 come before N5 and N7.

**ASIN status key:**
- **R** = seen on amazon.com in the 2026-09-29 research. **Current availability and price are not verified.**
- **U** = not in the research. Unverified, needs your manual check, and will not be published until confirmed.

**Effect on the 70/30 split:** 10 new commercial pages give 122 of 382, or 31.9% commercial. That is slightly above the plan's 30% target. Either accept it, or keep the ratio by adding about 23 informational pages later.

### N1. SoftPro Elite vs Fleck 5600SXT (AFWFilters 48k, 10% resin)

- **Slug:** `/blog/softpro-elite-vs-fleck-5600sxt/` · **Category:** Comparisons · **Effort:** L
- **Primary keyword:** `softpro elite vs fleck 5600sxt` (commercial investigation)
- **Secondary keywords:** `softpro vs afwfilters`, `upflow vs downflow softener which to buy`, `softpro elite worth it`
- **Why first:** the two most-recommended products on the site (on 22 and 17 pages). Both are already reviewed (`softpro-elite-review`, `fleck-5600sxt-review`). A reader torn between them is ready to buy either.
- **Outline:**
  - H2 The Short Answer: Which One for Which Water
  - H2 Side by Side, Normalised: capacity at 6 lb/cu ft, resin crosslink, brining direction, valve, warranty
  - H2 Upflow vs Downflow: What the Extra Money Buys
    - H3 Salt per year for three households (cost model in pounds of salt, not dollars)
  - H2 Parts and Service in Year 8: Proprietary vs Fleck
  - H2 Who Should Buy the SoftPro
  - H2 Who Should Buy the Fleck 5600SXT
  - H2 Who Should Buy Neither
- **Products:** SoftPro Elite 48k `B07KY5SPSJ` (R); AFW Fleck 5600SXT 48k 10% `B00YFOTWZG` (R).
- **Unique angle (asset):** a salt-per-year chart for three households from the published dose data, plus a parts-availability table.
- **Links to (informational only):** `upflow-vs-downflow-regeneration`, `standard-vs-chlorine-resistant-softener-resin`, `advertised-vs-usable-softener-capacity`, `servicing-a-water-softener-control-valve`
- **Feeders (informational → this page):** `upflow-vs-downflow-regeneration` (1 → 2), `standard-vs-chlorine-resistant-softener-resin` (Q11 → 2)
- **Supports:** `softpro-elite-review` and `fleck-5600sxt-review`, named in plain text only.
- **Do not cannibalize:** `upflow-vs-downflow-regeneration` (the mechanism) and both reviews (single-product queries).

### N2. Aquasure Harmony vs Fleck 5600SXT

- **Slug:** `/blog/aquasure-harmony-vs-fleck-5600sxt/` · **Category:** Comparisons · **Effort:** L
- **Primary keyword:** `aquasure harmony vs fleck 5600sxt`
- **Secondary keywords:** `aquasure vs fleck`, `aquatrol valve vs fleck`, `is aquasure harmony good`
- **Why:** the site's budget pick (18 pages) against its default pick. Budget vs serviceability is the most common buying trade-off. Both are reviewed.
- **Outline:**
  - H2 The Short Answer
  - H2 What the Harmony Leaves Unstated: resin volume, flow, valve parts
  - H2 Warranty, Read Side by Side: the registration rule and the iron exclusion
  - H2 The Proprietary Valve Question, Ten Years On
  - H2 Capacity at a Real Salt Setting
  - H2 Which to Buy, by Situation (decision chart)
  - H2 Who Should Buy Neither
- **Products:** Aquasure Harmony 48k `B07F175C2R` (R, **but check its identity**, see section 4); AFW Fleck 5600SXT 48k 10% `B00YFOTWZG` (R).
- **Unique angle:** a warranty clause-by-clause extract table from the two manuals.
- **Links to:** `how-to-read-a-water-softener-warranty`, `how-a-water-softener-control-valve-works`, `advertised-vs-usable-softener-capacity`, `what-does-grain-capacity-mean`
- **Feeder:** `what-does-grain-capacity-mean` (2 → 3, which fills that page)
- **Supports:** `aquasure-harmony-review`, `fleck-5600sxt-review` (plain text).

### N3. DuraWater Water Softener Review

- **Slug:** `/blog/durawater-water-softener-review/` · **Category:** Reviews · **Effort:** L
- **Primary keyword:** `durawater water softener review`
- **Secondary keywords:** `durawater fleck 5600sxt`, `is durawater a good brand`, `durawater 48000 grain`
- **Why:** DuraWater is named on 19 pages and linked as an alternative on 5, but has no review. A review is a different query from `afwfilters-vs-durawater`.
- **Outline:**
  - H2 DuraWater at a Glance
  - H2 What You Get in the Box (seller-published contents, by listing)
  - H2 The Resin Options: Standard, 10% Crosslink, Iron Blaster
  - H2 Capacity and Flow, Normalised
  - H2 Warranty and Support (quoted from DuraWater's own site)
  - H2 Who DuraWater Is Wrong For
- **Products:** DuraWater 48k `B00MYEV6VC` (R); 48k "ships loaded with resin" `B010MR6T2I` (R); 48k 10% resin `B09NF2D5GB` (R); Iron Blaster 48k `B004LYGBWM` (R, **but fine-mesh resin is not confirmed**, so it stays out until verified).
- **Unique angle:** a listing-by-listing box-contents table.
- **Links to:** `standard-vs-fine-mesh-resin`, `standard-vs-chlorine-resistant-softener-resin`, `how-to-compare-water-softener-spec-sheets`
- **Feeder:** `standard-vs-fine-mesh-resin` (1 → 2)
- **Must not cannibalize:** `afwfilters-vs-durawater`. Name it in plain text and keep the review on DuraWater alone.

### N4. Fleck 2510SXT Water Softener Review

- **Slug:** `/blog/fleck-2510sxt-review/` · **Category:** Reviews · **Effort:** L
- **Primary keyword:** `fleck 2510sxt review`
- **Secondary keywords:** `fleck 2510sxt water softener`, `2510sxt flow rate`, `fleck 2510aiq`
- **Why:** it is the large-home pick (`B00F3CAHR6`, on 3 pages) and has no review. The 7000SXT that sizing pages used to recommend was unavailable, so the 2510 is the buyable step up from the 5600.
- **Outline:**
  - H2 What the 2510SXT Is (and the 2510AiQ Rename)
  - H2 Valve Flow vs Bed Flow (Pentair data sheet vs tank area)
  - H2 Programming the Numbers That Matter
  - H2 Which Tank Sizes Suit It
  - H2 Parts and Service
  - H2 Who Should Not Buy a 2510 System
- **Products:** Abundant Flow 80k Fleck 2510SXT `B00F3CAHR6` (R; the research notes the warranty terms are not stated on the listing). A second 2510 system is needed for a fair review and must be researched manually (U).
- **Unique angle:** a valve-limit vs bed-limit chart.
- **Links to:** `grain-capacity-vs-peak-flow-rate`, `water-softener-pressure-drop`, `how-a-water-softener-control-valve-works`
- **Feeders:** `grain-capacity-vs-peak-flow-rate` (2 → 3), `signs-a-water-softener-is-undersized` (→ 3 with Q11)

### N5. Fleck 5600SXT vs 2510SXT

- **Slug:** `/blog/fleck-5600sxt-vs-2510sxt/` · **Category:** Comparisons · **Effort:** M · **Write after N4.**
- **Primary keyword:** `fleck 5600sxt vs 2510sxt`
- **Secondary keyword:** `when do you need a 1 inch softener valve`
- **Why:** the real valve-size decision for a growing household.
- **Outline:**
  - H2 The Short Answer: Your Busiest Moment Decides
  - H2 Flow at the Same Pressure Drop
  - H2 Same Tank, Different Valve: What Changes
  - H2 Cost of Ownership (no prices; parts and service)
  - H2 Which to Choose (decision chart)
- **Products:** `B00YFOTWZG` (R) and `B00F3CAHR6` (R).
- **Links to:** `grain-capacity-vs-peak-flow-rate`, `water-softener-pressure-drop`, `low-water-pressure-after-water-softener`
- **Feeder:** `low-water-pressure-after-water-softener` (→ 2)
- **Do not cannibalize:** `fleck-5600sxt-vs-7000sxt`. That page is about the 7000. Add a plain-text note on it naming the 2510 comparison, with no link.

### N6. Kinetico vs Fleck 9100SXT Twin Tank

- **Slug:** `/blog/kinetico-vs-fleck-9100sxt/` · **Category:** Comparisons · **Effort:** L
- **Primary keyword:** `kinetico vs fleck 9100sxt`
- **Secondary keywords:** `kinetico alternative`, `twin tank water softener kinetico vs`, `non-electric vs electric twin tank`
- **Why:** turns a dealer-brand query (high budget) into an Amazon-buyable twin. Neither existing review mentions the other.
- **Outline:**
  - H2 The Short Answer
  - H2 Two Ways to Alternate Tanks: Water Meter Turbine vs Electronic Meter
  - H2 Capacity and Flow, Normalised
  - H2 What the Dealer Price Buys (from Kinetico's own documents and owner-reported quotes, dated and attributed; no Amazon prices)
  - H2 Power, Parts and Service
  - H2 Who Should Choose Each
- **Products:** AFW Fleck 9100SXT 48k twin `B000GE8T6M` (R), 32k twin `B000GE8T6C` (R). Kinetico is not sold on Amazon (plan rule 14), so it has no link.
- **Links to:** `single-tank-vs-twin-tank-water-softeners`, `electric-vs-non-electric-water-softeners`, `water-softener-service-contract-worth-it`
- **Feeder:** `single-tank-vs-twin-tank-water-softeners` (2 → 3)
- **Do not cannibalize:** `kinetico-water-softener-review`, `fleck-9100sxt-review`, `best-twin-tank-water-softeners`.

### N7. DuraWater Iron Blaster vs AFWFilters Iron Pro 2

- **Slug:** `/blog/durawater-iron-blaster-vs-afwfilters-iron-pro-2/` (47-character slug) · **Category:** Comparisons · **Effort:** M · **Write after N3.**
- **Primary keyword:** `iron blaster vs iron pro 2`
- **Secondary keyword:** `best water softener for iron well water combo unit`
- **Outline:**
  - H2 The Short Answer
  - H2 Resin: Fine Mesh Confirmed or Not
  - H2 Iron Ratings vs Extension Guidance
  - H2 Backwash Demand on a Weak Well
  - H2 Which to Choose
  - H2 When You Need an Iron Filter Instead
- **Products:** `B004LUJ6L4` (R), `B004LYGBWM` (R, **fine-mesh not confirmed: blocks the article until verified**).
- **Links to:** `iron-filter-before-water-softener`, `how-iron-changes-water-softener-sizing`, `well-pump-flow-and-backwashing`
- **Feeder:** `iron-filter-before-water-softener` (1 → 2)
- **Do not cannibalize:** `afwfilters-iron-pro-2-review`, `best-water-softener-for-well-water`.

### N8. Best Whole-House Water Pressure Booster Pumps for Softened Homes

- **Slug:** `/blog/best-water-pressure-booster-pumps/` · **Category:** Best Picks · **Effort:** L
- **Primary keyword:** `best whole house water pressure booster pump`
- **Secondary keyword:** `low water pressure after water softener fix`
- **Why:** the site has 3 informational pages on low pressure after a softener and no equipment answer when the supply itself is weak.
- **Outline:**
  - H2 First, Prove the Supply Is the Problem (gauge test, link out)
  - H2 How a Constant-Pressure Booster Works
  - H2 Sizing: GPM at Your Busiest Moment
  - H2 Quick Picks
  - H2 Where It Goes Relative to the Softener
  - H2 Buy None of These If…
- **Products:** **all U.** None appear in the research. Candidate brands to research by hand are Grundfos, Davey and DAB constant-pressure units. All must be at least $100.
- **Links to:** `low-water-pressure-after-water-softener`, `water-softener-pressure-requirements`, `well-pump-flow-and-backwashing`
- **Feeders:** those three pages (each stays at 3 or fewer).
- **Risk:** topical drift away from softeners. Keep it tied to softener installs.

### N9. Fleck 5800SXT vs 5600SXT

- **Slug:** `/blog/fleck-5800sxt-vs-5600sxt/` · **Category:** Comparisons · **Effort:** M
- **Primary keyword:** `fleck 5800sxt vs 5600sxt`
- **Outline:**
  - H2 The Short Answer
  - H2 What Pentair Changed
  - H2 Flow and Programming Differences
  - H2 Parts Compatibility
  - H2 Which to Buy
- **Products:** Premier Fleck 5800SXT 48k 10% `B01M2YU2VS` (R, but the research flagged 5800SXT 64k listings as unavailable, so availability is doubtful); `B00YFOTWZG` (R).
- **Feeder:** none with spare capacity found yet (the valve pages are full). Needs a natural feeder before it is worth writing.
- **Lower confidence.**

### N10. SoftPro Elite vs Aquasure Harmony (optional)

- **Slug:** `/blog/softpro-elite-vs-aquasure-harmony/` · **Category:** Comparisons · **Effort:** M
- **Primary keyword:** `softpro vs aquasure`
- **Products:** `B07KY5SPSJ` (R), `B07F175C2R` (R, with the identity check).
- **Risk:** it forms a triangle with N1 and N2, and could instead be a section inside them. **I recommend skipping it unless Search Console shows demand.**

**Not proposed, and why:**

| Idea | Reason |
|---|---|
| Best whole-house filter for well water (cartridge systems) | Same SERP as `best-whole-house-well-water-systems`. Better as an addition to that page |
| Salt, test kits, shower filters | Under the $100 plan floor |
| Brand pages for Whirlpool, GE (old), Pelican, Morton | Unavailable on 1 October 2026 |
| A 3-bathroom or 2-person softener page | Duplicates the family-of-4, 32k and apartment pages |

---

## Section 3: Internal linking map

**The existing hubs are enough.** Every planned hub exists as a page:
- **Informational hubs:**
  - H1 `problems-mistaken-for-hard-water`
  - H2 `how-to-test-water-hardness-at-home`
  - H3 `water-still-hard-after-installing-softener`
  - H4 `water-softener-not-using-salt`
  - H5 `water-softener-for-well-water`
  - H6 `how-to-size-a-water-softener`
  - H7 `salt-based-vs-salt-free-water-treatment`
  - H8 `where-to-install-a-water-softener`
  - H9 `water-softener-drain-line-requirements`
  - H10 `water-softener-installation-cost`
  - H11 `sodium-in-softened-water`
- **Commercial pillars:**
  - CH1 `best-water-softeners`
  - CH2 `best-water-softener-brands`
  - CH3 `dealer-vs-online-water-softener`
  - CH4 `water-softener-prices`
  - CH5 `best-iron-filters-for-well-water`
  - CH6 `best-water-softener-replacement-valves`

Because commercial pages may not link to each other (Linking Rule 1), a new commercial hub cannot route readers. Readers reach commercial pages only through informational feeders. I propose **no new hub pages.**

**New links proposed (all informational → commercial, cap 3):**

| Informational page | Commercial links now | Proposed additions | After |
|---|---|---|---|
| `low-water-pressure-after-water-softener` | 0 | Q11 → `best-water-softener-for-low-water-pressure`; N5; N8 | 3 |
| `standard-vs-chlorine-resistant-softener-resin` | 0 | Q11 → `best-water-softener-for-city-water`; N1 | 2 |
| `upflow-vs-downflow-regeneration` | 1 | N1 | 2 |
| `what-does-grain-capacity-mean` | 2 | N2 | 3 |
| `standard-vs-fine-mesh-resin` | 1 | N3 | 2 |
| `grain-capacity-vs-peak-flow-rate` | 2 | N4 | 3 |
| `signs-a-water-softener-is-undersized` | 1 | Q11 → `best-water-softeners-for-large-homes`; N4 | 3 |
| `single-tank-vs-twin-tank-water-softeners` | 2 | N6 | 3 |
| `iron-filter-before-water-softener` | 1 | N7 | 2 |
| `water-softener-pressure-requirements` | 1 | N8 | 2 |
| `well-pump-flow-and-backwashing` | 2 | N8 | 3 |

**Orphan fixes (informational → informational):** see Q12.

**Commercial → informational links** for each new article are listed in its entry above. All of those targets exist.

Every addition gets recorded in plan Appendix D (Q13).

---

## Section 4: Risks, assumptions and manual verification

### Decisions I need from you

1. **Price pages (audit C1 #9).** The 12 price and cost pages state undated "about $X" ranges for online equipment, with Amazon buttons under the same headings. Your rule says no product prices as fact. Options:
   - **A. Keep the ranges, made compliant.** Attribute each range to its non-Amazon source and date it ("brand-store and retailer prices researched 29 Sept to 2 Oct 2026"). Never put a figure in the same paragraph or table row as an Amazon button. Add "Amazon's price may differ; check it on Amazon" next to the buttons.
   - **B. Remove online equipment prices.** Keep only dealer quotes, labour and running costs, which are not Amazon product prices.
   - **C. Leave as is.** Not recommended.

   **I recommend A.** It keeps the pages useful and removes the implied-Amazon-price problem.
2. **Q10** (smart vs leak-detector overlap): act now, or wait for Search Console data.
3. **N8 and N9** need products or feeders that are not yet confirmed. Approve only if you are willing to supply or verify the ASINs.

### Assumptions made

- No traffic data exists, so commercial intent is the ranking proxy.
- The plan's Part 2 rules ($100 floor, no commercial → commercial links, feeder cap, refresh cycle) still stand. Your new rules override the plan where they conflict, so no prices are stated even though plan rule 4 mentions dated prices.
- New comparisons follow the plan rule of being written only after both products are reviewed.
- Amazon is not accessed by any tool (consistent with the earlier sessions). Live availability, price and seller are your manual check.
- Keyword targets are unvalidated hypotheses until checked against the live SERP when writing.
- The working tree was clean on `master` at `c1f2aea`. Phase 3 will branch `content-growth-2026-12-01` from it.

### Facts and ASINs you must verify by hand

| What | Why | Where used |
|---|---|---|
| ~~`B07F175C2R` is the **Harmony 48,000**~~ **Resolved 2026-12-01:** checked on Amazon, it is the 48k; research note corrected in batch 2 | — | 18 pages, plus N2 and N10 |
| `B0FWTXRMW6` (GE GXSH35W) and `B0GMYSW7MG` (EcoPure EPH130): live, correct model, at least $100 | Not in any research file. Highest-exposure unrecorded ASINs | 11 and 10 pages |
| `B000GC2LL8`, `B00RY944U2`, `B07M7B5G9M`, `B0855MSHTH`, `B0DFHT2BV2`, `B0CLHP2LRC`, `B0FHTNW69T`, `B0FWTY3PT8` | Not in any research file | 1 or 2 pages each |
| The 11 ASINs in `affiliate-verify-asins.md` | Called unavailable on 1–2 October 2026; links kept with neutral wording | 10 pages |
| `B000R8UN34` (WaterBoss 22k model), `B07WBWLB3K` (Oceanic AIO identity), `B07ZWKGMSM` (AFW sulfur unit), `B07T8K6HSP` (9100SXT seller) | Articles say the identity is unconfirmed | Several best-ofs |
| `B00F3CAHR6` warranty terms, plus a second 2510SXT system | Warranty not stated on the listing; a fair review needs two systems | N4, N5 |
| `B004LYGBWM` Iron Blaster: is the resin fine mesh? | Research marks it unconfirmed. **Blocks N7** | N3, N7 |
| `B01M2YU2VS` Fleck 5800SXT: live? | 5800SXT 64k listings were unavailable | N9 |
| Booster pump products (Grundfos, Davey or DAB) and their ASINs | None researched. **Blocks N8** | N8 |
| DuraWater warranty and resin specs, Kinetico specs, Pentair 2510 data sheet | To be quoted from the makers' own documents at writing time | N3, N4, N6 |
| Every picked product still at least $100 on Amazon | Plan rule 12 | All new pages |

### Other risks

- **Concentration:** three products account for 57 page placements. If SoftPro Elite, Harmony 48k or AFW 48k goes unavailable, many buttons go dead together. N1 and N2 add to that exposure.
- **Images:** the Pexels API key is gone (per the writer prompt). New articles need photo IDs found by hand and checked for 200 responses, unique across the site.
- **Diagrams:** each new article needs at least one SVG, checked with `npm run check:diagrams` and viewed, which adds time to every L item.
- **Q5 and Q6:** in-page anchors depend on heading IDs. If a heading is renamed later, the anchor breaks silently. I will verify them in the built HTML.

---

**Next step: tell me which items to execute** (for example "Q1–Q4, Q7, N1, N3", plus your choice of A, B or C for the price pages). Until then nothing is changed.
