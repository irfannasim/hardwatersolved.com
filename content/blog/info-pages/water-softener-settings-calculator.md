---
title: "Water Softener Settings Calculator: Work Out Every Number Your Valve Asks For"
seoTitle: "Water Softener Settings Calculator: 3 Worked Examples"
seoDescription: "Water softener settings calculator: turn a water test and household size into hardness, salt, capacity and reserve entries, with 3 worked examples."
excerpt: "A softener asks for four or five numbers, and each one depends on the one before it. This page is a fill-in worksheet that carries a water test and a household through compensated hardness, daily demand, capacity at your salt dose, reserve and days between regenerations, with every coefficient sourced. Three fully worked examples cover city water, a well with iron and a two-person home."
date: "2026-12-01"
author: "Irfan Nasim"
category: "Installation and Setup"
featuredImage: "https://images.pexels.com/photos/4476375/pexels-photo-4476375.jpeg"
ogImageAlt: "Hand pressing keys on a calculator while the other hand writes figures on a sheet of paper"
faqs:
  - question: "How do I calculate my water softener settings?"
    answer: "Convert your hardness test to grains per gallon (mg/L divided by 17.1) and add your manual's iron allowance. That is the hardness entry. Multiply resin cubic feet by the capacity per cubic foot at your salt dose for the capacity entry. Set the reserve to your heaviest normal day, or people times 70 gallons to start. Then divide capacity by hardness, subtract the reserve and divide by daily use to see how many days each cycle lasts."
  - question: "What is the formula for water softener capacity?"
    answer: "Capacity in grains equals resin volume in cubic feet times the capacity per cubic foot at the salt dose you program. Published design figures for standard resin are about 21,000 grains per cubic foot at 6 lb of salt, 26,000 at 9 lb, 29,000 at 12 lb and 31,000 at 15 lb. A 1.5 cubic foot softener at 6 lb per cubic foot is about 31,500 grains, not the 48,000 on the box. Use your manufacturer's own table if it has one."
  - question: "How many gallons per person per day should I use for a water softener?"
    answer: "Use your own water meter if you can: read it a week apart and divide by seven. Without a meter, Pentair's softener manual uses 70 gallons per person per day for its reserve rule, so a four-person house starts at 280 gallons. Treat that as a starting point and check it against the gallons your valve records over the first couple of weeks."
  - question: "Do I enter raw hardness or compensated hardness?"
    answer: "Compensated hardness: your hardness in grains per gallon plus the allowance your manual gives for dissolved iron. Hellenbrand adds 3 grains per ppm of iron, A.O. Smith adds 5 per ppm of ferrous iron, and Chandler multiplies total iron and manganese by 4. Entering raw hardness on iron-bearing water makes the valve count more gallons than the resin can soften."
  - question: "How many days should a water softener go between regenerations?"
    answer: "On clean water, a cycle of several days at an efficient salt dose is normal, and a unit that regenerates every 1 to 3 days at about 6 lb per cubic foot is usually small for the household. With dissolved iron, the advice runs the other way: keep the cycle to about 3 days and set a day override, because iron left on the resin reduces the next cycle's capacity."
  - question: "Are online water softener calculators accurate?"
    answer: "Many divide your daily hardness load by the grain rating on the box, which is the capacity at a heavy salt dose. If the valve is programmed for salt efficiency, that overstates the days between regenerations by around half. Any calculator you use should ask for resin volume and salt dose, and should take off a reserve, before it gives you a number of days."
---

This **water softener settings calculator** turns a water test and a household into the numbers your control valve asks for. Enter **compensated hardness** (gpg plus the iron allowance), **salt per regeneration** (resin cubic feet × about 6 lb to start), **capacity** at that dose (resin cubic feet × grains per cubic foot), and a **reserve** of one heavy day, then check the cycle length.

It is a worksheet, not an explainer. Why each setting works the way it does is covered in the three setting guides: [hardness](/blog/how-to-set-hardness-on-a-water-softener/), [capacity and reserve](/blog/how-to-set-softener-capacity-and-reserve/) and [salt dose](/blog/how-to-set-the-salt-dose-on-a-water-softener/). This page only does the arithmetic, in the order the valve needs it, and shows where each number comes from.

## Gather These Before You Calculate

- **A hardness result for untreated water**, from a lab report or a titration test taken ahead of the softener. If you use a city water quality report, take the top of the range.
- **Dissolved (ferrous) iron in ppm**, and manganese if your manual counts it. City water usually has none worth adding. Well water needs a test; what to ask the lab for is in [test iron and manganese before sizing a softener](/blog/test-iron-and-manganese-before-sizing/).
- **Your daily water use.** Read the house meter a week apart and divide by seven. If you have no meter, the worksheet uses a per-person figure.
- **Resin volume in cubic feet**, from the tank label or spec sheet. The box grain rating is not a substitute.
- **Your control valve's manual**, for its iron allowance, its capacity table if it prints one, and how it takes the salt dose.

