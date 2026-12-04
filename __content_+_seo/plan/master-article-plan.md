# Master Article Plan: informational and troubleshooting articles

**Progress: 28 of 28 done (0 open). On hold: 12. Dropped/merged: 34.**

*Update the Progress line every time you tick a box. `npm run plan:status` checks that it matches the list.*

Created 2026-12-02. This is the single queue for new informational and troubleshooting articles. It sits alongside the content plan (`whole-house-water-softener-troubleshooting-first-plan.md`, all 372 items published) and does not replace it. The commercial items N1–N10 in `content-growth-plan.md` are separate and are not repeated here.

## How to use this file

- **IDs are permanent.** `001`, `002` … never change and are never reused. Removing an item means moving it to *On hold* or *Dropped/merged* with its ID, not renumbering.
- **Write in order.** Take the next 10 open items in the order listed. The batches are sorted by expected value, highest first.
- **One line per article:** `- [ ] ID | slug | working title | cluster | evidence | verified ASINs | flags`. Under each line, indented, come the search intent, the links to and from existing pages, and the primary sources to use.
- **Done looks like:** `- [x] ID | slug | … | done <commit hash> <YYYY-MM-DD>`.

### Status legend

| Mark | Meaning |
|---|---|
| `[ ]` | Open, ready to write |
| `[x]` | Published; the line ends with `done <hash> <date>` |
| `[~]` | On hold: do not write until the blocker in its line is cleared |

| Flag | Meaning |
|---|---|
| `EVID` | Direct GSC query evidence (impressions / average position) |
| `CLUSTER` | No direct query, but the nearest existing pages show demand |
| `NOEVID` | No GSC evidence. Kept because the intent is distinct and owner-relevant; lowest priority |
| `ASIN-OK` | Verified ASINs listed may be used, max 2 buttons |
| `NEEDS-ASIN` | Would be better with a product that is not verified; see the Verification list |
| `HEALTH` | Health-adjacent; on hold |

### Daily workflow

1. Run `npm run plan:status`. It must pass before you start.
2. Write the next 10 open items in order, one commit per article.
3. In that commit or the one right after it, tick the item: `[ ]` becomes `[x]`, append `done <hash> <date>`, and update the Progress line.
4. At the end of the day run `npm run plan:status`, `npm test`, `npm run build` (which also runs `check:affiliate`) and `npm run check:diagrams` on every new SVG.
5. Never write an article whose slug is not in this file. Add it first, after checking it against the published pages and the *Dropped/merged* list.

### Rules for every article in this plan

- **Facts.** From primary sources only: manufacturer manuals and spec sheets, EPA, CDC, USGS, state health departments, university extension, NSF, WQA, code texts. Or from site pages that already cite such a source. No invented numbers.
- **No claims about Amazon listings.** No price, rating, stock or availability claims.
- **Amazon buttons.** Only ASINs already linked on the site and recorded in the product dossier (`research/asin/2026-09-29-amazon-high-ticket-products/`), never one still pending on `research/asin/asin-verification-checklist.md`. Max 2 buttons per informational page, placed where the reader needs the product, with the facts already on the site for that ASIN. The buttons are part of the experiment recorded in `amazon-buttons-on-informational-pages-experiment.md`. Each new page that gets buttons must be added to that note.
- **Guide links.** Up to 3 links to commercial guide pages, as in CLAUDE.md and the content plan's Linking Rules. Commercial pages never link to commercial pages.
- **Images.** Every article has a featured image: a unique Pexels photo that literally shows the subject, or, if none exists, a diagram-style featured SVG in `public/diagrams/`. Diagrams follow `prompts/diagram-guidelines.md`, and `check:diagrams` must pass.
- **Structure.** Follow CLAUDE.md, `prompts/seo-constraints.md` and `prompts/prompt-with-post-outline.md`. FAQs go in frontmatter only. Answer the question in the first paragraph. No two articles share a section structure.
- **Registration.** Add the article to its hub page's series list or table, add reciprocal links from 2–4 existing pages, and tick the item here.

---

## Day 0 — already written (2026-12-01)

