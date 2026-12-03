---
title: "RainSoft Water Softener Troubleshooting: EC5 Messages, Salt and Service"
seoTitle: "RainSoft Water Softener Troubleshooting: EC5 Alarms & Salt"
seoDescription: "RainSoft water softener troubleshooting from the EC5 manual: what LOW SALT, NO SALT and MOTOR/SWITCH mean, what you can check, and what needs the dealer."
excerpt: "A RainSoft EC5 tells you a lot on its screen, and its owner's manual has a seven-line troubleshooting table, but most of the fixes in that table end with \"call your RainSoft Dealer.\" This guide reads the messages, explains why the salt level number can be wrong, sorts every symptom in the manual into what you can check yourself and what goes to the dealer, and shows which home repairs put the lifetime warranty at risk."
date: "2026-12-03"
author: "Irfan Nasim"
category: "Softener Troubleshooting"
featuredImage: "/diagrams/rainsoft-water-softener-troubleshooting-featured.svg"
ogImageAlt: "Illustration of a RainSoft EC5 control panel showing a LOW SALT system alert beside the three EC5 alarms: LOW SALT, NO SALT and MOTOR/SWITCH"
faqs:
  - question: "Why is my RainSoft water softener not using salt?"
    answer: "The EC5 owner's manual lists four causes when the system fails to use salt: a plugged or restricted drain line, a plugged injector, inlet water pressure below the 20 psi minimum, and no water in the brine tank. You can check the drain line for kinks and crimps yourself. The manual sends the injector, the pressure and the dry brine tank to the dealer. Also check that the salt has not formed a hard crust over an empty space, because the EC5's salt level is a calculated number and will keep counting down whether or not salt is actually dissolving."
  - question: "How do I reset a RainSoft water softener?"
    answer: "The EC5 manual does not describe a reset procedure, and it does not need one for most messages. A power cut is only logged as a POWER LOSS event; the control keeps time for at least 72 hours and keeps its settings. A NO SALT alarm clears once you add salt and set the salt level to match the tank. A MOTOR/SWITCH alarm means the motor could not drive the valve to its position during regeneration, and the manual says it needs a trained technician, so unplugging the unit will not fix it."
  - question: "Why is my RainSoft softener beeping?"
    answer: "The beep is almost always the low salt alarm. If Low Salt Alert is set to ON, the EC5 sounds a tone for one hour, starting at the Salt Audible Time in the Salt Settings menu, once the salt level drops to 30 pounds or less. If nobody responds, it stops after an hour and sounds again at the same time the next day. Add salt, then set the salt level on the screen and press ENTER to save it."
  - question: "How do I manually regenerate a RainSoft EC5?"
    answer: "From the home screen press any button to open the Main Menu, choose START REGENERATION, then Regenerate Now and YES. The screen shows SYSTEM: REGEN IN 10 and counts down for 10 seconds, and pressing any button in that time cancels it. A manual regeneration always uses the maximum salt dose for the unit and starts with the brine fill and a two-hour wait, so the backwash begins about two hours later."
  - question: "What kind of salt should I use in a RainSoft water softener?"
    answer: "The EC5 manual allows water softener block salt, bag salt (pellet, crystal or solar) or potassium chloride, as long as it is clean, high purity or labelled for water softeners. It says not to use rock salt for melting ice, very fine granulated salt, or blocks sold as cattle licks, because their impurities or fine grains can clog the brine system. Tell the control which salt type and form you use under Configure Settings, Salt Settings."
  - question: "Can I repair my RainSoft softener myself without voiding the warranty?"
    answer: "Some checks are clearly yours: power, clock, bypass position, salt and the drain line. The lifetime warranty in the EC5 manual is void if non-RainSoft parts are used, if the equipment is not installed and operated according to the instructions, or if the manufacturing date on a part is removed or made illegible. It does not cover labor. So a generic replacement injector, motor or valve part can cost you the warranty, and a covered repair still means paying for the visit."
---

