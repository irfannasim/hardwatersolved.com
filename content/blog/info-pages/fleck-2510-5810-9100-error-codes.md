---
title: "Fleck 2510SXT, 5810 and 9100SXT Error Codes: What Each Manual Says"
seoTitle: "Fleck Error Codes: 2510SXT, 5810 and 9100SXT Explained"
seoDescription: "Fleck error codes for the 2510SXT, 5810/5812 and 9100SXT from Pentair's manuals: what 0 to 4 and UD mean, what you can check, and when to call a dealer."
excerpt: "The 2510SXT, the 5810 and 5812, and the 9100SXT all run an SXT control, and all show a numbered error on the service screen. But Pentair's manuals do not give them one table. A 0 on a 5810 is triggered by a six-second test, not a six-minute one; code 1 is harmless on one valve and a programming check on another; only the 5810 and 5812 have a code 4. This guide puts the three manuals side by side, sorts each recovery step into what an owner can do and what goes to the dealer, and explains the UD display that is not a fault at all."
date: "2026-12-04"
author: "Irfan Nasim"
category: "Softener Troubleshooting"
featuredImage: "/diagrams/fleck-2510-5810-9100-error-codes-featured.svg"
ogImageAlt: "Illustration of three Fleck SXT control displays showing error code 0 as each Pentair manual prints it: 0 on the 2510SXT, ---0 on the 5810/5812 and ER 0 on the 9100SXT"
faqs:
  - question: "What does error code 0 mean on a Fleck softener?"
    answer: "It means the valve drive did not reach its next position when the control expected it to. On the 2510SXT and 9100SXT, Pentair's SXT timer manual calls it a Cam Sense Error: the drive took longer than 6 minutes to advance to the next regeneration position. On the 5810 and 5812, it is a Motor Stall/Cam Sense Error, raised when the optical sensor sees no change for six seconds. In both cases the first step is to unplug the unit and plug it back in. If the code returns, put the softener in bypass and call your dealer."
  - question: "What does UD mean on a Fleck 9100SXT?"
    answer: "UD is Upper Drive synchronization. Pentair's manuals list power failure, installation and a programming change as the causes, and say the valve recovers by itself. The 9100SXT installer manual says the motor can run for up to 6 minutes looking for its position while UD shows. If the board never gets the signal from the homing microswitch, the display changes to ER 0, which is a fault for the dealer."
  - question: "How do I clear an error code on a Fleck 5810 or 5812?"
    answer: "It depends on the code. Code 1, the Motor Run-On or Cycle Sense Error, is listed as non-critical: press any button to clear it. Codes 0 and 4 start with unplugging the unit and plugging it back in so the control can find its position again. Code 2 resets with a manual regeneration, which you start by holding the Extra Cycle button for five seconds. Code 3, a memory error, needs a master reset and full reprogramming, which the manual says to discuss with your water dealer first."
  - question: "What does error 2 mean on a Fleck 2510SXT?"
    answer: "Regen Failure: the system has not regenerated for more than 99 days, or 7 days if the control is set to day-of-week. Hold Extra Cycle for five seconds to run a manual regeneration, which resets the code. Then open a tap and check that the flow indicator appears on the display. If it does not, the meter is not counting water, and the meter, its cable or the settings need checking by your dealer."
  - question: "Can I do a master reset on a Fleck SXT control myself?"
    answer: "The manuals describe one, but they also say to contact your local professional water dealer before entering Master Programming. A master reset returns every setting to factory defaults, including valve type, capacity and cycle times, and a softener reprogrammed with the wrong values may regenerate wrongly or not at all. Treat a code 3 as a dealer call, and have your job specification sheet or written settings ready."
  - question: "What replaces a discontinued Fleck 5810?"
    answer: "Our replacement valve guide lists the Fleck 5810SXT as discontinued and names the 5800SXT as the closest current Fleck head for an owner whose 5810 has failed. It needs a new drain line flow control sized to your tank, and the swap should be checked by a dealer or installer against your tank, bypass and plumbing."
---