- [x] 001 | florida-well-water-treatment | Florida Well Water Treatment: Sulfur, Iron and Hardness, in the Right Order | Well water | EVID: "best iron filter for well water kissimmee fl" 351/44.1 | B0C93PNSS1, B075ZFYTNH | ASIN-OK | done dad0564 2026-12-01
- [x] 002 | rusty-water-after-installing-water-softener | Rusty or Orange Water Right After Installing a Water Softener | Troubleshooting | EVID: "why water might turn rusty after a new softener installation" 67/7.3 | B004FVZHLC | ASIN-OK | done 8f66998 2026-12-01
- [x] 003 | water-softener-settings-calculator | Water Softener Settings Calculator | Installation & settings | EVID: "water softener settings calculator" 11/9.1 + 11/9.8 | none | NEEDS-ASIN (hardness test kit) | done 991cb4d 2026-12-01
- [x] 004 | portable-water-softener-in-an-apartment | Using a Portable Water Softener in an Apartment | Renters | EVID: "hard water softener for apartments" 350/45.5 | B00KVPNVJ6, B00KVPNURO | ASIN-OK | done 253f2ae 2026-12-01
- [x] 005 | how-to-test-well-water-ph | How to Test Well Water pH at Home | Well water | EVID: "ph neutralizer for well water" 272/72.0 | B005SR0P6E | ASIN-OK, NEEDS-ASIN (pH meter) | done beed1cc 2026-12-01
- [x] 006 | water-softener-tripping-breaker-or-gfci | Water Softener Tripping a Breaker or GFCI | Troubleshooting | EVID: "why does my pentair water softener keep knocking breaker" 10/10.0 | none | NEEDS-ASIN (GFCI tester) | done 1b43d45 2026-12-01
- [x] 007 | brine-tank-smells | Why a Brine Tank Smells | Troubleshooting | CLUSTER: sanitize/bleach queries about 94/39–42 | B07F9XKKS7 | ASIN-OK | done 7e446a1 2026-12-01
- [x] 008 | hard-water-scale-remover-by-surface | Removing Hard Water Scale Without Damaging the Surface | Home | CLUSTER: hard-water-ring-in-toilet 563/8.1 | B00KVPNURO | ASIN-OK | done 8a29a86 2026-12-01

---

## Day 1

- [x] 009 | water-refiner-vs-water-softener | Water Refiner vs Water Softener: What a Refiner Adds | Well & treatment | EVID: "ecowater water refiner" 284/65.0; "ecowater water refining system" 251/52.0; "affordable top water refiners" 172/4.3; "ecowater systems water refiner" 74/34.0; "best value water refiners for homes" 17/2.1 | B088DMT777 (AFWFilters Fleck 5600SXT 48k + backwashing carbon), B0794RLQVC (Oceanic 64k Fleck + upflow carbon) | ASIN-OK | done 7dfd943 2026-12-03
  - Intent: what a "refiner" is (softener plus carbon or filtration stage), and whether a household needs one or a softener alone. No page on the site uses the word.
  - Links to: carbon-filter-and-water-softener-together, how-chloramine-affects-a-water-softener, chlorine-taste-after-water-softener; guides: ecowater-water-softener-review, best-water-softener-and-filter-combos. From: ecowater-water-softener-review (commercial → informational is allowed), carbon-filter-before-water-softener, salt-based-vs-salt-free-water-treatment.
  - Sources: EcoWater refiner spec sheets (already cited on ecowater-water-softener-review); NSF/ANSI 42 and 44 scope pages.
- [x] 010 | sand-and-sediment-in-well-water | Sand and Sediment in Well Water: Causes and Fixes | Well water | EVID: "sediment filtering columns" 115/62.4; "well water sediment filtration" 58/76.8; "well water sediment filter" 33/65.7; "best sediment filter for well water" 32/39.1 | B07XLP2T2Y (iSpring WSP50ARB), B0CL9Q42LV (WECO SEDFLUSH), B01M66T6P3 (Digital Filter-Ag 20) | ASIN-OK | done 744f8a3 2026-12-03
  - Intent: why a well delivers sand, silt or grit (pump setting, screen, new well, pressure tank) and which fix fits each. sediment-prefilter-before-a-softener covers only the prefilter choice and its upkeep.
  - Links to: sediment-prefilter-before-a-softener, well-pump-flow-and-backwashing, why-well-water-chemistry-changes; guide: best-sediment-filters-for-well-water. From: sediment-prefilter-before-a-softener, why-well-water-chemistry-changes, water-softener-for-well-water (hub).
  - Sources: university extension private-well guides (Penn State, Virginia Tech); EPA private wells; maker manuals for the spin-down and backwashing filters.
