---
title: "Aquasure Harmony Troubleshooting: Aquatrol Settings and Faults"
seoTitle: "Aquasure Harmony Troubleshooting: Aquatrol Settings & Faults"
seoDescription: "Aquasure Harmony troubleshooting from the owner's manual: the 8 Aquatrol screens, two defaults that cause trouble, RESET, and the 10 faults sorted."
excerpt: "Most Aquasure Harmony problems start in the Aquatrol menu, not in the valve. This guide walks the eight programming screens exactly as the owner's manual prints them, flags the two factory defaults that catch new owners, explains RESET and the power-cut behaviour, and sorts the manual's ten-line fault table into what you can check and what goes to Aquasure."
date: "2026-12-04"
author: "Irfan Nasim"
category: "Softener Troubleshooting"
featuredImage: "/diagrams/aquasure-harmony-troubleshooting-featured.svg"
ogImageAlt: "Illustration of an Aquatrol softener control display reading 11:30 and SET- 1TIME above the Settings, Up, Down and Cycle buttons"
faqs:
  - question: "How do I program an Aquasure Harmony water softener?"
    answer: "Press the Settings button and the Up button together. The screen shows SET- 1TIME. Set the hour and minutes on the 24-hour clock, then press Settings to move on. At SET- 2TYPE choose TYPE- TM (Meter Delay), which the manual recommends. At SET-3 C-U choose GAL, then enter the gallons from the manual's worksheet. Press the Cycle button to save and return to service. The manual says SET-4 to SET-8 are preset at the factory and should be left alone unless your setup needs something special."
  - question: "Why does my Aquasure Harmony regenerate every three days?"
    answer: "It is probably still in Timer mode, which is the factory default regeneration mode. In Timer mode the hours override defaults to 72 hours, so the softener regenerates every three days whatever your water use, and the gallons screen is not even shown. Open the menu, set SET- 2TYPE to TYPE- TM (Meter Delay) as the manual recommends, then enter your gallons at SET-3 C-U."
  - question: "What does RESET mean on an Aquasure softener?"
    answer: "RESET appears after power comes back on. If the outage stopped the valve partway through a regeneration, the Aquatrol control drives it back to where it was, which the manual says takes 4 to 5 minutes. Wait for it to finish, then check the time of day. RESET also appears after you restore the factory settings, in which case you need to reprogram the unit."
  - question: "How do I force a regeneration on an Aquasure Harmony?"
    answer: "With the valve in service, press and hold the Cycle button for about 5 seconds. The screen shows GOTO BW while the valve moves to backwash, then counts the backwash minutes down. A short press of Cycle in service queues a regeneration for the set regeneration time instead, shown as flashing dashes. Pressing Cycle during a regeneration ends the current step and moves to the next one."
  - question: "Why is my Aquasure water softener not using salt?"
    answer: "The manual's fault table lists a plugged brine line, a plugged injector, no water in the brine tank, low water pressure, a brine line leaking air and an internal control leak. You can check the brine line connections, look for a salt bridge, confirm inlet pressure is at least 25 psi, and watch the brine tank fill during a manual regeneration. The injector, the brine line flow control and the internal seals are parts for Aquasure support or your installer."
---

**Aquasure Harmony troubleshooting starts in the Aquatrol menu.** The manual lists the Aquatrol's factory defaults as Timer mode and 1,000 gallons, so a valve left on them regenerates on the clock, not on your water use. Press Settings and Up together, set the 24-hour clock, choose Meter Delay, select gallons and enter your worked figure. If the settings are right and the problem stays, the manual's ten-line fault table separates the checks you can make from the parts Aquasure supplies.

