# Page Improvement Plan: existing pages with demand that rank or click poorly

**Progress: 9 of 15 done (6 open).**

*Update the Progress line every time you tick a box. `npm run plan:status` checks it, together with the master plan.*

Created 2026-12-04. This is a proposal: nothing on the site has been edited yet. It is the "improve that page" half of the master plan's *Dropped/merged* list (topics where an existing page already answers the intent but GSC shows it ranking poorly), plus the weakest pages in the GSC Pages sheet. It does not replace `master-article-plan.md`, which is for new articles only.

## How to use this file

- **IDs are permanent.** `P001`, `P002` … never change and are never reused. Removing an item means marking it `[~]` with the reason, not renumbering.
- **Work in order, one batch at a time.** Batches of 5 are sorted by expected value, highest first.
- **One line per page:** `- [ ] ID | slug | one-line diagnosis | batch`. Under it, indented: GSC numbers, what is missing, the change list, Amazon buttons and risk.
- **One commit per page.** Tick the line in that commit or the one straight after: `[ ]` → `[x]` and append `done <commit hash> <YYYY-MM-DD>`, then update the Progress line.
- **Every edit still follows CLAUDE.md:** primary sources only, SVG diagrams where a reader needs one, FAQs in frontmatter only, no price, rating, stock or availability claims, nothing sent to Amazon, and commercial pages never link to commercial pages.
- **Re-measure before and after.** Note the page's GSC row (last 28 days) in the commit message so the change can be judged 6 to 8 weeks later.

### Status legend

| Mark | Meaning |
|---|---|
| `[ ]` | Open, ready to work on |
| `[x]` | Changes published; the line ends with `done <hash> <date>` |
| `[~]` | On hold: do not start until the blocker in its line is cleared |

### Evidence and its limits

- **Source:** `__content_+_seo/research/gsc/gsc-performance-2026-12-01.xlsx`, Web, last 6 months, Pages and Queries sheets.
- **Selection:** the 13 pages named in the master plan's *Dropped/merged* list, plus every page with 300+ impressions at position 8 to 30, or with CTR under a third of the median for its position band. Band medians across pages with 100+ impressions: position 5–8 1.08%, 8–12 0.80%, 12–20 0.70%, 20–30 0.60%.
- **Query → page mapping is inferred.** The export has no page-by-query breakdown, so the queries under each page are the ones whose wording matches its topic. Confirm the mapping in Search Console (Performance → filter by page → Queries) before rewriting a title around a query. This applies most to P013, where the page that ranks for the query is not known.
- **The Queries sheet is capped at 1,000 rows**, so low-volume long-tail queries are missing.

## Batch 1 (highest expected value)

- [x] P001 | where-can-a-water-softener-drain | Ranks 8.7 on 2,354 impressions but never uses the searchers' words "discharge", "backwash" or "options", and leaves "do I need a drain at all" and "on the lawn" to pages it does not link to | 1 | done 01d5f73 2026-12-04
  - **GSC:** 2,354 impressions, 33 clicks, CTR 1.40%, position 8.67. Queries (inferred): "where to discharge water softener backwash" 86 / pos 20.9; "water softener drain options" 45 / 20.4; "water softener drain" 41 / 14.9; "do water softeners need a drain" 36 / 20.4; "water softener discharge on lawn" 23 / 19.0; "water softener discharge options" 23 / 29.8; "where to drain water softener" 20 / 9.4. The *Dropped/merged* row "Softener discharge options and lawn discharge" points here.
  - **Missing vs intent:** title, H1, H2s and first paragraph all say "drain"; "discharge" and "backwash" appear in none of them. No H2 answers whether a softener needs a drain at all, and none covers the lawn. `can-you-reuse-water-softener-discharge` answers the lawn question but has **0 inbound links** on the site. Featured image is a stock photo.
  - **Edits:**
    - seoTitle → "Where Can a Water Softener Drain? 7 Discharge Options Ranked" (60 chars). Keep the H1.
    - Meta → mention "backwash discharge" and the sump pit and lawn answers, 155 chars or fewer.
    - Opening answer: add one sentence naming regeneration/backwash discharge so the first paragraph matches the query wording.
    - New H2 "Can Softener Discharge Go on the Lawn?": two short paragraphs from the reuse page's existing chloride figures, linking to it.
    - New FAQ "Does a water softener need a drain?" → answer points to `water-softener-with-no-drain-or-outlet`.
    - Diagram: replace the featured photo with an SVG of the 7 destinations grouped accepted / restricted / often prohibited (the body SVG stays).
    - Links in: add a link to this page from `can-you-reuse-water-softener-discharge`, and links to the reuse page from this page and from `where-water-softener-regeneration-waste-goes`.
    - Sources: keep MN Health and EPA; add one more state rule only if the text is read and quoted.
  - **Amazon buttons:** none. No verified product fits a drain-location question.
  - **Risk:** legality differs by state and county. Only state rules that have been read may be named; everything else stays "check your local code".