- [x] 011 | types-of-iron-filters-explained | Iron Filter Types Explained: Air Injection, Greensand, Katalox and Chlorine | Well water | EVID: "best water softener for iron removal" 45/48.7; "best water softener for high iron" 28/74.3; "high iron water softener" 18/52.8; plus cluster "best iron filter…" 351/44.1 | B004FVZHLC (AFWFilters Air Injection Silver 10), B0C93PNSS1 (Oceanic AIO 12x52); also B0082BKX3I, B0083ESJAS, B075QW4RJY | ASIN-OK | done 40eb2eb 2026-12-03
  - Intent: how each oxidizing technology works, what water it suits, and its upkeep. The commercial guides rank products and do not explain the technologies.
  - Links to: dissolved-vs-oxidized-iron-in-well-water, can-a-water-softener-remove-iron, water-softener-vs-iron-filter, well-pump-flow-and-backwashing; guides: best-iron-filters-for-well-water, best-air-injection-iron-filters. From: water-softener-vs-iron-filter, can-a-water-softener-remove-iron, iron-filter-before-water-softener.
  - Sources: Penn State Extension iron and manganese; media makers' data sheets (Clack/Watts Birm, Katalox Light, Greensand Plus).
- [x] 012 | how-well-water-chlorination-systems-work | How a Well Water Chlorination System Works: Pump, Contact Tank and Carbon | Well water | EVID: "well water chemical injection system" 36/26.5; "best chlorine injection system for well water" 30/38.6; "deep well injection system" 15/63.8; guide page 394 impr / pos 29–39 | B00VTTFPRO (Stenner 45MHP10), B0C4QY29PT (IPW/Watts 120-gallon retention tank); also B073WKQMSC, B00D0I7WN2 | ASIN-OK | done 4f4f515 2026-12-03
  - Intent: contact time, pump versus pellet feeders, the retention tank, and dechlorinating with carbon afterwards. Not disinfection advice for a contaminated well; that is on hold (041).
  - Links to: well-water-treatment-train-order, shock-chlorination-and-water-softener, how-chlorine-damages-softener-resin; guide: best-chlorine-injection-systems-for-well-water. From: well-water-treatment-train-order, florida-well-water-treatment.
  - Sources: Stenner pump manual; Penn State "Shock chlorination"/"Hydrogen sulfide" (chlorination contact times); EPA.
- [x] 013 | acid-neutralizer-maintenance | Acid Neutralizer Maintenance: Calcite Top-Ups, Backwash and Rising Hardness | Well water | CLUSTER: neutralizer head terms ≈810 impr at pos 37–84 ("ph neutralizer for well water" 272/72.0 …); best-acid-neutralizers-for-well-water 574/60.5 | B005SR0P6E (AFWFilters calcite acid neutralizer), B0CJ2SXGXQ, B0FR69254M | ASIN-OK, NEEDS-ASIN (calcite refill media) | done 8672f60 2026-12-03
  - Intent: how often to top up calcite, how to tell the media is spent (pH test), backwash settings, and the hardness it adds. low-ph-well-water-treatment covers choosing a tank, not looking after one.
  - Links to: low-ph-well-water-treatment, how-to-test-well-water-ph, water-softener-vs-acid-neutralizer; guide: best-acid-neutralizers-for-well-water. From: low-ph-well-water-treatment, how-to-test-well-water-ph.
  - Sources: Virginia Cooperative Extension 442-665; AFWFilters neutralizer instructions; Clack/Fleck backwash settings.
- [x] 014 | air-injection-iron-filter-troubleshooting | Air Injection Iron Filter Troubleshooting: Iron or Smell Coming Back | Well water | CLUSTER: best-air-injection-iron-filters 100/10.1; iron head terms above | B004FVZHLC, B0C93PNSS1 | ASIN-OK, NEEDS-ASIN (iron and H2S test kits) | done e6cb19b 2026-12-03
  - Intent: the air pocket not re-forming, backwash too weak for the well, media fouled, iron or sulfide above the rating.
  - Links to: well-pump-flow-and-backwashing, types-of-iron-filters-explained (011), iron-bacteria-in-well-water; guide: best-air-injection-iron-filters. From: iron-filter-before-water-softener, florida-well-water-treatment.
  - Sources: AFWFilters and Oceanic air injection manuals (Fleck 2510 AiQ / 5600SXT); Penn State iron and hydrogen sulfide guides.