## The Water Softener Settings Calculator Worksheet

Work down the lines. Each result feeds the next. The right-hand column says where every coefficient comes from, so you can swap in your own manufacturer's figure where it differs.

| Line | What to work out | Formula | Coefficient and source |
|---|---|---|---|
| A | Hardness in gpg | mg/L ÷ 17.1, rounded to a whole number | 1 gpg = 17.1 mg/L ([hardness setting guide](/blog/how-to-set-hardness-on-a-water-softener/)) |
| B | Iron allowance | ferrous iron ppm × your manual's multiplier | Hellenbrand 3, Chandler 4 (iron plus manganese), A.O. Smith 5 per ppm ([iron sizing guide](/blog/how-iron-changes-water-softener-sizing/)) |
| C | **Compensated hardness: HARDNESS ENTRY** | A + B | Hardness entered in whole grains |
| D | Daily water use | metered gallons a day, or people × 70 | 70 gallons per person per day is Pentair's reserve rule ([capacity and reserve guide](/blog/how-to-set-softener-capacity-and-reserve/)) |
| E | Daily hardness load | C × D, in grains | — |
| F | Salt dose per cubic foot | start at 6 lb | The efficient end of the curve ([salt dose guide](/blog/how-to-set-the-salt-dose-on-a-water-softener/)) |
| G | **Salt per regeneration: SALT ENTRY** | resin cu ft × F | Refill minutes on a Fleck-type valve: G ÷ (flow control gpm × 3) |
| H | Capacity per cubic foot at that dose | from the table below, or your manufacturer's figure | WCP design figures; manufacturer data wins |
| I | **Capacity: CAPACITY ENTRY** | resin cu ft × H | — |
| J | Gallons per cycle | I ÷ C | What a metered valve calculates itself |
| K | **Reserve: RESERVE ENTRY** | your heaviest normal day, or people × 70 | Pentair rule; Fleck allows a fixed reserve up to half of J |
| L | Days between regenerations | the next whole number above (J − K) ÷ D | A delayed valve regenerates on the first night fewer than K gallons are left |
| M | Salt per year | 365 ÷ L × G | Real use varies with how the valve rounds to whole nights |

