# GHCP-Heartbeat

## Showcase website

The scrolling site uses artwork-only crops so slide text is not repeated beside
the accessible HTML content. Complete original slides remain available in pitch mode.

Narration prefers recognised female British or Australian system voices, at a
relaxed speaking rate and their natural pitch. Use the **Voice** selector in pitch
mode to change it. Voices are supplied by the browser and operating system, so
availability and vocal character vary by device. American voices are excluded;
if no recognised female voice is available, choose another non-American English
voice explicitly or leave narration off.

Plan
PROJECT HEARTBEAT — Giving Orbit an Immune System
Tasks
Reviewing HEARTBEAT plan
Building optional demo notebooks
Waiting for 'Reviewing HEARTBEAT plan' to finish
Building heartbeat globe visual
Waiting for 'Reviewing HEARTBEAT plan' to finish
Publishing MkDocs microsite
Waiting for 'Building optional demo notebooks' and 'Building heartbeat globe visual' to finish
Verifying reference links
Designing the 12-slide deck
Waiting for 'Reviewing HEARTBEAT plan' and 'Verifying reference links' to finish
Rehearsing timing and Q&A
Waiting for 'Designing the 12-slide deck' to finish
COMSSA Hackathon 2026 · Domain 1: Orbital · Challenge I: Junk Jam Plan only. Nothing is implemented. Optional showpiece build is in §12.

0. TL;DR
Challenge	Domain 1, Challenge I: Junk Jam (protect satellites from debris; don't create more debris; hardware can be delivered to orbit)
Big idea	Orbital debris is an epidemic (a cascade with a reproduction number, R). Orbit has no immune system. Build one: SENSE · SAVE · SHEPHERD, run by one brain that triages by reproductive value, governed as a commons.
Hero line	"Orbit doesn't need a janitor. It needs an immune system."
Motif	A heartbeat (ECG line) that becomes the orbital ring. A persistent R gauge falls from red to green across the deck.
Moral core	The people who launched least depend on orbit most (early warning, crops, comms). Orbit is a commons. The system is built to retire itself and refuses to cure space pollution by polluting the sky.
Honest novelty	Each organ has heritage. The system is new: fleet-wide retrofit "heartbeat", satellites-as-seismometers, reproductive-value dispatch, and a community-owned governance trust.
1. Why Junk Jam (not Thread the Needle)
Scale of life-saving impact. Junk Jam protects the whole orbital infrastructure behind early warnings, climate data, food forecasts and comms. Thread the Needle is one Titan mission; the benefit is scientific, not life-saving.
Room for creativity. Thread the Needle is mostly trajectory optimisation under uncertainty. Junk Jam asks for a design, which suits a pitch that needs visual and emotional wow.
It hits every clause of the brief.
"Collision avoidance alone is insufficient" → we add sense, save, shepherd.
"Large inactive satellites… destroying one creates more debris" → push, don't grab/cut.
"Upgrades must be carried out in space" → the Guardian Patch is an in-orbit retrofit.
"Assume hardware can be delivered" → Patches and Shepherds are launched.
The dataset's debris-parent fields enable lineage forensics and fair cost allocation.
2. The Idea in One Page
Diagnosis. Kessler's cascade (1978) is mathematically an epidemic of collisions: an infection (collision) creates carriers (fragments) that cause more infections. Epidemics have a reproduction number R; above 1 it grows, below 1 it dies out.

The insight that makes it actionable (NeurIPS 2026, "A Reproduction Number for Orbital Debris"):

≥97% of the cascade's sensitivity sits at 700–1,500 km, where fragments persist for decades to centuries.
Shells below 600 km hold 71–73% of catalogued objects but <0.4% of that sensitivity.
Removing 2,000 objects where collisions are most frequent lowers R by ≤0.02%. Removing them by reproductive value lowers it by 40–83%.
Our own physics check (§4.3) agrees: drag sails work low and fail high, and the risk lives high.

The system: three organs and one brain
Organ	Job	What it is
SENSE (nervous system)	Hear the invisible	A Guardian Patch on every satellite feels micro-impacts and breakup shock-waves. 100,000 satellites become a "debris-quake" network, like Android phones became an earthquake network. Output: a free Debris Weather forecast.
SAVE (antibodies)	No satellite dies into junk	The Patch watches the host's heartbeat locally (not via a ground link). On verified death: make safe → call for help → come home (sail where drag works, tow where it doesn't). New satellites are born immune (passivation, grapple fiducials).
SHEPHERD (white cells)	Remove super-spreaders without breaking them	Ion-beam Shepherds push giant derelicts contactlessly. Remora tugs (gecko-adhesive pads) touch, tow, let go. No capture, no cutting, no new debris.
BRAIN	Decide who matters most	Orbital Epidemiology Engine: ingests the object catalogue (satellites.csv) and ranks every object by reproductive value (not size or collision frequency). Outputs the Patient List, dispatch order, and a live R gauge.
COMMONS	Make it fair and durable	Orbital Commons Trust hosted by the ISO. Community-owned ground nodes, free life-line tier, polluter-scaled "Immunity Premium", public telemetry, self-retiring fleet.
Why it's life-saving
Satellites carry early warnings (UN: 24 h notice can cut damage by up to 30%; Early Warnings for All targets universal coverage by end-2027) and about 60% of the 54 Essential Climate Variables are monitored from space.
Dead satellites are bombs with long fuses. Resurs-P1 (decommissioned 2021) broke up in June 2024 about 60 km below the ISS and sent nine people to their lifeboats.
A runaway cascade could cage humanity on Earth, cutting off the satellites we depend on and the launches we'd need for planetary defence.
3. Why It's New (and honest about prior art)
Judges are experts. Overclaiming will cost more than it gains. Claim the system, credit the parts.