- [x] 015 | how-to-rebed-a-water-softener | How to Rebed a Water Softener: Replacing the Resin Step by Step | Installation & maintenance | EVID: "can i fix resin fouling in a water softener myself?" 52/9.3; "resin replacement water softener" 24/76.6 | B09KYGS915 (AFWFilters 10% crosslink refill kit 1.5 cu ft), B00KO0CSN8 (LiquaGen 2 cu ft with funnel); also B01N7G2UHT, B0DKPHHNM4 | ASIN-OK | done e3e99a7 2026-12-03
  - Intent: the procedure: bypass, depressurize, remove the head, empty, distributor tube, gravel, refill with the funnel, start-up. The resin life page covers *when* and the cost page covers *cost*; neither gives the steps. The distributor tube swap is merged in here.
  - Links to: water-softener-resin-life-and-replacement, inside-a-water-softener-mineral-tank, water-softener-startup-procedure, disposing-of-old-softener-resin-and-components; guide: best-replacement-water-softener-resin. From: water-softener-resin-life-and-replacement, water-softener-resin-fouling.
  - Sources: Pentair Fleck and Clack service manuals; resin makers' handling sheets (ResinTech, Purolite/Aldex).
- [x] 016 | kinetico-water-softener-troubleshooting | Kinetico Water Softener Troubleshooting: Non-Electric Faults | Troubleshooting (brand) | CLUSTER: "kinetico water softener" 699/18.2; "how long does a kinetico water softener last" 24/14.4; "kinetico 2030s" 20/23.1 | none (dealer brand) | NOEVID for faults | done 775f1c0 2026-12-03
  - Intent: a water-powered valve that will not regenerate, will not draw brine, or delivers hard water. The faults differ completely from electric valves. The review covers cost, not faults.
  - Links to: electric-vs-non-electric-water-softeners, water-softener-not-using-salt, water-softener-will-not-regenerate; guide: kinetico-water-softener-review. From: electric-vs-non-electric-water-softeners, water-softener-will-not-regenerate.
  - Sources: Kinetico owner's manuals and data sheets (the 2030s sheet is already cited on the site).
- [x] 017 | ecowater-water-softener-troubleshooting | EcoWater Softener Troubleshooting: Alerts, HydroLink and Hard Water | Troubleshooting (brand) | CLUSTER: "ecowater water softener" 121/21.9; "ecowater" 79/21.6 | none (dealer brand) | NOEVID for faults | done 1a38504 2026-12-03
  - Intent: EcoWater alerts and messages, HydroLink app alarms, and what an owner can check before calling the dealer. Not in the cross-manufacturer error table.
  - Links to: water-softener-error-code-or-blank-display, water-softener-keeps-losing-settings, water-still-hard-after-installing-softener; guide: ecowater-water-softener-review. From: water-softener-error-code-or-blank-display.
  - Sources: EcoWater owner's manuals and spec sheets (EEC1502 manual already cited).
- [x] 018 | rainsoft-water-softener-troubleshooting | RainSoft EC5 Troubleshooting: Messages, Salt and Service | Troubleshooting (brand) | CLUSTER: "rainsoft water softener" 93/15.4 | none (dealer brand) | NOEVID for faults | done 7760406 2026-12-03
  - Intent: EC5 display messages, salt and regeneration faults, and which fixes need a dealer under the warranty rules.
  - Links to: water-softener-error-code-or-blank-display, how-to-read-a-water-softener-warranty; guide: rainsoft-water-softener-review. From: water-softener-error-code-or-blank-display.
  - Sources: RainSoft EC5 owner's manual (part 16842 rev. J, already cited).

## Day 2

- [x] 019 | uv-water-system-maintenance | UV Water System Maintenance: Lamp, Quartz Sleeve and Sensor Alarms | Well water | CLUSTER: best-uv-systems-for-well-water 10/41.1 | B00LQK8Y06 (VIQUA VH410M), B0054RB5HG (VIQUA VH410) | ASIN-OK, NEEDS-ASIN (replacement lamp and sleeve) | done 1f443bc 2026-12-04
  - Intent: annual lamp change, sleeve cleaning, what the UV sensor alarm means, prefiltering. Equipment upkeep, not disinfection claims.
  - Links to: well-water-treatment-train-order, filter-before-or-after-water-softener; guide: best-uv-systems-for-well-water. From: well-water-treatment-train-order.
  - Sources: VIQUA VH410/VH410M owner's manual (already cited on the UV guide).