- [x] P002 | water-softener-ran-out-of-salt | Position 10.3 on 1,596 impressions; strong procedure, but nothing on the common "tank full of water after running out" case, no diagram, and only 3 pages link to it | 1 | done 2be2ad9 2026-12-04
  - **GSC:** 1,596 impressions, 14 clicks, CTR 0.88%, position 10.26. Query seen: "water softener ran out of salt and filled with water" 4 / pos 2.5 (the sheet's row cap hides most of this page's long tail).
  - **Missing vs intent:** the H1 ("How to Restart a Softener After Running Out of Salt") and seoTitle differ in wording, which is fine, but no H2 or FAQ covers high water in the brine tank after a refill, the most common follow-up. The 5-step recovery is text only. Inbound links: 3.
  - **Edits:**
    - seoTitle: keep. Meta: add "what to do if the tank is full of water" if the new section is added.
    - New H2 "If the Brine Tank Is Full of Water After You Refill": what the Pentair and Clack manuals already cited say about normal brine-tank water level, and when high water is a separate fault (link to `brine-tank-full-of-water-or-overflowing`).
    - New FAQ for the same question.
    - Diagram: SVG timeline of the recovery (refill → wait 2 h → manual regeneration → test next morning → optional second cycle → flush heater) to replace or follow the featured photo.
    - Links in: from `water-softener-not-using-salt`, `how-much-salt-in-a-brine-tank`, `water-softener-salt-bridge`, `hardness-returns-before-regeneration`, each in an existing sentence.
  - **Amazon buttons:** none. Salt is not a verified ASIN on the site.
  - **Risk:** the normal brine-tank water level differs by valve (dry vs wet brine tank designs). State only what the cited manuals say.

- [x] P003 | how-to-sanitize-a-water-softener | Searchers say "disinfect" and "bleach in the brine tank"; the page ranks 38–60 for those words because neither appears in its title, H2s or opening | 1 | done 3751670 2026-12-04
  - **GSC:** 1,370 impressions, 21 clicks, CTR 1.53%, position 12.52. Queries (inferred): "disinfect water softener" 51 / pos 56.4; "sanitize water softener" 47 / 38.8; "adding bleach to water softener brine tank" 47 / 41.5; "how to disinfect water softener" 39 / 59.9; "how to sanitize a water softener" 9 / 17.7. The *Dropped/merged* row "Disinfect or sanitize a softener" points here.
  - **Missing vs intent:** "disinfect" appears only as "disinfection/disinfected" in body text. The page says the dose goes into the brine well, not the brine tank, but no heading answers "can I add bleach to the brine tank" directly. The brine-tank cleaning queries belong to `how-to-clean-a-water-softener-brine-tank`; keep the two pages separate and cross-linked rather than competing.
  - **Edits:**
    - Title/H1 → "How to Sanitize or Disinfect a Water Softener"; seoTitle → "How to Disinfect a Water Softener: Bleach Dose and 7 Steps" (58 chars).
    - Opening answer: use "sanitize (disinfect)" once.
    - New H2 "Can You Add Bleach to the Brine Tank?": answer from the manuals already cited (brine well, measured dose, never onto the salt), linking to the brine-tank cleaning page for the full clean.
    - FAQ: rephrase "Where do you pour bleach…" to "Can I put bleach in my water softener brine tank?"
    - Links: make sure `how-to-clean-a-water-softener-brine-tank` links here and this page links there.
    - Sources: add one more manufacturer manual that states a dose (Clack or Fleck), only if its figure is read and quoted.
  - **Amazon buttons:** none. No verified product fits.
  - **Risk:** doses differ between manuals and bleach strengths (5.25% vs 6–8.25%). Any new figure must be quoted with its strength; do not convert doses without stating the arithmetic.