Everything here comes from the [Aquasure Harmony Series owner's manual](https://images.thdstatic.com/catalog/pdfImages/d3/d38453b1-ce56-4e0a-859c-27e296a759d7.pdf) (version 3.4, June 2019), which covers models AS-HS32D, AS-HS48D, AS-HS64D and the matching FM models. Screens and messages are quoted as the manual prints them. Buying questions are in the [Aquasure Harmony review](/blog/aquasure-harmony-review/).

## Two Factory Defaults Behind Many Aquasure Harmony Complaints

Check these two settings before you suspect a part.

**1. The regeneration mode is still Timer.** The manual gives the default for SET- 2TYPE as "Timer". In Timer mode the hours override defaults to 72 hours, so the valve regenerates every three days. The manual says Timer mode "will not show water capacity options", so SET-3 C-U never appears. A busy household can run out of soft water before the third night; a small one wastes salt on regenerations it did not need. The manual recommends Meter Delay instead. Our page on [metered versus timer-based softeners](/blog/metered-vs-timer-based-water-softeners/) explains the difference.

**2. The brine fill time may not match your model.** SET-8 -BF- sets how many minutes the valve refills the brine tank, and that refill water is what dissolves the salt. The manual prints the default as 012, and immediately underneath gives a table of "Brine Fill Settings in Minutes" at the medium salt curve: **6 for the AS-HS32D, 8 for the AS-HS48D and 10 for the AS-HS64D**. The manual tells you to "use the table below to determine the proper BF setting for your unit." Read what your valve shows at SET-8. If it does not match the table for your model, set it to the table value or ask Aquasure which one your valve was built for. A longer fill means a bigger salt dose each time.

## The Aquatrol Menu, Screen by Screen

The control has four buttons. The manual calls them the Setting button, the Up and Down buttons and the Cycle button.

- **Settings and Up pressed together** open the programming menu.
- **Settings** confirms the value on screen and moves to the next step.
- **Up and Down** change the value.
- **Cycle** saves the settings and returns the valve to service.

![Aquasure Harmony Aquatrol programming menu showing screens SET-1 to SET-8 with their factory defaults and the order of the regeneration cycles](/diagrams/aquasure-harmony-aquatrol-programming-menu-map.svg "Only the first three screens are yours to set. SET-5 to SET-8 are also the order a regeneration runs in")

**SET- 1TIME: time of day.** The hour flashes first, then the minutes. The default is 12:00, and the manual marks the clock as 24-hour. Enter the afternoon as 13:00 to 23:59. If you set 2:30 when it is really 2:30 in the afternoon, the valve's 2:00 regeneration will start at 2 in the afternoon, while people are using water. "Regeneration at wrong time" is the second problem in the manual's own fault table.

**SET- 2TYPE: regeneration mode.** Up and Down cycle through three options:

| Screen | Mode | What it does |
|---|---|---|
| TYPE- T | Timer | Regenerates on the hours override. No gallons screen |
| TYPE- M | Meter imm. | Regenerates as soon as the programmed gallons reach zero |
| TYPE- TM | Meter Delay | Regenerates at 2 am on the night the gallons reach zero. The manual recommends this one |

Meter Immediate can start a regeneration in the middle of the day. Our page on [what time a softener should regenerate](/blog/what-time-should-a-water-softener-regenerate/) covers why most owners want the night.

**SET-3 C-U: unit, then capacity.** Choose the unit first: GAL, L or M3. The manual recommends gallons for US customers. Then set the number, one digit at a time; the default is 01000. The Aquatrol control asks for **gallons between regenerations**, not hardness, so you do the division yourself. The manual's formula is capacity in grains divided by hardness in grains per gallon, minus 75 gallons per person. Its own example: a 32,000-grain unit, 25 gpg and three people gives 1,280 minus 225, so 1,055 gallons. If your water report gives hardness in ppm or mg/L, the manual says to divide by 17.1 first. The [water softener settings calculator](/blog/water-softener-settings-calculator/) works the sum through line by line, and the review explains why we plan from a realistic capacity rather than the box rating.

Check the unit beside the number before you save. The manual's own display examples show figures such as "60 M3". If the unit is set to L or M3, a gallon figure is read in liters or cubic meters and the valve counts to the wrong total.

**SET-4 to SET-8: leave them alone.** After the gallons, the manual says you may press the Cycle button to finish, because settings 4 to 8 "has been pre-set from the factory and are only meant for special application that requires customized settings." They hold the regeneration time (02, meaning 2 am) and hours override, then the cycle times: backwash 015, brine 060, rapid rinse 010 and brine fill 012 minutes. The brine fill check in the previous section is the one exception worth making.

## Reading the Service Screen

What the Aquatrol shows between regenerations depends on the mode:

- **Timer:** the current time, the time remaining to the next regeneration, and the days of the override, shown in the manual as "02:18 01-D".
- **Meter Immediate:** the current time and the treated water remaining.
- **Meter Delay:** the current time, alternating with the treated water remaining. Once the water remaining reaches zero, the screen shows the regeneration time instead, so the unit is waiting for its regeneration, not stuck.

Three things on this screen are not faults:

1. **The screen goes dark.** The backlight switches off after one minute without a button press. Any button lights it again. A screen that stays blank after a button press is a power question. Start at the outlet and the transformer, then use our [guide to blank softener displays](/blog/water-softener-error-code-or-blank-display/). The manual lists no numbered error codes for the Aquatrol control.
2. **Flashing dashes beside the time.** That is a queued regeneration, set with one press of Cycle. It runs at the regeneration time, or on the next day if that time was missed. In Meter Delay mode it runs when either the water or the time counts down to zero, whichever comes first.
3. **Treated water remaining falls fast.** The meter counts every gallon, including a running toilet or a leak. Our [hardness setting guide](/blog/how-to-set-hardness-on-a-water-softener/) shows how to compare the count with your household's use.

## After a Power Cut: RESET and the Clock

The manual says all program settings are kept in permanent memory. The valve position, the step of any regeneration in progress and the time of day are stored too. When power returns mid-regeneration, the valve drives back to where it stopped, which takes 4 to 5 minutes. The screen reads **RESET** while it finds its position. Leave it alone until that finishes.

Then look at the clock. The manual also says the current time needs resetting at power-up, and its fault table blames a wrong regeneration time on a "Timer improperly set, due to power failure", with the fix "Reset timer". Open the menu, set SET- 1TIME again, and press Cycle. If your settings themselves vanish after outages, see [why a softener loses its settings](/blog/water-softener-keeps-losing-settings/).

## Forcing a Regeneration to Test the Brine System

A manual regeneration is the best owner-level test the Aquatrol allows, because the manual's start-up procedure shows you what to watch at each step.

- **Immediate regeneration:** with the valve in service, press and hold Cycle for about 5 seconds. The screen shows "GOTO BW" while the valve moves, then the backwash minutes count down, as in "015 BW".
- **Moving on:** pressing Cycle during a regeneration ends the current step and sends the valve to the next. A skipped step means an incomplete regeneration, so let a full one run afterwards.
- **Stopping:** the manual shows a two-button press, by icon only, that stops the regeneration. The screen reads "GOTO SR" as the valve returns to service.

The cycles run backwash (BW), brine draw (BD), rapid rinse (RR) and then brine fill (BF). During the brine fill, the manual tells you to remove the brine well cap and check that the water level in the brine tank is rising. If water flows to the drain during backwash and rinse but the brine tank never fills, you have narrowed a "not using salt" problem down to the brine side. Our [water softener not using salt guide](/blog/water-softener-not-using-salt/) takes it from there.

## The Manual's Ten Faults, Sorted by Who Can Fix Them

The "System Troubleshoot" table on page 26 lists ten problems. Several corrections mean opening the valve: injector, brine valve, seals, spacer, piston and timer. The Harmony is sold online rather than through dealers, so those go to Aquasure support or the plumber who installed it. Only the last line of the table actually says "Call dealer". This is how the ten sort out.

| Manual's problem | What you can check | Aquasure or your installer |
|---|---|---|
| 1) The control fails to regenerate automatically | Power at the outlet and the transformer. The manual's fixes are "Reconnect the meter cable" and "Replace the transformer". Check the cable only where you can see it without removing a cover | Electronic controller or sensor damaged |
| 2) Regeneration at wrong time | Reset the clock, using the 24-hour format | None |
| 3) Loss of capacity | Re-enter the gallons if your hardness has gone up. Keep salt in the tank, break up any bridge, clean the tank yearly, and make sure the refill water covers the grid plate | Resin fouling, channeling, distributors, internal leak, resin damaged by chlorine, bed depth |
| 4) Poor water quality | Everything in row 3, plus the bypass. The fix for "Bypass is open" is "Close the bypass" | Service flow too slow or too high |
| 5) Excessive salt use | The only salt-related setting is the brine fill time at SET-8. Check it against the table for your model | Excess water in the brine tank (row 7) |
| 6) Loss of water pressure | Nothing in the manual's table | Fouled inlet pipe, fouled resin, backwash problems |
| 7) Excessive water in brine tank | The drain line: no kinks, sags or blockage, and the air gap at its end | Drain flow control, brine valve, injector |
| 8) Softener fails to brine draw | Brine line connections and the line itself; inlet pressure of at least 25 psi; whether the brine tank has water, and that the safety float in the brine well is not stuck | Injector and screen, brine line flow control ("B.L.FC"), internal seals |
| 9) Control cycles continuously | None | "Faulty timer", fix "Replace timer" |
| 10) Continuous flow to drain | Put the bypass in the bypass position to stop the water while you wait | The manual: "Call dealer. Clean valve, rebuild unit" |