- [x] 021 | well-water-musty-or-earthy-smell | Musty, Earthy or Fishy Well Water: Non-Sulfur Odors Traced | Well water | NOEVID (sulfur cluster 1,110 impr on the sulfur guide) | B01M8L30KQ (Oceanic 1 cu ft GAC on Fleck 5600), B00D0I7WN2 (AFWFilters catalytic carbon 15) | ASIN-OK | done 6f9365e 2026-12-04
  - Intent: odors that are not rotten egg. Chemical, fuel or solvent odors are sent to the health department and a lab, with no treatment advice.
  - Links to: sulfur-smell-after-water-softener, brine-tank-smells, iron-bacteria-in-well-water; guide: best-carbon-prefilters-for-water-softeners. From: sulfur-smell-after-water-softener, brine-tank-smells.
  - Sources: university extension taste-and-odor guides; EPA private wells.
- [x] 022 | salty-tasting-well-water | Salty-Tasting Well Water: Chloride, Saltwater Intrusion or the Softener? | Well water | NOEVID (Florida article covers coastal TDS in passing) | B005LJ8EXU (iSpring RCC7AK), B00I0ZGOZM (APEC ROES-50) | ASIN-OK | done 5c599e5 2026-12-04
  - Intent: telling chloride in the source apart from softener brine carry-over. why-softened-water-tastes-salty covers only the softener cause.
  - Links to: why-softened-water-tastes-salty, florida-well-water-treatment, reverse-osmosis-and-water-softener-together; guide: best-ro-systems-to-pair-with-a-water-softener. From: why-softened-water-tastes-salty, florida-well-water-treatment.
  - Sources: USGS on saltwater intrusion; EPA secondary standard for chloride; state health guidance.
- [x] 023 | well-water-treatment-maintenance-calendar | Well Water Treatment Maintenance Calendar: Every Stage, Every Season | Well water | NOEVID | none | — | done 1477e7b 2026-12-04
  - Intent: one calendar for a whole train (sediment, iron filter, neutralizer, softener, carbon, UV). water-softener-maintenance-schedule covers the softener only.
  - Links to: water-softener-maintenance-schedule, well-water-treatment-train-order, uv-water-system-maintenance (019), acid-neutralizer-maintenance (013). From: water-softener-maintenance-schedule, well-water-treatment-train-order.
  - Sources: the makers' manuals already cited for each stage.
- [x] 024 | waterboss-water-softener-troubleshooting | WaterBoss Softener Troubleshooting: Settings, Brine and Sediment Faults | Troubleshooting (brand) | NOEVID (WaterBoss review) | none (Model 900 ASIN not verified) | NOEVID | done e5a4016 2026-12-04
  - Intent: WaterBoss-specific settings, sediment and brine faults. The review covers buying, not fixing.
  - Links to: water-softener-not-using-salt, water-softener-error-code-or-blank-display; guide: waterboss-water-softener-review. From: water-softener-not-using-salt.
  - Sources: WaterBoss owner's manual (already cited).
- [x] 025 | aquasure-harmony-troubleshooting | Aquasure Harmony Troubleshooting: Aquatrol Settings and Faults | Troubleshooting (brand) | NOEVID ("aquasure harmony series alternatives" 36/5.3 is commercial) | none | NOEVID | done 22eacb0 2026-12-04
  - Intent: programming the Aquatrol head and fixing its common faults. The review covers buying, not fixing.
  - Links to: how-to-set-hardness-on-a-water-softener, water-softener-settings-calculator; guide: aquasure-harmony-review. From: how-to-set-hardness-on-a-water-softener.
  - Sources: Aquasure Harmony Series owner's manual (already cited).
- [x] 026 | hague-watermax-troubleshooting | Hague WaterMax Troubleshooting: What an Owner Can Check | Troubleshooting (brand) | NOEVID | none (dealer brand) | NOEVID | done d46588f 2026-12-04
  - Intent: owner-level checks on a three-compartment tank before a dealer visit.
  - Links to: water-softener-error-code-or-blank-display, when-to-call-a-water-softener-technician; guide: hague-watermax-review. From: when-to-call-a-water-softener-technician.
  - Sources: Hague WaterMax owner's manual (60-series manual already cited).