- [x] P004 | culligan-water-softener-review | The site's largest impression pool (10,047) at position 10.6 with 3 clicks; brand searchers want models, cost and how to get a quote, and the page is linked from only one other page | 1 | done 8286a13 2026-12-04
  - **GSC:** 10,047 impressions, 3 clicks, CTR 0.03%, position 10.63. Queries (inferred): "culligan water softener" 6,978 / pos 9.4; "culligan water softeners" 1,058 / 10.6; "water softener culligan" 369 / 9.2; "culligan soft water" 344 / 11.8; "culligan water softener prices" 83 / 16.2.
  - **Missing vs intent:** most of these searches are navigational (people looking for Culligan itself), so CTR will stay low; the realistic target is the review and price share of them. The title leads with "Review", the first paragraph is about the franchise model, and the lineup is the third H2. Sources are culligan.com only. Inbound links: 1 (`renting-vs-buying-a-water-softener`).
  - **Edits:**
    - seoTitle → "Culligan Water Softener: Models, Warranty and Costs Reviewed" (60 chars); meta to name the lineup and the dealer-quote reality.
    - Move "The Current Lineup" up to second H2, so models appear above the fold.
    - Opening answer: one sentence naming the current models before the franchise point.
    - FAQ: add "What Culligan water softener models are there?"
    - Sources: add the Culligan spec sheet or owner's guide PDFs for each model named (not just the home page).
    - Links in (info pages only, as commercial pages never link to commercial pages): `how-to-read-a-water-softener-warranty`, `water-softener-service-contract-worth-it`, `water-softener-salt-efficiency`.
  - **Amazon buttons:** keep the existing "Culligan Alternatives on Amazon" picks; add none.
  - **Risk:** the lineup and warranty vary by franchise and change often. Every model named must appear on a current Culligan document; no dealer prices unless sourced and dated. Overlaps `culligan-water-softener-cost` and `culligan-water-softener-rental-cost`; keep price detail there, not here.

- [x] P005 | water-softener-before-or-after-water-heater | Position 6.3 but CTR 0.23% against a 1.08% norm: the seoTitle gives the whole answer ("Before") in the search result, so nobody clicks | 1 | done 519c09a 2026-12-04
  - **GSC:** 879 impressions, 2 clicks, CTR 0.23%, position 6.31. Query: "water softener before or after water heater" 7 / pos 7.4.
  - **Missing vs intent:** nothing in the content. The problem is the snippet: "Water Softener Before or After the Water Heater? Before" answers the question in the title.
  - **Edits:**
    - seoTitle → "Water Softener Before or After the Heater? Check the Lines" (58 chars) so the title promises the branch-line check, which is the page's real value.
    - Meta → lead with the diagnostic ("hot water hard, cold soft? here is how to check which side your heater is on").
    - Featured image: replace the photo with an SVG of the cold main, softener, heater and the cold lines that may branch off first.
    - Links in: add from `hot-water-hard-cold-water-soft` and `water-softener-and-storage-water-heater` if not already there.
  - **Amazon buttons:** none.
  - **Risk:** low. Content claims are unchanged; only title, meta and image move.