Component	Prior art (credit on stage / in Q&A)	What's new in HEARTBEAT
R-number framing and reproductive-value triage	NeurIPS 2026 paper (above); Kessler 1978; Liou & Johnson 2006 (remediation needed); Liou, Johnson & Hill 2010 (removal scenarios of 2 and 5 objects/yr); McKnight 2021 "Top 50"	Turn it into an operational dispatch engine tied to hardware and a live gauge; add lineage forensics from the dataset's parent-satellite fields
Satellites as sensors	DRAGONS impact sensor (ISS); Sentinel-1A hit found from power/attitude telemetry (2016); Android Earthquake Alerts (Science 2025)	A fleet-wide, crowd-sensed "debris-quake" network with open Debris Weather alerts
Deorbit devices	Drag sails flown (InflateSail, ADEO); RemoveDEBRIS (2018–19)	Heartbeat-triggered, retrofit-able, locally-sensed fail-safe with multi-key false-alarm protection; born-immune standard
Rendezvous / grapple	ADRAS-J 15 m approach (2024); ELSA-d; gecko gripper (ISS)	A beacon/fiducial on every Patch turns uncooperative targets into cooperative ones, the main cost driver of removal
Contactless removal	Ion Beam Shepherd (Bombardelli & Peláez 2011); EU ALBATOR project	Used as the "giants" tool, dispatched by reproductive value, under a public-ledger, consent-first protocol
Governance	Orbital-use fee proposal (PNAS 2020); Ostrom on commons	Community-owned nodes and non-spacefaring-majority seats in a single operating body
Safe phrase for the stage: "Every organ exists. Nobody has built the body."

4. How It Works (feasibility story)
4.1 Guardian Patch (strawman for sizing; targets to validate)
Tier A — Retrofit (existing satellites)	Tier B — Born-immune (new builds)
Mass	~1.5–3 kg bolt-on	Integrated; <1% of satellite mass
Sensing	MEMS accelerometer + piezo acoustic + gyro (tumble)	Same, plus bus telemetry fusion
Heartbeat link	Short-range local link (optical/UWB) to host beacon; independent solar cell and battery	Native bus interface
Death verdict (3-key)	Local heartbeat lost for N orbits AND no valid owner token AND ≥2 peer satellites concur via cross-link	Same
Last breath	Beacon + retro-reflectors + stop transmitting interference; call dispatch	Passivation: vent propellant, safe batteries, spin-down
Come home	Deployable drag sail (area scaled to mass) or request tow	Same, plus standard grapple/docking interface
Grace period	30–90 day owner recovery window before irreversible steps (assumption)	Same
Why local sensing matters: the Feb 2022 Starlink loss (38 of 49 satellites after a geomagnetic storm) and the 2025 CRASH Clock (2.8 days to a catastrophic collision if manoeuvres stop; 121 days in 2018) show that ground-link-dependent safety is fragile.

4.2 Shepherd and Remora
Shepherd: published concept (Bombardelli & Peláez, 2011) deorbits a 5-tonne object from 1,000 → 300 km in ~7 months with a spacecraft of <300 kg (preliminary; structure mass assumed 150 kg), using two ion engines so the shepherd's own thrust is balanced.
Strawman fleet: ~12 Shepherds at ~1 derelict per shepherd-year (assumption, including transfers) → ~12 per year → the "Top 50" by reproductive value in ~4–5 years. This is the same order of magnitude as the 2–5 objects/yr removal scenarios modelled by Liou, Johnson & Hill (2010).
Remora: small tugs with gecko-inspired adhesive pads for touch-tow-release on flat panels and curved bodies (Stanford/JPL; parabolic flights and ISS tests).
Open problem (be candid): tumbling targets. Mitigation path: inspect first (ADRAS-J-style fly-around), use contactless detumble (ion-beam torque and electromagnetic detumbling research), phase-gate each step.
4.3 Our own physics check (back-of-envelope; code kept in session files/decay.py)
NRLMSIS 2.x densities (pymsis), circular orbit, drag-only, mid-cycle solar flux (F10.7 = 150), C_d = 2.2, averaged over 4 local times × 3 longitudes × 3 latitudes. Treat as order-of-magnitude (±~3× across the solar cycle).