- [x] 027 | fleck-2510-5810-9100-error-codes | Fleck 2510SXT, 5810 and 9100SXT Error Codes | Troubleshooting (valve) | NOEVID ("fleck 5600 sxt" 27/22.3 and "fleck 5600 water softener" 12/21.6 are the nearest) | B0BZK1T59B (Fleck 5800SXT meter valve, IPW), B0BVGSG7DS (AFWFilters Fleck 5600SXT head) | ASIN-OK | done b109cd1 2026-12-04
  - Intent: the codes the existing cross-manufacturer table explicitly leaves out ("Other Fleck … controls have their own tables").
  - Links to: water-softener-error-code-or-blank-display, servicing-a-water-softener-control-valve; guides: fleck-9100sxt-review, best-water-softener-replacement-valves. From: water-softener-error-code-or-blank-display.
  - Sources: Pentair Fleck 2510SXT, 5810/5812 and 9100SXT service manuals.
- [x] 028 | fleck-5600-mechanical-timer-setting | Setting a Fleck 5600 Mechanical Timer: Skipper Wheel, Time and Regeneration Length | Installation & settings | NOEVID | B0BVGSG7DS, B004N8ADBQ (Fleck 5600SXT heads, for replacing an old timer valve) | ASIN-OK | done c26be00 2026-12-04
  - Intent: the older mechanical (non-SXT) timer: day pins, time-of-day dial and cycle pins. The SXT pages do not cover it.
  - Links to: metered-vs-timer-based-water-softeners, how-to-set-hardness-on-a-water-softener, what-time-should-a-water-softener-regenerate; guide: best-water-softener-replacement-valves. From: metered-vs-timer-based-water-softeners.
  - Sources: Pentair Fleck 5600 mechanical timer service manual.

## Day 3

- [x] 029 | autotrol-255-and-performa-timer-setting | Autotrol 255 and Performa Timer Setting and Faults | Installation & settings | NOEVID | none | NOEVID | done bb7b435 2026-12-04
  - Intent: setting the older Autotrol 255/Performa timers. servicing-a-water-softener-control-valve covers its valve discs, not the timer.
  - Links to: servicing-a-water-softener-control-valve, metered-vs-timer-based-water-softeners, water-softener-error-code-or-blank-display. From: servicing-a-water-softener-control-valve.
  - Sources: Pentair Autotrol 255/Performa manuals.

---

## On hold

Do not write these until the blocker is cleared. If one is cleared, move it into the next day's batch with the same ID.