## Batch 2

- [x] P006 | whirlpool-water-softener-review | Position 10.5 on 1,643 impressions; the page answers "who makes it" well but its H1 is 99 characters, no section answers "are they any good", and it has one inbound link | 2 | done 4d6380f 2026-12-04
  - **GSC:** 1,643 impressions, 14 clicks, CTR 0.85%, position 10.46. Queries (inferred): "whirlpool water softener" 324 / pos 17.1; "whirlpool water softener reviews" 53 / 11.1; "are whirlpool water softeners any good" 20 / 8.5; "who makes whirlpool water softeners" 13 / 8.4.
  - **Missing vs intent:** the H1 is 99 characters. No H2 answers "are they any good" in those words. Inbound links: 1.
  - **Edits:**
    - Shorten the H1 to "Whirlpool Water Softener Review: Who Makes It and What It Covers".
    - New H2 "Are Whirlpool Water Softeners Any Good?": a direct verdict drawn from the existing warranty, NSF and parts sections.
    - Links in (info pages): `how-long-does-a-water-softener-last` (exists), plus `advertised-vs-usable-softener-capacity` and `how-to-read-a-water-softener-warranty`.
  - **Amazon buttons:** B0FWTXRMW6 (GE GXSH35W) and B0GMYSW7MG (EcoPure EPH130) were matched by the owner on 2026-12-04 (`asin-verification-checklist.md`, rows 1–2): keep all four buttons, but state no manufacturer or warranty detail for those two from their listings.
  - **Risk:** the warranty and lineup come from whirlpoolwatersolutions.com documents; re-read them before quoting.

- [x] P007 | kinetico-water-softener-review | Position 21.7 on 3,076 impressions: off page one for "kinetico water softener" and "reviews", and its prices rest on a single dealer site | 2 | done 7bd951b 2026-12-04
  - **GSC:** 3,076 impressions, 9 clicks, CTR 0.29%, position 21.73. Queries (inferred): "kinetico water softener" 699 / pos 18.2; "kinetico water softeners" 167 / 24.5; "are kinetico systems worth it?" 77 / 31.4; "kinetico water softener reviews" 71 / 23.9; "kinetico water softener review" 63 / 17.6.
  - **Missing vs intent:** the title is framed as a cost model; the "is it worth it" question is answered only inside the cost section. Sources: kinetico.com and one dealer (watercenterplaza.com). Inbound links: 3.
  - **Edits:**
    - seoTitle → "Kinetico Water Softener Review: Is It Worth the Price?" (54 chars).
    - Opening answer: state the verdict in the first two sentences.
    - Rename "When a Kinetico Is Worth the Premium Anyway" to "Is a Kinetico Worth It?" and move it up.
    - Sources: add Kinetico's own Premier and Signature spec sheets and warranty PDF.
    - Diagram: SVG of the twin-tank, water-powered regeneration (one tank in service, one regenerating).
    - Links in: `electric-vs-non-electric-water-softeners` and `single-tank-vs-twin-tank-water-softeners` already link; `kinetico-water-softener-troubleshooting` also links already; add one from `water-softener-for-well-water` only if a sentence there fits.
  - **Amazon buttons:** keep the existing alternatives; add none.
  - **Risk:** installed prices from one dealer are not national prices. Either source a second price or present the figure as one dealer's quote, dated.