Years to decay to 200 km:

Altitude	300 kg sat, 2 m² (bare)	+ 5 m² sail	+ 20 m² sail	9 t rocket body, ~25 m² avg
500 km	2.8	0.8	0.3	7
600 km	13	3.8	1.2	32
700 km	55	16	5	132
800 km	189	54	17	454
900 km	>500	149	47	>500
1,000 km	>500	335	107	>500
Solar-cycle spread for the "+5 m²" column: at 600 km, 34 y (solar min) vs 1.7 y (solar max); at 700 km, 139 y vs 6.3 y. Takeaway: sails are a sub-600 km tool. The cascade lives at 700–1,500 km → above ~700 km you need a push. That is why Shepherds exist.

4.4 Energy: why "1–10 cm" is the killer band
A 1 cm aluminium sphere (1.4 g) at 10 km/s carries ~70 kJ, about a 1.5-tonne car at 36 km/h, concentrated in a point (our calculation). ESA estimates ~1.5 million objects of 1–10 cm and ~230 million of 1 mm–1 cm (MASTER-8, Feb 2026). Almost none are tracked → avoidance alone cannot work. The only robust strategies are to stop creating them (Save), remove their parents (Shepherd), and forecast the weather (Sense).

4.5 What success looks like (targets to be validated by the demo)
R < 1 in the 700–1,500 km shells and held for 10 years.
Zero new fragmentation events from Patched or born-immune satellites.
Satellites lost per year falling decade-on-decade.
Debris-quake alert latency of seconds to minutes.
5. Judging-Criteria Map
Criterion	Where we win
Research and context	ESA MASTER-8 numbers; Kessler 1978; Liou & Johnson 2006; Liou, Johnson & Hill 2010; McKnight 2021; NeurIPS 2026 R-number; CRASH Clock; real breakups (Resurs-P1 2024); own decay calculation
Creativity	Orbit-as-patient metaphor that is also real maths; satellites-as-seismometers; "defibrillator, not kill switch"; self-retiring fleet
Feasibility	Heritage ladder (slide 10); sizing in §4; risk register in §10; phase-gated roadmap
Overall presentation	One motif (heartbeat), one gauge (R), three-beat structure, soundbites, callback open/close
People	Commons Trust, community-owned nodes, free life-line tier, fair labour, non-spacefaring majority seats, consent-first
Future (10+ yr)	R<1 for a decade then stand-down and recycle; born-immune standard; guardrails against reentry pollution and weaponisation
6. Assumptions (the brief says to state and justify them)
ISO authority. The ISO (New York) can convene a standard and host the Trust. Justification: scenario names it as the working partner.
Delivery solved. Patches, Remoras and Shepherds can be launched ("assume your hardware can be delivered").
Consent-first. Operators opt in (incentives: insurer discounts, fee rebates, mandatory for new licences under the ISO standard). Derelicts are only touched if on the ISO Derelict Registry (owner-declared dead or abandoned past a defined period), per the Outer Space Treaty (state retains jurisdiction and liability).
Dataset. satellites.csv exists as described (not in the repo yet), including parent-satellite fields for debris and orbital elements.
Physics. Standard collision modelling (kinetic-gas collision rates; NASA Standard Breakup Model-style fragment counts) is adequate for the R calculation.
2199 technology. Everything is scaled-up present science (ion propulsion, autonomous proximity operations, gecko adhesives, MEMS sensing).
Scenario numbers in the pitch (100,000 active, ~500,000 tracked, 7 s to midnight); real-world 2026 numbers as the science grounding.
One presenter. Optional two-voice split is noted per slide.
7. Art Direction (applies to all slides)
Palette: Void Navy #050816 background · Deep Indigo #0B1030 panels · Heartbeat Teal #19F0B4 = healthy · Amber #FFB020 = stressed · Crimson #FF3B5C = infected/super-spreader · Starlight #F4F7FF text · Orbit Blue #3D7BFF UI lines.
Type: Space Grotesk (headlines, bold, tight) · Inter (body) · JetBrains Mono (numbers/data).
Motif: an ECG line that morphs into orbital rings. Slide chrome pulses at ~72 BPM.
R gauge (top-right, every slide from 3 onward): needle starts red (>1) and steadily sinks to green (<1) by slide 12. Label it "illustrative" until real demo output replaces it.
Sound design: soft heartbeat under narration; flatline tone at crisis; a warm rising chord at the close; silence on the key line.
Imagery: own renders (Cesium/Three.js/Blender) or NASA/ESA public imagery with credit. Generic phone icons; no third-party logos.
Rules: ≤12 words per headline, ≤25 words on slide; one hero visual per slide; one number per idea; source footers in 9 pt.
8. Slide-by-Slide (12 slides · 7:00)
Each slide: Visual (what appears and moves) · On-slide text (the slide "transcript") · Speaker script (spoken words; ~966 words total ≈ 6:40 + beeps/pauses).