- [~] 030 | do-shower-filters-work-on-hard-water | Do Shower Filters Work on Hard Water? | Renters / hair & skin | EVID: "showering in hard water" 59/8.8; "why does hard water make hair feel coated" 52/7.3 | NEEDS-ASIN: shower filter (usually under the $100 rule) | blocker: product verification (proposal #4)
- [~] 031 | water-heater-anode-rod-sulfur-smell | Rotten-Egg Hot Water: The Water Heater Anode Rod | Well water | EVID: "chromex vs corro-protec…" 9/8.0 | NEEDS-ASIN: powered anode rod | blocker: product verification (proposal #5)
- [~] 032 | water-softener-resin-tank-leaking | Water Softener Resin Tank Leaking or Cracked | Troubleshooting | weak: "culligan resin tank" 11/20.4 | NEEDS-ASIN: replacement mineral tank | blocker: weak evidence (proposal #10)
- [~] 033 | hard-water-and-eczema | Hard Water and Eczema: What the Trials Found | Hair & skin | cluster only | blocker: HEALTH (proposal #12)
- [~] 034 | coliform-bacteria-in-well-water | Coliform Bacteria in a Well Test: What Happens Next | Well water | NOEVID | blocker: HEALTH (route to the state health department; needs owner sign-off on scope)
- [~] 035 | nitrate-in-well-water | Nitrate in Well Water | Well water | NOEVID | blocker: HEALTH
- [~] 036 | arsenic-in-well-water | Arsenic in Well Water | Well water | NOEVID | blocker: HEALTH
- [~] 037 | uranium-and-radon-in-well-water | Uranium and Radon in Well Water | Well water | NOEVID | blocker: HEALTH
- [~] 038 | pfas-in-well-water | PFAS in Well Water | Well water | NOEVID | blocker: HEALTH
- [~] 039 | uv-vs-chlorination-for-well-bacteria | UV vs Chlorination for Well Bacteria | Well water | NOEVID | blocker: HEALTH-adjacent (disinfection choice)
- [~] 040 | disinfecting-a-well-after-a-flood | Disinfecting a Well After a Flood | Well water | NOEVID | blocker: HEALTH (shock-chlorination-and-water-softener covers only the softener side)
- [~] 041 | regional-hard-water-guides | Regional hard water guides (one per state or metro) | Regional | NOEVID outside Florida | blocker: risk of templated near-duplicates (CLAUDE.md). Needs owner decision and per-region primary data (utility water quality reports) before any page is planned

---

## Dropped/merged

These were considered and rejected. Do not re-propose them. "→" names the page that already answers the intent; where GSC shows demand, the fix is to improve that page, not to write a new one.

| Candidate | Reason |
| 020 How to read a well water test report, line by line (`how-to-read-a-well-water-test-report`) | Duplicate, found on reading the pages before drafting (2026-12-04) → how-to-read-a-water-hardness-report ("How to Read a Water Hardness Report From a Lab": a full sample panel with units, reporting limit, ND and the Standard column) and water-test-panel-before-treatment ("Reading the Results in the Right Order"). Gaps (µg/L vs mg/L, MCL vs SMCL columns, coliform and nitrate-as-N lines, lab qualifier flags) belong as one short section in the hardness-report page, not a new article |
|---|---|
| Clack WS1 programming; Clack WS1 error codes | → clack-ws1-water-softener-review (four-menu walk-through, error codes) and water-softener-error-code-or-blank-display |
| Fleck 5600SXT error codes | → water-softener-error-code-or-blank-display (cross-manufacturer table) |
| How to program a Fleck 5600SXT / SXT controller | → fleck-5600sxt-review ("Programming a 5600SXT System") and the three how-to-set pages |
| Fleck 9100SXT programming | → fleck-9100sxt-review (capacity math and reserve); its error codes are in 027 |
| Autotrol Logix 740/760 codes; Culligan Gold/HE codes; Whirlpool (WHES40) codes; GE codes | → water-softener-error-code-or-blank-display |
| Whirlpool, Kenmore, Morton, EcoPure error codes and reset | → error-code table plus water-softener-keeps-losing-settings; other contract-made models have no manufacturer source |
| How to put a water softener in bypass | → water-softener-bypass-valve-testing ("Know Which Bypass You Have") and water-softener-vacation-mode |
| How to replace a softener control valve | → best-water-softener-replacement-valves ("Installing and Setting Up the New Head") and fleck-5600sxt-review |
| How to replace a brine tank | → best-replacement-brine-tanks |
| Replacing a distributor tube | merged into 015 |
| Cabinet vs two-piece softener ("two-piece water softeners" 58/49.5; "cabinet style water softener" 23/14.4) | → sections in single-tank-vs-twin-tank-water-softeners and how-much-space-does-a-water-softener-need; improve those |
| Disinfect or sanitize a softener ("disinfect water softener" 51/56.4; "how to disinfect water softener" 39/59.9; bleach 47/41.5) | → how-to-sanitize-a-water-softener; a ranking issue |
| Softener discharge options and lawn discharge (86/20.9; 45/20.4; 23/19.0; 23/29.8) | → can-you-reuse-water-softener-discharge, where-can-a-water-softener-drain |
| Fridge water filter in a hard water area (49/29.2) | → hard-water-and-refrigerator-ice-makers |
| Grey water after the softener regenerates (22/26.2) | → black-specks-in-water-after-softener, brown-water-after-softener-regeneration, why-softened-water-looks-cloudy |
| Hard water testing (20/78.7) | → how-to-test-water-hardness-at-home |
| Does soft water prevent pipe corrosion (113/7.1) | → does-soft-water-damage-or-protect-pipes |
| Softener with the lowest salt use (132/3.1) | → water-softener-salt-efficiency, optimize-softener-for-salt-and-water-efficiency |
| Softener regenerating too often | → how-often-should-a-water-softener-regenerate, water-softener-using-too-much-salt |
| Tannin filter regeneration and upkeep | → can-a-water-softener-remove-tannins ("Regeneration Settings That Keep Anion Resin Working") |
| How to shock chlorinate a well (general) | → shock-chlorination-and-water-softener; flood disinfection is on hold (040) |
| Glass shower door hard water stains | → hard-water-scale-remover-by-surface |
| A renter's hard water plan without a softener | → water-softener-for-condo-or-apartment, portable-water-softener-in-an-apartment |
| Kettle filters; do pitcher filters remove hardness | → limescale-in-kettles-coffee-makers-and-irons, does-boiling-or-filtering-soften-water |
| Hard water and colour-treated hair | → hard-water-and-hair ("Why Colour-Treated Hair Suffers Most") |
| Catalytic carbon vs standard carbon for chloramine | → how-chloramine-affects-a-water-softener |
| Iron filter sizing and backwash flow | merged into 011; → well-pump-flow-and-backwashing |
| Hydrogen sulfide treatment by ppm | → florida-well-water-treatment, best-filters-for-sulfur-smell-in-well-water |
| Table salt or rock salt in a softener | → water-softener-salt-types-compared |
| Wi-Fi / smart softener ("wi-fi water softener" 21/72.0) | commercial intent → best-smart-water-softeners |
| Brand head terms (Culligan 6,978 impr; Kinetico 699; Whirlpool 324; EcoWater 121; RainSoft 93) | commercial intent → the brand reviews; needs on-page ranking work, not new articles |
| UK product alternatives (Monarch, LimeBlaster, Halcyan, H2O18, Aquasof, Vibrant, Softenergeeks, Water eStore; about 400 impr) | out of market: the site is US-focused |
| Clack WS1.5/WS2 codes | too niche; no evidence |

---

## Already published: cluster index (for duplication checks)

Everything published lives in `content/blog/info-pages/` and `content/blog/money-pages/`. `npm run plan:status` checks every planned slug against both folders. Informational pages by category (2026-12-02):

| Category | Pages |
|---|---|
| Softener Troubleshooting | 63 |
| Installation and Setup | 40 |
| Cost and Ownership | 32 |
| Sizing and Buying | 29 |
| Living With Softened Water | 27 |
| Well Water | 24 |
| Hard Water Symptoms | 19 |
| Hard Water Fundamentals | 13 |
| Water Testing | 11 |
| Water Treatment | 10 |
| **Commercial pages (money-pages/)** | **112** |

---

## Verification list

One consolidated list of products that the owner should check on Amazon and send as screenshots (title, ASIN, the listing's spec lines). Until a product is verified, no button for it may be added. Grouped by product type.

| # | Product type | Suggested Amazon search | Articles that need it |
|---|---|---|---|
| 1 | Total hardness drop-count test kit (gpg) | `total hardness test kit drop count gpg` | 003 |
| 2 | Pocket pH meter, ATC, two-point calibration, ±0.1 pH | `pH meter ATC two point calibration 0.01 resolution` | 005, 013 |
| 3 | pH buffer solutions 4.01 / 7.00 | `pH buffer solution 4.01 7.00 calibration` | 005, 013 |
| 4 | Calcite (and Corosex) neutralizer refill media | `calcite media acid neutralizer refill` | 013 |
| 5 | Iron test kit for well water | `iron test kit well water ppm` | 011, 014 |
| 6 | Hydrogen sulfide test kit | `hydrogen sulfide test kit water` | 014, 021 |
| 7 | Free chlorine test kit or strips | `free chlorine test kit drinking water` | 012 |
| 8 | Plug-in GFCI receptacle tester | `GFCI outlet tester receptacle` | 006 |
| 9 | Softener power adapters (Fleck 24 V AC, Clack 15 V DC) | `Fleck 5600SXT transformer 24V` / `Clack WS1 power adapter 15V` | 006, 027 |
| 10 | Post-softener whole-house sediment cartridge housing | `whole house sediment filter housing 1 inch` | 002, 010 |
| 11 | Replacement UV lamp and quartz sleeve for VIQUA VH410/VH410M | `VIQUA VH410 replacement lamp` / `VIQUA quartz sleeve VH410` | 019 |
| 12 | Fleck 2310 safety float / brine valve assembly | `Fleck 2310 safety brine valve float` | 007 |
| 13 | Replacement mineral (resin) tank, by size | `water softener mineral tank 10x54` | 015, 032 |
| 14 | Stone-safe (pH-neutral) cleaner; acid scale remover for plated finishes | `natural stone cleaner pH neutral` / `lime scale remover bathroom` | 008 |
| 15 | Shower filter / shower softener | `shower filter hard water` / `On The Go shower water softener` | 004, 030 |
| 16 | Powered anode rod; aluminum-zinc anode rod | `powered anode rod water heater` / `aluminum zinc anode rod` | 031 |

**16 product types in total.** Most sell below the site's $100+ pick rule (plan Part 2), so the owner must also decide whether that rule applies to informational pages.