- [x] P008 | ecowater-water-softener-review | Position 25.4 on 2,290 impressions; most impressions are for "EcoWater refiner", which the page never covers, and its only source is a staging-site URL | 2 | done f4d35cd 2026-12-04
  - **GSC:** 2,290 impressions, 13 clicks, CTR 0.57%, position 25.44. Queries (inferred): "ecowater water refiner" 284 / pos 65.0; "ecowater water refining system" 251 / 52.0; "ecowater water softener" 121 / 21.9; "ecowater systems water refiner" 74 / 34.0.
  - **Missing vs intent:** "refiner" is absent from title, H2s and FAQ. Every source link points to `newstaging.ecowater.com`, a staging host. The same host is linked from 4 other pages (`water-refiner-vs-water-softener`, `culligan-vs-ecowater`, `ecowater-water-softener-cost`, `kinetico-vs-ecowater`).
  - **Edits:**
    - Staging links: checked 2026-12-04. No public ecowater.com copy of the six sheets exists any more, so the staging links stay; byte-identical Internet Archive fallbacks are listed in `research/audits/staging-links-2026-12-04.md`. Swap them only if a link dies or EcoWater republishes.
    - New H2 "EcoWater Refiner vs EcoWater Softener": what EcoWater's own documents say a "refiner" adds, linking to `water-refiner-vs-water-softener` (info page) for the general answer.
    - seoTitle → "EcoWater Water Softener and Refiner Review: Each Tier" (53 chars).
    - FAQ: "What is an EcoWater water refiner?"
  - **Amazon buttons:** keep the existing three; add none. B0GMYSW7MG is one of them; it was matched on 2026-12-04, but its manufacturer and warranty details stay off the page (see P006).
  - **Risk:** if the production pages differ from the staging copies, any spec quoted from staging must be re-checked or removed.

- [x] P009 | best-budget-water-softeners | Position 16.4 on 1,135 impressions; searchers say "affordable" and "cheap", the page says neither, and it ranks 55–60 for "affordable water softener" | 2 | done 09705f9 2026-12-04
  - **GSC:** 1,135 impressions, 3 clicks, CTR 0.26%, position 16.39. Queries (inferred): "affordable top water refiners" 172 / pos 4.3; "affordable water softeners" 33 / 60.5; "affordable water softener" 27 / 55.6; "best budget water softener" 26 / 8.4; "cheapest water softener" 13 / 13.4.
  - **Missing vs intent:** "affordable" does not appear on the page. Inbound links: 2.
  - **Edits:**
    - seoTitle → "4 Best Budget Water Softeners: Affordable to Buy and Own" (56 chars); use "affordable" once in the meta and opening.
    - FAQ: "What is the most affordable water softener that lasts?", answered from the 10-year table.
    - Links in (info pages): `annual-water-softener-maintenance-cost` and `total-cost-of-owning-a-water-softener` already link; add `how-to-size-a-water-softener`.
  - **Amazon buttons:** keep the existing four; add none.
  - **Risk:** the page's costs are ownership estimates (salt, water, power, illustrative install, parts from the brand's store), not Amazon prices; keep them labelled as estimates and never add a purchase price.

- [ ] P010 | how-to-test-water-hardness-at-home | A hub with 40 inbound links ranks at position 64.7: the page is thin (1,367 words, one stock photo) next to three sibling testing pages that cover parts of it in more depth | 2 | partially done bbc3447 2026-12-04, pending indexing check
  - **Status 2026-12-04: partially done, pending indexing check.** Done in bbc3447: seoTitle and meta, one link from each method section to its deeper sibling, and a link back from `how-to-test-well-water-hardness`. Not done: the decision and hardness-scale SVGs, the gpg ↔ mg/L table and the "Testing Without a Kit" section. Do those, then tick this item, only after the owner confirms in Search Console (URL Inspection) that the page is indexed and canonical.
  - **GSC:** 315 impressions, 1 click, CTR 0.32%, position 64.71. Query: "hard water testing" 20 / pos 78.7. The *Dropped/merged* row "Hard water testing" points here.
  - **Missing vs intent:** the siblings `hardness-test-strips-vs-drop-test-kits`, `home-water-test-vs-lab-test` and `how-to-test-well-water-hardness` each go deeper on one method, so this hub reads as a summary of them. No diagram, no gpg/ppm conversion, no no-kit (soap) test section despite an FAQ asking for one.
  - **Edits:**
    - First confirm the page is indexed and canonical (Search Console → URL Inspection); position 64 with 40 inbound links can be an indexing problem rather than content.
    - Add a decision SVG: which test to use (city or well, need a number or a yes/no, precision needed).
    - Add a gpg ↔ mg/L conversion table and a "what your number means" scale SVG, sourced from USGS.
    - New H2 "Testing Without a Kit": the soap test with its limits, sourced.
    - Each method section ends with one link to its deeper sibling, so the hub routes rather than competes.
  - **Amazon buttons:** none. No hardness test kit is a verified ASIN; add "hardness test strips / titration kit" to ASIN research.
  - **Risk:** the soap test is imprecise; describe it only as a yes/no check and cite an extension source.