Slide 1 — FLATLINE · 0:00–0:35
Visual. Pure black. A thin teal ECG line runs left to right with three audible beeps, then goes flat. A red dot flares top-right. The flat line bends into a circle that becomes Earth's orbital ring, 500,000 pinpricks, some flashing red. Top-left: a clock showing 7 seconds to midnight. Title fades up last. On-slide text. HEARTBEAT · Giving orbit an immune system · 99 AR · 7 seconds to midnight · Domain 1: Orbital · Junk Jam Sound. Beep ×3 (72 BPM) → flatline tone → silence on "Orbit has none." Speaker script.

(Beep. Beep. Beep.) That is the sound of a healthy orbit. (Flatline tone. Pause.) And this is the sound of ours. Seven seconds to midnight. Half a million tracked objects, millions we cannot see, circling at twenty-seven thousand kilometres an hour. We didn't just fill the sky with satellites. We filled it with shrapnel. Every living system has an immune system. Orbit has none. Today I'll show you how to give it one. This is Project HEARTBEAT.

Slide 2 — LIFELINES · 0:35–1:11
Visual. Earth night-side, wrapped in a faint glowing orbital cage. Four light tiles tethered by thin light-threads to satellites: a cyclone warning on a phone in a coastal village · a farmer reading a crop advisory · a hospital clock-sync icon · a power-grid icon. Two big numbers pulse in. On "Kessler", a black-and-white title card of the 1978 paper appears and sparks cascade. On-slide text. Satellites are lifelines. · 24 h warning → up to 30% less damage · ~60% of climate variables are observed from space · 1978 · Kessler: collisions → fragments → collisions Speaker script.

Why does it matter? Because those satellites are lifelines. They are the cyclone warning that empties a coastal village in time. Twenty-four hours' notice can cut damage by thirty percent. They are the crop forecast, and the clock that keeps hospitals and power grids in step. Lose low Earth orbit and we lose the planet's early-warning system. And we know the mechanism. In 1978, Donald Kessler showed that one collision makes fragments, and fragments make collisions. A chain reaction, in slow motion, above all of us.

Slide 3 — IT'S AN OUTBREAK · 1:11–1:51
Visual. Split screen. Left: a classic epidemic network, one red node infecting neighbours. Right: the same graph morphs into concentric orbital shells with red sparks. R gauge appears top-right (needle in red). Bottom: a two-bar chart: a tiny sliver labelled "Remove 2,000 by collision frequency → R −0.02%" vs a huge teal bar "…by reproductive value → R −40% to −83%". On-slide text. Debris is an epidemic. · R > 1 = cascade · R < 1 = recovery · Pick the super-spreaders. · footer: NeurIPS 2026, "A Reproduction Number for Orbital Debris" Speaker script.

Here is the idea that changed how I see this. Debris is an epidemic. A collision is an infection. Every fragment, a carrier. And every epidemic has a number: R, the reproduction number. Above one, it explodes. Below one, it dies. Recent modelling is startling. Remove two thousand objects where collisions are most frequent, and R barely moves: two-hundredths of a percent. Remove the same number chosen by reproductive value, the true super-spreaders, and R falls by forty to eighty-three percent. We've been treating the sky like an accident scene. It's an outbreak. And outbreaks have playbooks.

(Delivery: slow down on "two-hundredths of a percent." Let the sliver sit in silence for one beat.)