**Fleck 2510SXT, 5810 and 9100SXT error codes come from three different Pentair tables.** Codes 0 to 3 share names, but not tests or fixes. Code 4 exists only on the 5810 and 5812, and UD is a self-recovering sync message, not a fault. Find your valve's row below. Then unplug and replug, run a manual regeneration for code 2, and bypass and call the dealer if a code returns.

Our [cross-brand error code guide](/blog/water-softener-error-code-or-blank-display/) covers the Fleck 5600SXT and notes that other Fleck controls have their own tables. This page is those tables, read from Pentair's own service manuals:

- the [Fleck SXT Timer Service Manual](https://www.pentair.com/content/dam/extranet/nam/filtration/fleck/residential/manuals/42713-fleck-sxt-manual.pdf), which covers the 2510SXT and the 9000/9100/9500SXT twin-tank timer;
- the [Fleck 5810 & 5812 SXT service manual](https://www.pentair.com/content/dam/extranet/web/nam/fleck/manuals/44019-fleck-5810-5812sxt-manual.pdf), whose error table matches the one in the [5812R SXT manual](https://www.pentair.com/content/dam/extranet/nam/filtration/fleck/residential/manuals/4007288-5812r-sxt-man.pdf);
- the [Fleck 9100 SXT installer manual](https://www.pentair.com/content/dam/extranet/nam/filtration/fleck/commercial/manuals/fleck-9100-manual.pdf) (revision G, December 2025), which shows code 0 as "ER 0" and explains the UD display in more detail.

## Which Fleck Error Table Is Yours?

Check the system label, the paperwork or the job specification sheet at the front of the manual, which has a line for the model number. The control on all three is an SXT: a small LCD with Up, Down and Extra Cycle buttons. What matters is which manual it ships with:

- **2510SXT.** A single-tank valve used on softeners and on some backwashing filters, such as Oceanic's air injection units. It uses the SXT timer manual's table.
- **9100SXT.** A twin-tank valve: one tank serves while the other regenerates or stands by. The SXT timer manual covers it alongside the 2510SXT. Pentair's 9100 installer manual shows code 0 as ER 0.
- **5810 and 5812 SXT.** Single-tank valves with their own manual and an optical position sensor, which changes what codes 0 and 1 mean.

If your 2510 control has a different screen and buttons, such as the 2510 AiQ fitted to some iron filters, none of these tables apply. Use that control's manual.

## Fleck 2510SXT, 5810 and 9100SXT Error Codes Side by Side

All three manuals say the codes appear on the In Service display. The names and causes below are as Pentair prints them.

| Code | 2510SXT and 9100SXT (SXT timer manual) | 5810 and 5812 SXT | What an owner can do first |
|---|---|---|---|
| **0** | Cam Sense Error: "The valve drive took longer than 6 minutes to advance to the next regeneration position" | ---0 Motor Stall /Cam Sense Error: "No state changes in the optical sensor are detected for six seconds" | Unplug, plug back in, watch it find position |
| **1** | Cycle Step Error: "The control experienced an unexpected cycle input" | ---1 Motor Run-On Error /Cycle Sense Error: "An undesired optical sensor state change occurred" | 5810/5812: press any button. 2510/9100: unplug and replug |
| **2** | Regen Failure: no regeneration for more than 99 days (7 days on day-of-week control) | ---2 Regen Failure: same wording | Manual regeneration, then check the flow indicator |
| **3** | Memory Error: "Control board memory failure" | ---3 Memory Error: same wording | None. Dealer: master reset and reprogramming |
| **4** | Not listed | ---4 Fail Safe Error: "Valve has failed to find position in one minute" | Unplug and plug back in |
| **UD** | Upper Drive Sync: "Power failure install programming change"; "Valve will automatically recover" | Not listed | Wait |

Every recovery in the three manuals ends the same way if the code comes back: contact technical support or the dealer, and the 5810/5812 and 9100 manuals add "put it into bypass".

## Where the Three Tables Disagree

**Code 0 uses a different test.** On the 2510SXT and 9100SXT, cam switches tell the board where the valve is, and the control allows the drive six minutes to reach the next regeneration position. The 5810 and 5812 watch an optical sensor and raise ---0 after six seconds without a change. So a ---0 on a 5810 can appear quickly after a stall. The 5810/5812 and 9100 manuals start the recovery with unplugging, plugging back in and letting the control try to find its position again. Everything after that means opening the powerhead: checking switches or the optical sensor, the motor and drive train, and whether the piston "travels freely". That is dealer work.

**Code 1 is minor on one valve and not on the other.** On the 5810 and 5812, Pentair calls ---1 a "Non-critical error. Extra optical sensor pulse detected. Press any button to clear the error." On the 2510SXT and 9100SXT, code 1 means an unexpected cycle input. Its fix runs through the cam switches and a check of valve type and system type in Master Programming. The 9100 installer manual adds that this message "is only valid until controller version 2.6", so a 9100 on a later controller version may not show it.

**Code 4 is a 5810 and 5812 code only.** The valve failed to find position within a minute. The manual's only recovery is to unplug and plug back in, then call technical support if it continues.

**Code 3 means the same everywhere**, and it is the one an owner should not try to fix.

## UD Is Not a Fault Until It Turns Into ER 0

UD stands for Upper Drive synchronization. The SXT timer manual lists its causes as a power failure, an installation or a programming change, and says the valve recovers by itself.

The 9100 installer manual explains the slow version. After power returns, UD---- shows while the motor runs for up to six minutes looking for its position. If the homing microswitch signal never arrives, the display changes to ER 0. If you unplug and replug at that point, UD---- comes back, the motor runs another six minutes, and ER 0 returns. Pentair's fix is to check the microswitches and their wiring, inside the powerhead, so it goes to the dealer.

**What to do:** after a power cut, give a UD display at least the six minutes the manual describes before you touch anything. Do not keep power-cycling a valve that ends on ER 0 each time. That only runs the motor again against the same fault.

On a 9100SXT, there is one more owner check. The installer manual says the tank in service shown on the display must match the position indicator on the valve. If they disagree, the control is tracking the wrong tank. Tell the dealer, and see the [Fleck 9100SXT review](/blog/fleck-9100sxt-review/) for how the two tanks take turns.

## Owner Checks, in Order

![Decision chart for a Fleck SXT error code: bypass if the drain runs nonstop, wait out UD, send code 3 to the dealer, run a manual regeneration for code 2, else unplug and replug](/diagrams/fleck-sxt-error-code-owner-check-order.svg "Most of the owner's part is power, patience and one manual regeneration")

1. **Look at the drain.** The manuals warn that if power fails during regeneration, the valve stays where it stopped until power returns. A valve stuck in backwash or rinse keeps sending water down the drain. If it is running nonstop, put the softener in bypass now. If you are unsure which handle does what, follow our [bypass valve test](/blog/water-softener-bypass-valve-testing/).
2. **Check the power.** The 5810/5812 manual asks for a constant supply. It specifies the 12-volt DC adapter supplied for the model and warns against a switched outlet. A dark screen is not an error code. Our [blank display section](/blog/water-softener-error-code-or-blank-display/) covers it.
3. **Read a flashing clock correctly.** All three manuals say the time of day flashes after a power failure, and any button stops it. Check the time is right. The SXT timer manual says the control keeps time for at least 48 hours without power. The 5810/5812 manual gives at least 8 hours, and the 9100 installer manual 24 hours. Settings are kept in permanent memory either way. The SXT timer and 5810/5812 manuals add that a regeneration missed during the outage is queued for the next programmed regeneration time, usually a day late.
4. **Act on the code** using the table above. The only resets the manuals give an owner are unplugging and replugging, a button press for 5810/5812 code 1, and a manual regeneration for code 2.
5. **If the code returns, stop.** Bypass the softener and call the dealer or installer. Our [stuck in regeneration guide](/blog/water-softener-stuck-in-regeneration/) explains why a valve that stalls at the same step each time usually has a mechanical cause.

## Code 2 on a Metered Valve: Prove the Meter Is Counting

Code 2 is the control noticing that nothing has triggered a regeneration in 99 days. It does not say why. The manuals give the same first step for all three valves:

1. **Run a manual regeneration.** Hold the Extra Cycle button for five seconds while the valve is in service. This resets the code. Then leave it to run.
2. **Open a tap on softened water** and watch the display. A metered SXT shows a flow indicator while water is moving through the outlet.
3. **No flow indicator** means the meter is not counting. Pentair's next steps are to check the meter cable connection and the meter itself, then confirm capacity, day override and meter type in Master Programming. Look at whether the cable is still plugged into the meter on the outlet. If it is, leave the rest to the dealer.

A softener that has not regenerated in 99 days has also not used salt in 99 days. If the salt level is the reason you noticed, our [softener not using salt guide](/blog/water-softener-not-using-salt/) separates this cause from bridging and brine draw faults. On a day-of-week control, code 2 appears after only 7 days. The manual's check is that at least one day is set to ON. That setting is in Master Programming, so it is a dealer job too.

Some backwashing iron filters run on a 2510SXT. There, code 2 means the filter has not backwashed in 99 days. Our [air injection iron filter troubleshooting](/blog/air-injection-iron-filter-troubleshooting/) covers the filter side.

## Why Code 3 and Master Programming Belong to the Dealer

Code 3 is a control board memory failure. Pentair's recovery: "Perform a Master Reset and reconfigure the system via Master Programming Mode", then run a manual regeneration, and call technical support if it returns.

But the Master Programming chart opens with: "CAUTION Before entering Master Programming, please contact your local professional water dealer." A master reset returns every parameter to factory defaults. That includes the valve type, the regenerant flow (downflow or one of the upflow options), capacity, cycle times and meter settings, and they have to match the hardware on your tank. The manual's own code 1 recovery includes checking that valve type and system type match the unit. Get the capacity wrong and the softener regenerates too early or too late.

Two things are worth doing before the dealer arrives:

- **Find the job specification sheet.** The SXT timer and 5810/5812 manuals open with one: model number, water hardness, capacity, tank size and salt setting. If your installer filled it in, it is the best record of what was programmed.
- **Write down what User Programming still shows.** The 5810/5812 manual lists day override, regeneration time, feed water hardness and reserve there, and our [hardness setting guide](/blog/how-to-set-hardness-on-a-water-softener/) explains how to check them against a water test.

## When the Code Says the Valve Is Finished

A code that keeps returning after the dealer's checks usually ends in parts: a motor, a switch or optical sensor, a board, or the piston and seals. The dealer decides that, and our [control valve servicing guide](/blog/servicing-a-water-softener-control-valve/) explains what a rebuild involves. The owner's choice is repair or a new head.

For a 5810 or 5812 that choice is shaped by availability. Our [replacement valve guide](/blog/best-water-softener-replacement-valves/) lists the 5810SXT as discontinued. It names the 5800SXT as the closest current Fleck head for an owner whose 5810 has failed, fitted with a new drain line flow control.

**Recommended product: Fleck 5800SXT meter valve (IPW).** Why it fits here: if your 5810 or 5812 keeps throwing a code and the dealer says the valve is not worth repairing, this is the current Fleck head our replacement valve guide names in place of the discontinued 5810SXT. It is Fleck's 5800SXT five-cycle softener meter valve, 12 V DC, with soft-water refill of the brine tank and 3/4 or 1 inch connections. Pentair rates it for backwash on tanks up to 16 inches. The listing says it ships without a drain line flow control, so you need one sized to your tank.

[Check price on Amazon](https://www.amazon.com/dp/B0BZK1T59B)

For a 2510SXT or a 9100SXT, ask the dealer whether a powerhead or rebuild kit fixes the fault before replacing the valve. A 9100SXT is a twin-tank valve, so a single-tank head cannot replace it.

## What to Tell the Dealer

Have these ready when you call:

- the valve (2510SXT, 5810, 5812 or 9100SXT) and, for a 9100, which tank the display shows in service;
- the exact code as displayed, including any dashes or ER;
- whether it appeared after a power cut, a programming change or nothing obvious;
- whether the motor runs, how long for, and where the valve was in its cycle;
- whether the drain was running and whether the softener is now in bypass;
- what happened after one unplug and replug, or after a manual regeneration for code 2.

Fleck error codes are a short list once you know which manual you are reading. Code 3, Master Programming and any code that comes back belong to the dealer; our guide to [when to call a softener technician](/blog/when-to-call-a-water-softener-technician/) covers the wider picture.