## Batch 3

- [ ] P011 | does-soft-water-damage-or-protect-pipes | Position 6.8 for "does soft water help prevent pipe corrosion?" with 0 clicks: the title answers "damage", the query asks "prevent" | 3
  - **GSC:** 210 impressions, 0 clicks, position 6.78. Queries (inferred): "does soft water help prevent pipe corrosion?" 113 / pos 7.1; "…recommendations" 9 / 7.6. The *Dropped/merged* row "Does soft water prevent pipe corrosion" points here.
  - **Missing vs intent:** the page shows softening neither causes nor prevents corrosion, but only frames it as "damage".
  - **Edits:**
    - seoTitle → "Does Soft Water Prevent or Cause Pipe Corrosion? 3 Studies" (58 chars); meta to match.
    - Opening answer: add one sentence that answers "prevent" directly (softening stops new scale; it does not prevent corrosion, which pH and pipe material decide), from the existing sources.
    - FAQ: "Does a water softener prevent pipe corrosion?"
  - **Amazon buttons:** none.
  - **Risk:** low; claims already sourced (EPA, WQA, Penn State).

- [ ] P012 | water-softener-salt-efficiency | The query "which water softener systems have the lowest salt consumption?" shows at position 3.1 with 0 clicks, and no page answers "which systems" | 3
  - **GSC:** this page: 5 impressions. Query: "which water softener systems have the lowest salt consumption?" 132 / pos 3.06 (which page ranks is not in the export). The *Dropped/merged* row "Softener with the lowest salt use" points here and to `optimize-softener-for-salt-and-water-efficiency` (22 impressions, position 10.9).
  - **Missing vs intent:** the page explains the 3,350 grains-per-pound threshold but never says which kinds of softener use the least salt.
  - **Edits:**
    - New H2 "Which Softeners Use the Least Salt?": by design, not brand: metered (demand) regeneration, proportional brining, upflow regeneration, and units listed as efficiency-rated under NSF/ANSI 44. Link to `proportional-brining-vs-fixed-salt-dosing`, `upflow-vs-downflow-regeneration` and `optimize-softener-for-salt-and-water-efficiency`.
    - FAQ: "Which water softener uses the least salt?"
    - Diagram: SVG showing efficiency falling as salt dose rises (from the Pentair figures already cited).
  - **Amazon buttons:** none unless a money page on the site states an NSF/ANSI 44 efficiency rating for a verified ASIN; none found while writing this plan.
  - **Risk:** the page that ranks for the query is unknown; confirm in Search Console first. If another page ranks, put the section there instead and edit this line.