Notes on the owner column:

- **Salt.** The manual allows only extra coarse or crystal softener salt that is at least 99.5% pure. It rules out rock, block, granulated and ice cream salt, which carry contaminants. A hard crust over an empty space looks full but dissolves nothing; our [salt bridge guide](/blog/water-softener-salt-bridge/) shows how to find and break one.
- **Pressure.** The manual's operating range is 25 to 125 psi. Low inlet pressure appears in rows 7 and 8, and the table's fix is "Increase water pressure to allow Injector to perform properly". A pressure gauge tells you which side of 25 psi you are on.
- **The drain.** The manual wants a 1/2-inch line, or 3/4-inch beyond 20 feet, with no sags, and a physical air gap of at least 1.5 inches rather than a direct connection. A plugged drain line heads the manual's causes of a [brine tank full of water](/blog/brine-tank-full-of-water-or-overflowing/), and it is the one you can see.
- **The brine line.** You connected it at install: blue locking clips at the valve, a white quick connector inside the brine well. Pull on it to check it is secure, and look for cracks that would let air in during the brine draw.

## Restoring Factory Settings, and When Not To

The manual gives a factory restore: pull out the power, hold the button the manual shows on page 23 (by icon only) while plugging the power back in, then release it. The screen shows RESET and "The system is now restored."

Use it only when the menu has been changed in ways you cannot trace. Expect the menu to return to the defaults the manual lists, including Timer mode and 01000 gallons, so work through SET-1 to SET-3 again afterwards and recheck SET-8. A restore cannot fix anything in the Aquasure column of the table above.

## Before You Call Aquasure

The manual gives Aquasure's support line as 1-800-661-0680 and the email address as support@aquasureusa.com. Have these ready:

- The model number (AS-HS32D, AS-HS48D, AS-HS64D or an FM model) and the serial number.
- Your settings: the mode, the gallons figure and its unit, and the SET-8 brine fill time.
- What the screen showed, and whether a manual regeneration sent water to the drain and refilled the brine tank.
- Your hardness and, on a well, your iron and manganese results.

That last point matters because the manual's warranty excludes resin and internal control valve parts on systems used to remove iron or manganese, or fed water with very high chlorine. The manual also says the warranty is void if the feed water breaks its limits, which include 2 ppm of chlorine or chloramine and 25 to 125 psi.