**RainSoft water softener troubleshooting starts on the EC5's screen.** Open System Information and read System Alerts and Alarm History. LOW SALT and NO SALT mean you need to add salt and set the salt level. POWER LOSS needs nothing. MOTOR/SWITCH means the valve could not move into position, and RainSoft says a trained technician must fix that. For every other symptom, the owner's manual's own table lets you check power, clock, bypass and drain line. Everything else in that table goes to your dealer.

That last point is the real shape of the problem. The EC5 is sold and serviced through independent dealers, and its manual is written that way. Everything below comes from the RainSoft [EC5 Series owner's manual](https://www.rainsoft.com/wp-content/uploads/2022/08/16842-Rev-J-EC5-English_Spanish-Owners-Manual.pdf) (part 16842, revision J). If your softener has no screen and arrow buttons, it is an older model with a different manual. RainSoft lists its manuals on its [owner's manuals page](https://www.rainsoft.com/owners-manuals/).

## Read the Screen Before Anything Else

Press any button on the home screen to open the Main Menu, then choose **SYSTEM INFORMATION**. Four items in that menu matter for troubleshooting:

- **System Alerts** shows any alert active now.
- **Alarm History** shows the date and time of the most recent alarms.
- **System Settings** shows the model, serial number, installation date, the water hardness setting and the iron level the dealer entered. You can only view them here, not change them.
- **Dealer Info** shows your dealer's name, phone number and email address.

These are the messages the manual describes, and what each one asks of you:

| Message | What triggers it | What to do | Who |
|---|---|---|---|
| **LOW SALT** | The salt level falls to 30 lb or less | Add salt, then set the salt level on the screen | You |
| **NO SALT** | The salt level reaches 0. It replaces LOW SALT and stays until you act | Add salt and adjust the salt level, then consider a manual regeneration | You |
| **POWER LOSS** | Power went off. The control records when it was lost and when it came back | Nothing. The control keeps time for at least 72 hours, keeps its settings, and recovers a regeneration that power loss interrupted | Nobody |
| **MOTOR/SWITCH** | The motor could not drive the valve to its proper position during regeneration | The manual calls this a serious issue with the drive assembly or valve | Trained technician |
| **DRINKING WATER, FILTER, AIRMASTER, OTHER** | Another RainSoft system the EC5 is set to monitor needs service | Book its service | Dealer |
| **SYSTEM: REGEN IN 10** | Someone chose Regenerate Now | A 10-second countdown. Pressing any button cancels it | Nobody |

The EC5 manual lists no numbered error codes of the kind Fleck, Clack or Culligan valves use. If you are comparing it with another brand's code, [our guide to softener error codes and blank displays](/blog/water-softener-error-code-or-blank-display/) covers those. A completely dark EC5 screen is a power question first: the control runs from a plug-in DC power supply, and the manual's first fix for a softener that will not regenerate is to connect it to a constant power source.

## Four Things an EC5 Does That Look Like Faults

**The motor runs about two hours before the set regeneration time.** That is normal. The EC5 uses what RainSoft calls proportional brining. It works out how much capacity your water use has consumed, moves the valve to refill the brine tank about two hours early with just enough water to dissolve the salt needed, then goes back to normal service and waits. The real regeneration starts at the programmed time, 2:00 AM by default.

![Timeline of a RainSoft EC5 regeneration night from the owner's manual example: brine fill at midnight, two-hour brine makeup, then backwash, brine draw and fast rinse](/diagrams/rainsoft-ec5-regeneration-night-timeline.svg "The early motor noise is the brine fill. The water only goes unsoftened in cycles 3 to 5")

**Hard water from a tap in the small hours.** During backwash, brine draw and fast rinse, any water you use bypasses the tank completely and is untreated. The manual says the whole sequence from backwash to fast rinse takes one to two hours in most cases. A dishwasher or shower set to run then gets hard water.

**Regeneration only once or twice a week.** The manual calls one to two a week typical, and an automatic regeneration never happens more than once a day. Water use, hardness and other factors change that.

**Odd numbers in System Stats on a new install.** Average water use, average weekly salt and regenerations in the last 28 days take three to four weeks of normal use to mean anything, according to the manual.

Cloudy ice cubes are not a fault either. The manual puts them down to air released as the water freezes, which has nothing to do with the softener.

## The Salt Level Is a Count, Not a Measurement

The SALT LEVEL screen does not look into the tank. You set a level to match the salt you see against the numbers on the brine tank, and the computer subtracts the salt it calculates each regeneration used. The manual does not describe any sensor that checks the real salt. So the number is only as good as what you last entered and what actually dissolved.

![RainSoft EC5 salt level scale from 0 to 5 at 50 pounds per level, with the bag and block salt maximums, the LOW SALT alert at 30 pounds and the NO SALT alarm at zero](/diagrams/rainsoft-ec5-salt-level-scale-and-alerts.svg "The alerts fire on the calculated number, so it has to be set right after every fill")

Three ways that number goes wrong:

1. **The new level is never saved.** After adding salt, open SALT LEVEL, use the up and down arrows to match the level in the tank, and press **ENTER**. Leaving the screen with the LEFT button does not save the change, and the alerts keep counting down from the old figure.
2. **Block salt stacked the wrong way.** The manual's stacking figures show the standard tank holding 200 lb of block salt at level 4.0 when the blocks are stacked correctly, but only 150 lb at the same 4.0 level when they are not. Stack them wrongly and the screen starts 50 lb too high.
3. **Salt that is not dissolving.** If the salt has formed a hard crust over an empty space, little or no brine is made, yet the control keeps subtracting salt on paper. Probe it before trusting the screen; [how to find and break a salt bridge](/blog/water-softener-salt-bridge/) shows how.

Get the salt itself right, too. RainSoft allows block salt, bag salt or potassium chloride, as long as it is clean, high purity or labelled for water softeners. Rock salt for melting ice, very fine granulated salt and blocks sold as cattle licks are out, because dirt or fine grains can clog the brine system. Set **Salt Type** (sodium or potassium) and **Salt Form** (bag or block) under Configure Settings, Salt Settings. Potassium chloride gives less capacity per pound, and the computer adjusts for it only if you tell it. If you mix bag and block salt, the manual says to keep the form set to bag salt, and it does not recommend mixing at all on the EC5 150 and larger. A full tank of both leaves too little room for the water that makes the brine.

The manual asks you to keep at least 15 to 30 lb of salt in the tank at all times. The standard tank holds up to 250 lb of bag salt or potassium chloride (level 5.0) or 200 lb of block salt (level 4.0).

## The Manual's Seven Symptoms, Sorted by Who Can Act

The EC5's troubleshooting guide is one page with seven symptoms. Here it is in full, with the owner checks separated from the jobs the manual hands to the dealer:

| Symptom | Causes the manual lists | What you can check | What goes to the dealer |
|---|---|---|---|
| Fails to regenerate automatically | Intermittent or dead power source; not counting gallons | Plug the power supply into a constant power source | The meter not counting gallons |
| Regenerates at the wrong time | Computer set wrong; daylight saving; maximum capacity exceeded | Reset the time and regeneration hour; set auto daylight saving ON; use less water until the regeneration finishes | Nothing listed |
| Poor water quality | Raw water changed; bypass open; power disconnected | Close the bypass; plug in the power supply | A new water analysis |
| Loss of water pressure | Low pressure to the unit | Put the softener in bypass. If pressure is still low, the cause is not the RainSoft | Service if pressure recovers in bypass |
| Too much water in the brine tank, or salty water | Plugged drain line; dirty brine valve; low inlet pressure; plugged injector | Check the flow to the drain and look for crimps in the drain line | Brine valve, injector, inlet pressure |
| Fails to use salt | Plugged drain line; plugged injector; inlet pressure under 20 psi; no water in the brine tank | Check the drain line as above | Injector, pressure, dry brine tank |
| Constant flow to the drain | Foreign material in the valve; excessive pressure | Have a pressure regulator installed | Valve cleaning |

Two numbers from the installation pages help with the pressure rows. The EC5 needs at least 20 psi and is limited to 120 psi, with 60 psi as the best operating pressure. Because pressure often spikes at night, RainSoft recommends a pressure regulator if the daytime reading is above 80 psi. If water pressure fell after installation, [low water pressure after a water softener](/blog/low-water-pressure-after-water-softener/) walks through the same bypass test in more detail. If the drain runs and will not stop, [why a water softener keeps draining](/blog/water-softener-constantly-draining/) explains what that costs while you wait for service.

Two owner jobs from elsewhere in the manual also belong on the list:

- **Sanitizing.** Mix 3/4 cup of unscented 5.25% household bleach with 1 quart of water, pour it into the brine well, and start a manual regeneration. Never pour undiluted bleach into the conditioner. The general method is in [how to sanitize a water softener](/blog/how-to-sanitize-a-water-softener/).
- **Iron.** For small amounts of iron, use a salt containing iron remover or add RainSoft's conditioner cleaner when you add salt. Take care with any cleaner containing nitric acid or other strong oxidizing agents. For an excessive amount of iron, RainSoft recommends an [iron filter before the softener](/blog/iron-filter-before-water-softener/).

**Manual regeneration as a recovery step.** After running out of salt, a manual regeneration is what the manual intends: it always uses the maximum salt dose for the unit. Choose START REGENERATION, then Regenerate Now and YES. It begins with the brine fill and a two-hour wait, so the backwash starts about two hours later. To schedule it with **Start Regen Later** instead, set a time more than two hours ahead if you want it within the next 24 hours, because cycle 1 has to start two hours before the time you set.

## Why RainSoft Water Softener Troubleshooting Ends at the Dealer So Often

Most rows above end with the dealer, and the warranty explains why. The limited lifetime warranty printed at the back of the EC5 manual sets conditions that decide which repairs you should attempt:

- **Genuine RainSoft parts must be used.** Failure to use them "will void the warranty and certifications." A generic injector or motor from a parts website is exactly that risk.
- **The warranty is void if the equipment is not installed and operated according to instructions.** That covers the salt rules above as well as the plumbing.
- **Labor is not included.** A covered defect can still bring a nominal charge for labor, handling and packing, plus any increase in the part's retail price.
- **Freezing damage is excluded.** The manual says the EC5 can only be installed outdoors in climates that never freeze.
- **Do not remove labels.** The warranty is void on any part whose manufacturing date has been removed or made illegible.

The claim route has three steps. First ask the dealer that sold you the system. If you are not satisfied, notify RainSoft's Customer Service Manager. If RainSoft cannot arrange local service, you send the defective part, or the whole unit, to the manufacturer, freight prepaid, with proof of purchase and a copy of the warranty. The [RainSoft water softener review](/blog/rainsoft-water-softener-review/) sets out the rest of the warranty's conditions, including first-owner-only cover, and the [guide to reading a water softener warranty](/blog/how-to-read-a-water-softener-warranty/) shows how to weigh terms like these.

The manual itself says the regeneration valve body is designed to last a lifetime but may need its moving parts cleaned and lubricated from time to time, depending on water quality and how often it regenerates. RainSoft hands that job to the dealer, who has the parts.

## What to Have Ready When You Call

A dealer visit is paid labor, so arrive at the phone call with the answers that shorten it:

1. **Model and serial number**, from System Information, System Settings.
2. **The message and when it appeared**, from System Alerts and Alarm History.
3. **Last Regen Date, Gal Since Last Regen, Avg Weekly Salt and Regens Last 28 Days**, from System Stats.
4. **Which row of the troubleshooting table matches**, and what you already checked: power, clock, bypass, drain line, salt.
5. **A hardness test of the softened water.** The manual mentions a supplied hardness test strip and says more are free from RainSoft.

If the dealer that sold the system has closed or cannot be found, the manual directs owners to RainSoft Customer Service at 1-800-860-7638 or to rainsoft.com for the nearest authorized dealer. For a symptom that is not on RainSoft's list, the [not-using-salt diagnosis](/blog/water-softener-not-using-salt/) and its index of other softener faults are the next place to look, with the warranty conditions above in mind before you open the valve.