- [ ] P013 | water-softener-alternatives | 887 impressions and 0 clicks: impressions come from "<brand> alternatives" queries the page does not address, while "water softener alternative" itself ranks 66 | 3
  - **GSC:** 887 impressions, 0 clicks, position 11.53. Queries (inferred): "water estore alternatives" 70 / pos 8.5; "ultra soft water softeners alternatives" 44 / 4.8; "aquasure harmony series alternatives" 36 / 5.3; "softenergeeks alternatives" 36 / 5.8; "water softener alternative" 38 / 66.2.
  - **Missing vs intent:** most brand-alternative queries are UK retailers (out of market, per *Dropped/merged*). The generic query needs a page about not buying a salt softener, which this page is, but it ranks 66.
  - **Edits:**
    - seoTitle → "Water Softener Alternatives: 7 Options and What Each Fixes" (58 chars).
    - Opening answer: lead with the direct answer for the generic query (which alternative fits which symptom) before the matrix.
    - Links in (info pages): add from `salt-based-vs-salt-free-water-treatment` and `do-you-need-a-whole-house-water-softener` (already links) and `water-softener-myths-corrected`.
    - Do not chase the UK brand queries.
  - **Amazon buttons:** keep the existing five; add none.
  - **Risk:** low; expected value is limited because much of the impression pool is out of market.

- [ ] P014 | single-tank-vs-twin-tank-water-softeners | Position 37 despite 14 inbound links; the "two-piece" and "cabinet" searchers it should catch are answered in one short H2 with no title mention | 3
  - **GSC:** 140 impressions, 0 clicks, position 37.23. Queries (inferred): "two-piece water softeners" 58 / pos 49.5; "cabinet style water softener" 23 / 14.4. The *Dropped/merged* row "Cabinet vs two-piece softener" points here and to `how-much-space-does-a-water-softener-need` (810 impressions, position 5.7, healthy).
  - **Missing vs intent:** `best-twin-tank-water-softeners` probably outranks it for the twin-tank queries; the cabinet section is a short H2 late in the page.
  - **Edits:**
    - Expand "Cabinet vs Two-Piece" into a full section with an SVG comparing the footprints, and add "cabinet" to the meta.
    - FAQ: "What is a two-piece water softener?"
    - Link to `best-cabinet-water-softeners` as one of the 3 guide links.
  - **Amazon buttons:** at most one, only with a twin-tank ASIN already on `best-twin-tank-water-softeners` (e.g. B000GE8T6M) and only with facts that page states. Otherwise none.
  - **Risk:** footprint dimensions must come from the product pages the site already cites, not estimates.

- [ ] P015 | hard-water-and-refrigerator-ice-makers | Position 10.7, 0 clicks; the one query with volume asks for a fridge filter for hard water, and no heading answers whether fridge filters remove hardness | 3
  - **GSC:** 76 impressions, 0 clicks, position 10.72. Query: "best water filter for fridge in hard water area" 49 / pos 29.2. The *Dropped/merged* row "Fridge water filter in a hard water area" points here.
  - **Missing vs intent:** "filter" appears 18 times but there is no H2 on choosing one, or on whether one helps with hardness.
  - **Edits:**
    - New H2 "Do Refrigerator Water Filters Remove Hardness?": what NSF/ANSI 42 and 53 certify (taste, chlorine, particulates, named contaminants), and that hardness is not one of the claims, from nsf.org (already cited).
    - FAQ: "What fridge water filter is best for hard water?"
    - Link in from `humidifier-white-dust` already exists; add from `problems-mistaken-for-hard-water`.
  - **Amazon buttons:** none. No refrigerator filter is a verified ASIN; add one to ASIN research.
  - **Risk:** say only what the NSF standards cover; no claim that a specific filter reduces scale.

## Not included, considered next

Pages that met the GSC thresholds but rank lower on expected value or overlap an item above: `how-long-does-water-softener-regeneration-take` (763 impressions, position 13.4, CTR 0.39%), `how-to-manually-regenerate-a-water-softener` (752, 9.1, 0.40%), `water-softener-vacation-mode` (620, 7.3, 0.32%), `low-water-pressure-after-water-softener` (527, 8.7, 0.19%), `water-softener-keeps-losing-settings` (522, 6.4, 0.19%), `water-still-hard-after-installing-softener` (330, 7.0, 0 clicks), and the brand reviews ranking 12–30 (`rainsoft`, `morton`, `rheem`, `pelican`, `aquasana`, `springwell`, `hague-watermax`). Add them here with new IDs when a batch frees up.