The capacity figures for line H are the design values for standard resin published in [*Water Conditioning & Purification*](https://wcponline.com/2004/03/14/learn-right-first-time-guidelines-designing-water-softeners/), as tabulated in the [capacity and reserve guide](/blog/how-to-set-softener-capacity-and-reserve/):

| Salt per cu ft (line F) | Capacity per cu ft (line H) |
|---|---|
| 6 lb | ~21,000 grains |
| 9 lb | ~26,000 grains |
| 12 lb | ~29,000 grains |
| 15 lb | ~31,000 grains |

Two cross-checks after line L:

- **Clean water, L is 3 days or fewer at 6 lb:** the softener is small for the house. The [salt dose guide](/blog/how-to-set-the-salt-dose-on-a-water-softener/) treats a 1 to 3 day cycle as the case for a heavier dose, and a bigger resin bed is the other answer. Rework lines F to L.
- **Iron in the water, L is more than 3 days:** set the day override to about 3 days. The iron sizing guide uses three days as a sensible upper limit for iron-bearing water unless your manual says otherwise.

![Water softener settings calculator flow: test results and household give compensated hardness, daily demand, capacity at the salt dose, reserve and days between regenerations](/diagrams/water-softener-settings-calculator-inputs-to-entries-flow.svg "Each step feeds the next; four of them produce a number you type into the valve")

**Which iron multiplier?** The sources differ, and this page does not pick a winner. Use the one printed in your own valve's manual. The [hardness setting guide](/blog/how-to-set-hardness-on-a-water-softener/) says to ask the manufacturer if the manual gives none. The [iron sizing guide](/blog/how-iron-changes-water-softener-sizing/) uses 4 as a middle value for estimates. Example 2 below uses Hellenbrand's 3 because it is worked as a Hellenbrand unit, and shows what 4 and 5 would change.

## Worked Example 1: City Water, Four People, 1.5 Cubic Feet

The city's annual report gives hardness up to 291 mg/L. No iron is reported. Nobody has read the meter, so daily use comes from the per-person figure. The softener holds 1.5 cubic feet of resin.

| Line | Working | Result |
|---|---|---|
| A | 291 ÷ 17.1 = 17.02 | 17 gpg |
| B | no iron | 0 |
| C | 17 + 0 | **Hardness entry: 17** |
| D | 4 × 70 | 280 gallons a day |
| E | 17 × 280 | 4,760 grains a day |
| F | efficient start | 6 lb per cu ft |
| G | 1.5 × 6 | **Salt entry: 9 lb** |
| H | table | ~21,000 grains per cu ft |
| I | 1.5 × 21,000 | **Capacity entry: 31,500 grains** |
| J | 31,500 ÷ 17 | ~1,850 gallons |
| K | 4 × 70 | **Reserve entry: 280 gallons** |
| L | (1,850 − 280) ÷ 280 = 5.6 | regenerates on night 6 |
| M | 365 ÷ 6 × 9 | ~550 lb of salt a year |

Six days is well clear of the 3-day line, so the 6 lb dose stays. On night 5 the valve has about 450 gallons left, more than the reserve, so it waits. On night 6 about 170 are left, and it regenerates.

On a Fleck 5600SXT-type valve with a 0.25 gpm brine line flow control, Fleck's manual rates that control at 0.75 lb of salt per minute, so 9 lb is a **12-minute refill**. If the valve asks for gallons instead of hardness and capacity, the reserve has to come out of the number you type: about 1,850 − 280 = **1,570 gallons**.

Run the same household on the box rating instead. "48,000 grains" ÷ 17 suggests about 2,800 gallons a cycle. The resin delivers about 1,850 at this dose, so nearly a thousand gallons of every cycle would be hard. That gap is the subject of [advertised vs usable softener capacity](/blog/advertised-vs-usable-softener-capacity/).

## Worked Example 2: Well Water With 1.5 ppm Iron, Three People

The lab report reads 342 mg/L of hardness and 1.5 ppm of iron. The water comes out of the tap clear, so the iron is dissolved. Manganese was not detected. The house has three people and a 1.0 cubic foot Hellenbrand softener, whose manual adds **3 grains per ppm of iron**.

| Line | Working | Result |
|---|---|---|
| A | 342 ÷ 17.1 | 20 gpg |
| B | 1.5 × 3 | 4.5 gpg |
| C | 20 + 4.5 = 24.5, rounded up | **Hardness entry: 25** |
| D | 3 × 70 | 210 gallons a day |
| E | 25 × 210 | 5,250 grains a day |
| F, G | standard salt setting, 6 lb on 1.0 cu ft | **Salt entry: 6 lb** |
| H, I | Hellenbrand's own table for this unit | **Capacity entry: 22,930 grains** |
| J | 22,930 ÷ 25 | ~917 gallons |
| K | 3 × 70 | **Reserve entry: 210 gallons** |
| L | (917 − 210) ÷ 210 = 3.4 | meter would regenerate on night 4 |
| Override | iron: cap the cycle | **Day override: 3 days** |
| M | 365 ÷ 3 × 6 | ~730 lb of salt a year |

Three checks are specific to iron, all from the [iron sizing guide](/blog/how-iron-changes-water-softener-sizing/):

- **The iron is inside the unit's rating.** That guide gives 2 ppm as the top of Hellenbrand's rating for its own unit. At 1.5 ppm there is some room, not much.
- **The high-efficiency salt setting is out.** Hellenbrand limits it to water with under 0.5 ppm of iron, so lines H and I use the 6 lb standard setting's 22,930 grains rather than the 13,952 grains of the high-efficiency one.
- **The day override decides the interval, not the meter.** The meter would wait until night 4. With the override at 3 days, the valve regenerates every third night with about 290 gallons still on the count.

**Rounding.** The hardness guide says to round to the nearest whole grain. At exactly 24.5 there is no nearest, and rounding up errs toward regenerating early instead of running out.

**If the manual used a different multiplier:**

| Multiplier | Compensated hardness | Gallons per cycle (22,930 ÷ entry) |
|---|---|---|
| 3 (Hellenbrand) | 25 | ~917 |
| 4 (Chandler, iron plus manganese) | 26 | ~882 |
| 5 (A.O. Smith) | 27.5, enter 28 | ~819 |

With a 3-day override, none of these changes when the softener regenerates in this house, because the override comes first. The hardness entry still matters. It is the only protection if someone later lengthens the override or the household starts using more water.

A bigger bed would not help here. A 1.5 cubic foot unit at 9 lb (34,400 grains in the same Hellenbrand table) lasts about six nights on the meter, but the 3-day override still triggers every third night: about 122 regenerations at 13.5 lb, or roughly 1,650 lb of salt a year against about 730. The iron guide makes the same point: with iron, choose a bed that lasts about three days.

Iron above your manual's limit is not a settings problem. It needs a filter ahead of the softener, and the order of stages is set out in [should an iron filter go before a water softener](/blog/iron-filter-before-water-softener/).

## Worked Example 3: Two People, City Water, 1.0 Cubic Foot

A two-person condo on city water. The report's highest hardness is 205 mg/L. The softener holds 1.0 cubic foot of resin and its valve offers either a fixed reserve or a percentage.

| Line | Working | Result |
|---|---|---|
| A, C | 205 ÷ 17.1 = 11.99 | **Hardness entry: 12** |
| D | 2 × 70 | 140 gallons a day |
| E | 12 × 140 | 1,680 grains a day |
| F, G | 1.0 × 6 | **Salt entry: 6 lb** |
| H, I | 1.0 × 21,000 | **Capacity entry: 21,000 grains** |
| J | 21,000 ÷ 12 | 1,750 gallons |

Now compare the two reserve formats on line K:

| Reserve format | Reserve | Line L | Salt per year (line M) |
|---|---|---|---|
| **Fixed, people × 70** | 140 gallons | (1,750 − 140) ÷ 140 = 11.5, so night 12 | 365 ÷ 12 × 6 ≈ 180 lb |
| **Percentage, 25%** | ~440 gallons | (1,750 − 440) ÷ 140 = 9.4, so night 10 | 365 ÷ 10 × 6 ≈ 220 lb |

The 25 percent reserve holds back about three days of this household's water. Fleck's manual warns that a percentage reserve moves with capacity and hardness. In a small house on a correctly sized unit it simply regenerates early. Enter the fixed 140 gallons.

A cycle this long brings the **day override** into play. The [hardness setting guide](/blog/how-to-set-hardness-on-a-water-softener/) lists factory overrides of 12 days on Water-Right Impression valves and 14 on Hellenbrand controls. At 12 days the override and the meter land on the same night here. Leave the override at the factory value unless your manual gives a reason to change it.

## Turning the Results Into Valve Entries

Not every valve asks for the worksheet's numbers in the same form. The button sequences are in the three setting guides. This table only says which lines each type of control wants.

| How your control asks | Enter | Lines |
|---|---|---|
| Hardness, capacity in grains, salt in pounds (e.g. Clack WS1 OEM setup) | Each value directly; with Volume Capacity on AUTO the valve divides and estimates the reserve itself | C, I, G (K is built in only if you type a gallon figure) |
| Hardness, unit capacity, refill minutes (e.g. Fleck 5600SXT) | Refill = G ÷ (flow control gpm × 3) | C, I, refill time, K |
| Gallons between regenerations | J minus K, worked by hand | C is not entered anywhere, so check your division twice |
| Unit size and salt level Low/Medium/High (e.g. Pentair whole-house systems) | Size and level; the control sets capacity | C, plus K in the advanced menu |

On the Pentair-style controls, the [salt dose guide](/blog/how-to-set-the-salt-dose-on-a-water-softener/) suggests Low whenever the household would still get 6 days or more between cycles on it. The control picks the capacity for each level, so take line I from Pentair's spec sheet for your unit size (the salt dose guide quotes 17,500, 25,200 and 33,500 grains for the 1.0 cubic foot unit at three salt amounts) and run lines J to L on it.

## Sanity Checks Once the Numbers Are In

1. **Start a regeneration**, or note when the new values take effect. Pentair's manual says new settings stay inactive until the next regeneration unless you start one by hand.
2. **Read gallons remaining the next morning.** It should be close to line J (or J minus K on displays that net out the reserve), less about one day's use. A figure in the dozens means a mg/L number went into a grains field. One in the tens of thousands means the opposite.
3. **Compare the valve's daily use with line D** after a week. Clack valves store 63 days of daily use, which is the best data for line K. If the valve counts much more water than the household could use, look for a leak before changing settings.
4. **Test a cold tap the night before a regeneration.** Soft right to the end of the cycle means lines C, I and K agree with the resin.

## Where the Calculator Stops

- **It assumes healthy standard resin.** Old, chlorine-damaged or iron-fouled resin delivers less than line H. If hard water appears near the end of cycles with nothing else changed, lower line I or test the resin.
- **It cannot make a small softener big enough.** If line L stays at a day or two at any sensible dose, the answer is more resin, and [how to size a water softener](/blog/how-to-size-a-water-softener/) works that out.
- **It does not cover flow.** Capacity is about volume over days. Pressure drop with two showers running is a separate sizing question.
- **It does not treat what a softener cannot remove.** Oxidized iron, iron bacteria, iron above the manual's limit, nitrate, lead and bacteria are untouched by any combination of settings.
- **Per-person figures are a start, not a measurement.** Seventy gallons a person is a manufacturer's reserve rule. Replace line D with metered use as soon as you have it, and rework lines K to M.

Write the finished numbers, the test date and the multiplier you used on the brine tank lid. When the water, the household or the salt dose changes, start again at the line that changed and work down.