Slide 4 — WHY NATURE WON'T SAVE US · 1:51–2:25
Visual. Left: four icons being crossed out in crimson: DODGE (blind to 1.5 M lethal fragments) · SMASH (more shrapnel) · SHIELD (can't armour 100,000) · ONE-BY-ONE (chosen by convenience). Right: bar chart Years to deorbit with a 5 m² sail: 500 km 0.8 · 600 km 3.8 · 700 km 16 · 800 km 54 · 900 km 149 · 1,000 km 335. A teal band under 600 km: "71–73% of objects, <0.4% of the risk". A crimson band 700–1,500 km: "≥97% of the cascade lives here." On-slide text. The risk lives high. The drag lives low. · footer: Our calculation: NRLMSIS 2.x, F10.7 = 150, 300 kg satellite; ±3× over the solar cycle. Speaker script.

So why hasn't it been cured? Dodging is blind: there are one and a half million lethal fragments, one to ten centimetres wide, that almost nothing can track. Smashing dead satellites makes more shrapnel. And the atmosphere, our free garbage truck, only works low. Our own calculation: a five-square-metre sail brings a satellite down from five hundred kilometres in under a year. From nine hundred? About a hundred and fifty. The risk lives high. The drag lives low. Nature will not save us.

Slide 5 — THE IDEA · 2:25–2:46
Visual. A luminous human silhouette built from orbital rings. Three "organs" light up in sequence with icons: ear/nerve (SENSE) · shield-heart (SAVE) · shepherd's crook with ion-plume (SHEPHERD). A brain at the head holds the R gauge. On-slide text. SENSE · SAVE · SHEPHERD · One brain: R Speaker script.

Project HEARTBEAT: three systems, one brain. SENSE: every satellite becomes a sensor. SAVE: no satellite ever dies into junk. SHEPHERD: gently remove the super-spreaders. No capture. No cutting. No new debris. And the brain, a reproduction engine, tells all three where to look, who to save, and whom to move first.

Slide 6 — SENSE · 2:46–3:15
Visual. Dark 3D globe with 100,000 tiny pulsing teal dots. One dot flares amber; a ripple spreads; neighbours blink; a translucent red debris cloud resolves with a timestamp T+00:00:07 — breakup located. Inset: a generic phone showing "Earthquake alert", captioned "98 countries · 2.5 B people with access". Second inset: the Sentinel-1A solar-array damage image (ESA, credited). On-slide text. Every satellite is a seismometer for the sky. · chips: micro-impacts · breakup shock-waves · debris weather · free to all Speaker script.

Sense. Android phones now give two and a half billion people earthquake alerts, simply by feeling the shake. We already have a hundred thousand satellites: powered, networked, in place. Give each a small Guardian Patch that feels the jolt of an impact, like the millimetre particle that struck Sentinel-1A, and we hear breakups the instant they happen. Debris-quakes. An orbital weather forecast, free to everyone, from the first second.

Slide 7 — SAVE · 3:15–3:58
Visual. One satellite with a long ECG strip across the slide. Three-panel timeline: ① HEARTBEAT (teal ECG) → ② LAST BREATH (ECG flatlines, vents, beacon blinks) → ③ COME HOME (sail unfurls, arc descends to a controlled ocean re-entry track). Left callout: Resurs-P1: decommissioned 2021 → broke up June 2024, ~60 km below the ISS → 9 people sheltered. Right callout: a 3-key verdict (local heartbeat lost · no owner token · peers concur). On-slide text. No satellite dies into junk. · Not a kill switch. A defibrillator. Speaker script.

Save. In June 2024, a Russian satellite, decommissioned three years earlier, broke apart about sixty kilometres below the International Space Station. Nine people climbed into their lifeboats. A dead satellite is a bomb with a long fuse. So every satellite gets a heartbeat. The Patch listens for it locally, not through a ground link a solar storm can cut. If it stops, and three independent checks agree, the satellite is made safe, calls for help, and comes home: by sail where drag works, by tow where it doesn't. A grace period and the owner's cryptographic key prevent false alarms. Not a kill switch. A defibrillator.

Slide 8 — SHEPHERD · 3:58–4:39
Visual (the "beauty shot"). A huge tumbling rocket body, weathered and ghostly. A slim Shepherd craft hovers off its flank with twin soft-blue ion plumes; Earth's limb glows below; a dotted spiral trajectory descends. Inset: a small Remora tug with gecko-textured pads on a solar panel. On-slide text. Push. Don't grab. · No capture · No cutting · No new debris · chips: 5 t · 1,000 → 300 km · ~7 months · <300 kg craft · Order of service: reproductive value, not convenience Speaker script.

Shepherd. For the giants, nine-tonne rocket bodies parked at eight hundred kilometres for decades, we don't grab. We don't cut. We push. A shepherd hovers a few tens of metres away and breathes a gentle ion beam on the derelict. Published physics says a five-tonne object can be walked down from a thousand kilometres in about seven months, by a craft under three hundred kilos. For lighter satellites, little remora tugs with gecko-inspired pads, tested on the space station, touch, tow, and let go. And every target is chosen not for what's easy to reach, but by the brain.

Slide 9 — THE PATIENT LIST (the brain, the demo) · 4:39–5:13
Visual. Live heartbeat globe: objects coloured by reproductive value (crimson = super-spreaders). Right panel: R vs objects treated with three curves: largest-first, most-collision-prone-first, highest-reproductive-value-first. The third plunges through the R = 1 line; the gauge swings from red to green. A "lineage" ribbon links debris to its parent satellite and mission (from the dataset). On-slide text. Treat the super-spreaders first. · R: [X] → [Y] after [N] removals (fill from demo) · Who breeds debris? Lineage from the dataset. Speaker script (demo version).

This is the patient list. We took the satellite dataset and ranked every object by what matters: its reproductive value, how many future collisions it would breed. Watch what happens as we treat them in that order. R falls from X to Y after N removals. The sky has super-spreaders. Treat them first and the outbreak breaks.

Fallback (if no demo is built): keep the slide as a static chart of the published result and replace "R falls from X to Y after N removals" with "published models show forty to eighty-three percent."

Slide 10 — THE FEASIBILITY LADDER · 5:13–5:40
Visual. A vertical ladder of mission-patch badges with status chips: FLOWN · TESTED IN SPACE · IN DEVELOPMENT · MODELLED.

Drag sails: InflateSail (2017), ADEO → FLOWN
Net, harpoon, vision-nav, sail: RemoveDEBRIS (2018–19) → FLOWN
15 m approach to a real rocket body: ADRAS-J (2024) → FLOWN
Gecko-adhesive gripper: parabolic and ISS (2017–21) → TESTED
Hit detection from telemetry (Sentinel-1A, 2016) and impact sensors (DRAGONS) → FLOWN
Ion-beam shepherd (EU ALBATOR) → IN DEVELOPMENT
R-number triage (NeurIPS 2026) → MODELLED The top rung glows: THE SYSTEM — new. On-slide text. Every organ exists. We're building the body. Speaker script.
Is it real? Every organ already exists. Drag sails have flown. In 2024, a commercial spacecraft closed to fifteen metres from a real rocket body. Nets, a harpoon, vision navigation and a sail flew in 2018 and 2019. Gecko grippers have worked on the station. Ion-beam shepherding is under development in Europe right now. None of this needs new physics. What's missing is the system.

Slide 11 — A COMMONS, NOT A COMPANY · 5:40–6:35
Visual. Three panels.

Left: a globe with community-owned ground nodes glowing across the Global South; a donut chart of the Orbital Commons Trust board in equal thirds: Operators and states · Non-spacefaring nations · Affected communities and civil society.
Centre: money-flow diagram: operators pay a polluter-scaled Immunity Premium ← insurers give discounts for immune satellites; free life-line tier → universities, small operators, island states; surplus → fleet and community nodes.
Right: a timeline Year 0 → 10+ with the R gauge sliding under 1 and fleet icons turning into "recycled stock". Bottom guardrail strip: No weapons · Public telemetry · Consent-first · Ocean-targeted re-entry. On-slide text. Orbit is a commons. · Those who launched least depend on it most. · Profit is the engine, not the destination. · Built to retire itself. Speaker script.
And who is it for? The sky is a commons. The communities that launched least, island nations, farming co-operatives, fishing fleets, depend on it most. So HEARTBEAT isn't owned by a company. It is held by an Orbital Commons Trust under the ISO, with seats for the non-spacefaring majority and for the communities who use the data. Ground nodes are community-owned, with local jobs and fair wages. Life-line alerts are free to small operators. Polluters pay in proportion to the harm they could cause, and insurers reward the immune. Profit is the engine, not the destination. And it is built to retire itself. When R stays below one for a decade, the fleet stands down, and we recycle it. No weapons. Public telemetry. We refuse to cure space pollution by polluting the sky.

Slide 12 — HEARTBEAT (the callback) · 6:35–7:00
Visual. Mirror of slide 1. Flatline → a single beep → the line rises into a steady rhythm and wraps into an emerald orbital ring. The R gauge settles in green. The clock hand steps back. End card: logo, tagline, QR code to the showpiece microsite. On-slide text. Orbit doesn't need a janitor. It needs an immune system. · 7 seconds to midnight. Let's turn it back. Speaker script.

We've spent a century treating the sky like a landfill. HEARTBEAT treats it like a living system, one we can sense, save, and heal. Orbit doesn't need a janitor. It needs an immune system. Seven seconds to midnight. Every heartbeat we add is a second we take back. (One beep.) Thank you.

Timing & trim guide
Slide	Words	Time
1	71	0:00–0:35
2	86	0:35–1:11
3	97	1:11–1:51
4	83	1:51–2:25
5	51	2:25–2:46
6	69	2:46–3:15
7	105	3:15–3:58
8	99	3:58–4:39
9	57	4:39–5:13 (incl. ~10 s demo)
10	65	5:13–5:40
11	133	5:40–6:35
12	50	6:35–7:00
Total	966	7:00
If you run long, cut in this order: the Kessler sentence in slide 2 → the "Sentinel-1A" clause in slide 6 → the gecko sentence in slide 8 → two items from slide 10. Delivery: ~145 wpm. Pause one full beat after every punchline. Gesture a "heartbeat" with one hand on slides 1 and 12. Make eye contact with judges on "Nine people climbed into their lifeboats."

9. Backup Slides (for the 5-minute Q&A)
#	Title	Content
B1	Architecture	Data flow: Patches → cross-links → ground nodes (community-owned) → Brain → dispatch / alerts; Trust governance overlay
B2	Decay model	Method, assumptions, §4.3 table, solar-cycle spread chart
B3	Guardian Patch	Tier A vs B table (§4.1), 3-key death verdict flow, grace-period timeline
B4	Shepherd and Remora	IBS physics (Bombardelli & Peláez 2011), fleet-size arithmetic, tumbling mitigation path
B5	Economics and governance	Who pays, who benefits, free tier, Trust board, orbital-use-fee precedent (PNAS 2020)
B6	Risk register	See §10
B7	References	See §13
10. Risk Register and Q&A Bank
Likely question	Strong answer
"Isn't this a weapon?"	No lasers, no kinetic contact. Ion-beam force is millinewtons. Safeguards: consent-first; targets only from the ISO Derelict Registry; public manoeuvre ledger; ISO two-key authorisation; pre-announced targets. Transparency is the weapon-proofing.
"What about false deorbits?"	The Patch needs a 3-key verdict (local heartbeat lost for N orbits, no valid owner token, ≥2 peers concur). A 30–90 day grace period precedes irreversible steps. Sensing is local so a solar storm can't fake a death. Owners have a cryptographic override.
"How do you retrofit 100,000 satellites?"	We don't, at first. Triage by reproductive value: start with the 700–1,500 km shells and the highest-risk planes. Plane-by-plane campaigns (in-plane phasing is cheap in delta-v). New satellites are born immune under the ISO standard.
"Why would operators pay?"	Insurer discounts, fee rebates, licence conditions, and protection of their own assets. Precedent: an orbital-use fee model projects the industry's long-run value rising from ~$600 B to ~$3 T (PNAS 2020).
"You can't remove 1.5 million small fragments."	Correct, and we don't claim to. We stop making new ones (Save), remove their parents (Shepherd), and forecast the weather (Sense). Legacy fragments decay or are ridden out; R<1 means the population falls.
"Can ion beams handle tumbling bodies?"	It's the main open risk. Plan: inspect first (ADRAS-J-style), use contactless detumbling (ion-beam torque, electromagnetic research), phase-gate on demonstrated control. We won't touch a target we can't characterise.
"Burning stuff up pollutes the atmosphere."	Agreed (aluminium oxide from re-entry; ~17 t in 2022, mega-constellation scenarios >360 t/yr; Ferreira et al. 2024). Guardrails: controlled ocean-targeted re-entries, design-for-demise materials, and a long-term path to in-orbit recycling. We refuse to trade space pollution for sky pollution.
"Doesn't a sail increase collision risk?"	Only at end-of-life, only for a short, sized interval; the area-time product is dwarfed by the dead satellite's own risk if left alone.
"Who owns derelicts legally?"	The state of registry retains jurisdiction and liability (Outer Space Treaty Arts. VI–VIII). Hence consent-first and the Derelict Registry.
"Is the R framing yours?"	It builds on published work (NeurIPS 2026). Our contribution is the operational system: hardware, dispatch, governance. Credit them.
"Is the 7-month, <300 kg figure reliable?"	It's the published preliminary concept result (structure mass assumed 150 kg). We use it for sizing, then phase-gate with demos.
"What if the Shepherd itself becomes debris?"	Each carries its own heartbeat, a ring-fenced deorbit reserve, and a published end-of-life plan.
11. Soundbite Bank (use sparingly; 8 is plenty)
"Orbit doesn't need a janitor. It needs an immune system."
"We didn't just fill the sky with satellites. We filled it with shrapnel."
"Kessler wasn't a prophecy. It was a diagnosis."
"The risk lives high. The drag lives low."
"Remove the same number of objects: 0.02% or 83%. The only difference is who you pick."
"Not a kill switch. A defibrillator."
"Push. Don't grab."
"Every organ exists. Nobody has built the body."
"Profit is the engine, not the destination."
"Seven seconds to midnight. Every heartbeat we add is a second we take back."
12. Optional Showpiece Build (post-judging; not implemented)
Use your stated preference: MkDocs for the web app, GitHub Pages to publish.

Microsite (MkDocs Material → GitHub Pages): Home (the pitch) · Heartbeat Globe · Patient List · Decay Calculator · Sources.
Notebooks:
Synthetic satellites.csv generator (until the real one is provided) with shell-realistic distributions and parent-satellite fields.
Reproduction-number model: shell-by-shell next-generation matrix (collision rate = n·σ·v; fragment counts from a standard breakup model); compare three triage strategies (size, collision frequency, reproductive value).
Decay model (prototype exists in session files/decay.py).
Visuals: globe.gl or CesiumJS + satellite.js (SGP4) for the pulsing-dot globe; Plotly for R-vs-removals curves.
Production: record the 7-minute run with sound design; export a 60-second teaser loop for the QR landing page.
13. References (all located during research; open each before quoting)
Science and numbers

ESA, Space debris by the numbers (MASTER-8, ref. pop. Feb 2026: 68,450 objects >10 cm incl. ~11,300 active; ~1.5 M of 1–10 cm; ~230 M of 1 mm–1 cm; >660 fragmentation events; >17,000 t in orbit). https://www.esa.int/Space_Safety/Space_Debris/Space_debris_by_the_numbers
ESA DISCOS statistics (four confirmed collisions between catalogued objects). https://sdup.esoc.esa.int/discosweb/statistics/
ESA, Space Environment Report 2025. https://www.esa.int/ga/articles/esa-space-environment-report-2025
A Reproduction Number for Orbital Debris, NeurIPS 2026. https://neurips.cc/virtual/2026/170307 · https://openreview.net/forum?id=LFBIsm1a0c
Kessler & Cour-Palais (1978), Collision frequency of artificial satellites: the creation of a debris belt, JGR. https://ntrs.nasa.gov/citations/19780057167
Liou & Johnson (2006), Risks in Space from Orbiting Debris, Science. https://www.science.org/doi/10.1126/science.1121337 · Liou, Johnson & Hill (2010), Controlling the growth of future LEO debris populations with active debris removal, Acta Astronautica 66. https://www.sciencedirect.com/science/article/pii/S0094576509003981
McKnight et al. (2021), Identifying the 50 statistically-most-concerning derelict objects in LEO, Acta Astronautica. https://www.sciencedirect.com/science/article/pii/S0094576521000217
Thiele et al. (2025), An Orbital House of Cards (CRASH Clock = 2.8 d; 121 d in 2018). https://arxiv.org/abs/2512.09643
Starlink Feb 2022 storm losses (38 of 49). https://link.springer.com/article/10.1186/s40623-024-02124-2
Bombardelli & Peláez (2011), Ion Beam Shepherd for Contactless Space Debris Removal. https://arxiv.org/abs/1102.1289
EU ALBATOR ion-beam-shepherd project (Kiel University). https://www.uni-kiel.de/en/university/details/news/175-space-debris-ion-beam
Contactless detumbling research. https://www.sciencedirect.com/science/article/pii/S0273117722011280
Ferreira et al. (2024), Potential Ozone Depletion From Satellite Demise During Atmospheric Reentry in the Era of Mega-Constellations, GRL. https://par.nsf.gov/biblio/10601202-potential-ozone-depletion-from-satellite-demise-during-atmospheric-reentry-era-megaconstellations
Heritage and feasibility 14. Astroscale ADRAS-J 15 m approach (2024). https://www.astroscale.com/news/astroscales-adras-j-achieves-historic-15-meter-approach-to-space-debris · https://arstechnica.com/space/2025/02/astroscale-aced-the-worlds-first-rendezvous-with-a-piece-of-space-junk/ 15. RemoveDEBRIS (net, harpoon, vision-nav, drag sail). https://hal.science/hal-01888659 · https://www.eurekalert.org/news-releases/712978 16. Drag sails: ADEO https://conference.sdo.esoc.esa.int/proceedings/sdc9/paper/352 · InflateSail https://www.sciencedirect.com/science/article/pii/S0094576519303558 17. Gecko-adhesive gripper (Stanford/JPL; Science Robotics 2017; ISS tests 2021). https://engineering.stanford.edu/news/how-gecko-inspired-robotic-gripper-can-help-clean-space-debris · https://engineering.stanford.edu/news/stanford-gecko-gripper-tested-international-space-station 18. DRAGONS impact sensor. https://ntrs.nasa.gov/citations/20140017141 19. ESA, Sentinel-1A hit by a millimetre-sized particle (Aug 2016). https://www.esa.int/Applications/Observing_the_Earth/Copernicus/Sentinel-1/Copernicus_Sentinel-1A_satellite_hit_by_space_particle 20. Resurs-P1 breakup (June 2024; ISS crew sheltered). https://keeptrack.space/deep-dive/resurs-p1-breakup · https://orbitalradar.com/events/resurs-p1-breakup-2024 21. Allen et al. (2025), Global earthquake detection and warning using Android phones, Science. https://www.science.org/doi/10.1126/science.ads4779

Impact, equity and governance 22. UN Early Warnings for All (24 h notice → up to 30% less damage; universal coverage by end-2027). https://www.un.org/en/climatechange/early-warnings-for-all · https://earlywarningsforall.org/site/early-warnings-all/about-ew4all 23. UNOOSA, Space4ClimateAction (~60% of 54 ECVs monitored from space). https://www.unoosa.org/oosa/en/ourwork/topics/space4climateaction/index.html 24. Rao, Burger & Rondina (2020), Orbital-use fees could more than quadruple the value of the space industry, PNAS. https://www.pnas.org/doi/10.1073/pnas.1921260117 25. Outer Space Treaty (Arts. VI–VIII) and Liability Convention 1972, UNOOSA. https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties.html 26. Ostrom, E. (1990), Governing the Commons, Cambridge University Press. 27. Problem statement: problemstatement.md in this repository.

Caveats: the NeurIPS 2026 result is model-dependent; the Shepherd figures are preliminary concept numbers; our decay table is an order-of-magnitude estimate. Say so on stage.
