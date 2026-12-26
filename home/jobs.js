/* The job list and the things a home can have. Made by make_jobs.py from research.json: change that script, not this file. */
(function (root) {
  const JOBS = [
 {
  "id": "snow-vents",
  "name": "Clear snow from outside vents",
  "area": "Heating and air",
  "needs": "any",
  "mins": 10,
  "who": "anyone",
  "level": 1,
  "why": "A buried furnace vent can push carbon monoxide, a deadly gas you cannot smell, back into the house.",
  "steps": [
   "Before the snow, find every outside vent: furnace or boiler, water heater, dryer, fireplace, air exchanger, plus the gas meter.",
   "After every big snowfall this month, walk around and check that each opening is clear.",
   "Brush snow off gently with a car brush or broom, never a shovel, sharp tool or kick.",
   "Keep shovelled and blown snow away from the vents, the gas meter and any outdoor heat pump.",
   "Knock down icicles hanging above a vent or meter only if you can do it safely from the ground. Stand well to the side, never underneath.",
   "Dig out any fire hydrant near your house. If you see a ridge of ice at the roof edge, do not climb up or chip at it: call a roof snow removal company."
  ],
  "get": [
   "Soft car brush or broom"
  ],
  "careful": "If the carbon monoxide alarm sounds, or people feel dizzy, sick or headachy, get everyone outside and call 911.",
  "pro": "Vent iced solid, damaged, or blocked again and again, or furnace will not restart: call a TSSA-registered heating contractor. Iced gas meter: call the gas utility.",
  "kind": "season",
  "months": [
   12,
   1,
   2,
   3
  ],
  "from": [
   {
    "title": "Carbon monoxide: Preventing exposure (Health Canada)",
    "url": "https://www.canada.ca/en/health-canada/services/air-quality/pollutants/carbon-monoxide/preventing-exposure.html"
   },
   {
    "title": "Home Maintenance Schedule CE 47 (CMHC)",
    "url": "https://assets.cmhc-schl.gc.ca/sf/project/archive/publications/about_your_house-votre_maison/63218.pdf"
   }
  ]
 },
 {
  "id": "furnace-service",
  "name": "Book the yearly furnace check",
  "area": "Heating and air",
  "needs": "furnace",
  "mins": 30,
  "who": "pro",
  "level": 1,
  "why": "A yearly check catches a dangerous leak or a dying part before the coldest week of winter.",
  "steps": [
   "In September, look up a contractor on the TSSA list of registered fuels contractors, before the fall rush.",
   "Ask for a yearly safety check and tune-up, and confirm the technician holds a gas or oil certificate.",
   "Ask them to check fuel connections, gas pressure, the burner, heat exchanger, venting, electrical connections, controls and drain.",
   "The heat exchanger is the metal wall between flame and house air; ask directly whether it is sound.",
   "Keep the written report, and turn the heat on once yourself to be sure it runs."
  ],
  "get": [
   "Furnace make and model number",
   "Last service report"
  ],
  "careful": "Do not open gas or oil parts yourself. Leave only the filter change and keeping vents clear to the family.",
  "pro": "Gas smell: leave, touch no switches or phones, then call 911 and the gas utility from outside. Soot, a burning smell or repeated shut-offs: call a TSSA-registered heating contractor.",
  "kind": "season",
  "months": [
   9
  ],
  "from": [
   {
    "title": "Carbon Monoxide, the Silent Killer: What Ontarians Need to Know This Winter (TSSA, November 2025)",
    "url": "https://www.tssa.org/carbon-monoxide-silent-killer-what-ontarians-need-know-winter"
   },
   {
    "title": "Carbon monoxide: Preventing exposure (Health Canada)",
    "url": "https://www.canada.ca/en/health-canada/services/air-quality/pollutants/carbon-monoxide/preventing-exposure.html"
   }
  ]
 },
 {
  "id": "furnace-filter",
  "name": "Check the furnace filter",
  "area": "Heating and air",
  "needs": [
   "furnace",
   "centralair"
  ],
  "mins": 5,
  "who": "anyone",
  "level": 2,
  "why": "A clogged filter makes the furnace work harder, costs more and can shut the heat off.",
  "steps": [
   "Turn the system off at the thermostat or at the switch on or near the furnace.",
   "Slide the filter out of its slot, usually beside the fan or where the big return duct meets the furnace.",
   "Read the size printed on the edge and note which way the airflow arrow points.",
   "If it looks grey or furry, fit a new one of the same size, arrow pointing toward the furnace.",
   "Even if it looks fine, change a 1-inch filter at least every three months, and a 4- or 5-inch one every six.",
   "Close the cover, turn the system on and write the date on the filter."
  ],
  "get": [
   "Spare filter of the exact size printed on the old one"
  ],
  "careful": "Turn the furnace off first, and never run it without a filter.",
  "pro": "Burning smell, overheating, or a furnace that keeps cutting out with a clean filter: call a TSSA-registered heating contractor.",
  "kind": "every",
  "n": 1,
  "unit": "month",
  "from": [
   {
    "title": "Home Maintenance Schedule, CE 47 (CMHC)",
    "url": "https://assets.cmhc-schl.gc.ca/sf/project/archive/publications/about_your_house-votre_maison/63218.pdf"
   },
   {
    "title": "Maintenance checklist (Energy Star)",
    "url": "https://www.energystar.gov/saveathome/heating-cooling/maintenance-checklist"
   }
  ]
 },
 {
  "id": "boiler-service",
  "name": "Book the boiler check and bleed radiators",
  "area": "Heating and air",
  "needs": "boiler",
  "mins": 60,
  "who": "pro",
  "level": 1,
  "why": "A yearly check keeps the boiler safe, and letting trapped air out brings cold radiators back to life.",
  "steps": [
   "Book a TSSA-registered contractor in September for a yearly safety check and tune-up of the boiler and venting.",
   "Ask them to check the pump and water pressure, and to show you the normal pressure on the gauge.",
   "To bleed radiators, which means letting trapped air out, turn the heat off and let them cool completely.",
   "Hold a cloth and bowl under the small valve at the top and open it slowly with a radiator key.",
   "Close it once water runs steadily, then do the next one, starting farthest from the boiler.",
   "Check the pressure gauge afterward, turn the heat on and look for drips."
  ],
  "get": [
   "Radiator key or flat screwdriver",
   "Bowl and rag",
   "Gloves"
  ],
  "careful": "Radiator water can scald: bleed only when the system is off and cool, with the little one in another room.",
  "pro": "No water comes out, pressure keeps dropping, or water leaks near the boiler: call a TSSA-registered heating contractor. Gas smell: leave, then call 911.",
  "kind": "season",
  "months": [
   9
  ],
  "from": [
   {
    "title": "Carbon Monoxide, the Silent Killer: What Ontarians Need to Know This Winter (TSSA, November 2025)",
    "url": "https://www.tssa.org/carbon-monoxide-silent-killer-what-ontarians-need-know-winter"
   },
   {
    "title": "Home Maintenance Schedule, CE 47 (CMHC)",
    "url": "https://assets.cmhc-schl.gc.ca/sf/project/archive/publications/about_your_house-votre_maison/63218.pdf"
   }
  ]
 },
 {
  "id": "radon-test",
  "name": "Run a three-month radon test",
  "area": "Heating and air",
  "needs": "any",
  "mins": 20,
  "who": "anyone",
  "level": 1,
  "why": "Radon is a radioactive gas from the soil that can cause lung cancer, and only a test will show it.",
  "steps": [
   "Start by early January, so the 91 days fall inside the heating season. If you missed it, wait until October.",
   "Buy a long-term kit, at least 91 days, approved by the Canadian National Radon Proficiency Program (C-NRPP).",
   "Set it in a used room on the lowest lived-in level, not a kitchen, bathroom or laundry room.",
   "Keep it 30 cm off the floor and from walls, and 1 m from windows, doors and vents.",
   "Leave it at least 91 days, write down both dates, then mail it to the lab.",
   "If the result is above 200 becquerels per cubic metre, arrange a fix within a year. Test again after any big renovation."
  ],
  "get": [
   "Long-term radon test kit with lab fee included"
  ],
  "careful": "Put the detector where a toddler cannot reach or move it.",
  "pro": "Result above 200 Bq/m3: hire a radon mitigation professional certified by C-NRPP.",
  "kind": "once",
  "from": [
   {
    "title": "Guide for radon measurements in homes (Health Canada)",
    "url": "https://www.canada.ca/en/health-canada/services/environmental-workplace-health/reports-publications/radiation/guide-radon-measurements-residential-dwellings-homes.html"
   },
   {
    "title": "Ottawa community report, July 2022 (Take Action on Radon)",
    "url": "https://takeactiononradon.ca/wp-content/uploads/2022/09/Ottawa-ON-Community-Report-July-2022.pdf"
   }
  ]
 },
 {
  "id": "hrv-filters",
  "name": "Clean the air exchanger filters",
  "area": "Heating and air",
  "needs": "hrv",
  "mins": 20,
  "who": "anyone",
  "level": 2,
  "why": "Clogged filters stop the fresh air that keeps windows dry and mould away.",
  "steps": [
   "Find the air exchanger (HRV or ERV), a box that swaps stale house air for fresh, then switch off and unplug it.",
   "Open the door, slide the filters out and vacuum both sides.",
   "If the manual says they are washable, wash them with mild soap and water and let them dry.",
   "Vacuum dust from the inside of the box near the filters.",
   "Put the filters back, close the door and plug it in again.",
   "Outside, clear leaves, lint, snow and frost from the intake and exhaust hoods."
  ],
  "get": [
   "Vacuum with brush",
   "Mild dish soap",
   "Spare filters if yours are throwaway"
  ],
  "careful": "Switch the unit off and unplug it before you open it.",
  "pro": "",
  "kind": "every",
  "n": 2,
  "unit": "month",
  "from": [
   {
    "title": "How to maintain a heat recovery ventilator (CMHC)",
    "url": "https://www.cmhc-schl.gc.ca/en/professionals/industry-innovation-and-leadership/industry-expertise/indigenous-housing/develop-manage-indigenous-housing/maintenance-solutions/how-to-maintain-heat-recovery-ventilator"
   },
   {
    "title": "Heat Recovery Ventilator booklet (Natural Resources Canada, 2003, archived)",
    "url": "https://bac-lac.wayback.archive-it.org/web/20061212072848/http://dsp-psd.pwgsc.gc.ca/Collection/M91-23-8-2003E.pdf"
   }
  ]
 },
 {
  "id": "hrv-core",
  "name": "Clean the air exchanger core and drain",
  "area": "Heating and air",
  "needs": "hrv",
  "mins": 45,
  "who": "handy",
  "level": 2,
  "why": "The core is the part that saves your heat, and a blocked drain can spill water on the floor.",
  "steps": [
   "Unplug the unit, open the door and photograph how the core, the block of thin plates, sits.",
   "Slide the core out carefully and vacuum its faces gently.",
   "Read the manual before using water: many heat-only (HRV) cores can be washed, but many ERV cores cannot.",
   "Let it dry, then put it back the same way up.",
   "Pour about 2 litres of warm water into the drain pan and check that it runs away freely. Then plug the unit back in and check that it runs.",
   "Each fall, book a yearly service with an HRAI-trained contractor, ideally in the same visit as the furnace."
  ],
  "get": [
   "Vacuum with brush",
   "Jug of warm water",
   "Owner's manual",
   "Mild dish soap"
  ],
  "careful": "Unplug the unit first, and do not wash an ERV core unless its manual says so.",
  "pro": "Ice inside the unit, water on the floor, noisy fans or uneven airflow: call a ventilation contractor accredited by HRAI, the heating and cooling trade institute.",
  "kind": "season",
  "months": [
   4,
   10
  ],
  "from": [
   {
    "title": "Heat Recovery Ventilator booklet (Natural Resources Canada, 2003, archived)",
    "url": "https://bac-lac.wayback.archive-it.org/web/20061212072848/http://dsp-psd.pwgsc.gc.ca/Collection/M91-23-8-2003E.pdf"
   },
   {
    "title": "How to maintain a heat recovery ventilator (CMHC)",
    "url": "https://www.cmhc-schl.gc.ca/en/professionals/industry-innovation-and-leadership/industry-expertise/indigenous-housing/develop-manage-indigenous-housing/maintenance-solutions/how-to-maintain-heat-recovery-ventilator"
   }
  ]
 },
 {
  "id": "humidifier",
  "name": "Look after the furnace humidifier",
  "area": "Heating and air",
  "needs": "humidifier",
  "mins": 25,
  "who": "anyone",
  "level": 2,
  "why": "Too dry is uncomfortable, but too damp in winter means wet windows and mould.",
  "steps": [
   "Before you open it, turn off the power to the furnace and humidifier.",
   "October: open the cover, throw out the old pad, wipe off the white scale and fit a new pad.",
   "October: open its water tap and set the damper, a small flap in the duct, to winter. Turn the power back on and check for leaks.",
   "Keep the house near 30 percent humidity in winter. A cheap humidity gauge shows it.",
   "January: wipe the unit clean, turn the power back on, and turn the humidity down a little if the windows are wet.",
   "April: turn the control off, close the water tap, drain and wipe it, and set the damper to summer. Then turn the furnace power back on."
  ],
  "get": [
   "Replacement humidifier pad for your model",
   "Humidity gauge (hygrometer)",
   "Old cloth and vinegar"
  ],
  "careful": "Turn the power off before opening it, and check for leaks once the water is on.",
  "pro": "Water dripping into or around the furnace: shut the humidifier tap and call a heating contractor.",
  "kind": "season",
  "months": [
   1,
   4,
   10
  ],
  "from": [
   {
    "title": "Humidifier maintenance (Bryant Canada)",
    "url": "https://www.bryant.com/en/ca/products/humidifiers/maintenance/"
   },
   {
    "title": "Home Maintenance Schedule, CE 47 (CMHC)",
    "url": "https://assets.cmhc-schl.gc.ca/sf/project/archive/publications/about_your_house-votre_maison/63218.pdf"
   }
  ]
 },
 {
  "id": "central-air",
  "name": "Get the central air ready",
  "area": "Heating and air",
  "needs": "centralair",
  "mins": 45,
  "who": "pro",
  "level": 2,
  "why": "A dirty unit cools badly, and a blocked drain can leak water into the furnace and basement.",
  "steps": [
   "Book a cooling check-up for May. The technician needs a warm day to take proper readings.",
   "Ask them to clean the coils, clear the drain, and check the refrigerant, fan and wiring.",
   "Yourself, turn off the power to the outdoor unit and pick loose leaves off the outside. Leave the panels on.",
   "Trim plants back at least 60 cm (2 feet) on every side.",
   "Turn the power on, run it, and look for water around the furnace."
  ],
  "get": [
   "Pruning shears",
   "Work gloves"
  ],
  "careful": "Turn the outdoor unit's power off before reaching near the fan, and never open the unit or use a pressure washer.",
  "pro": "Ice on the pipes, warm air, tripping breaker or water by the furnace: switch it off and call a licensed cooling (refrigeration) contractor.",
  "kind": "season",
  "months": [
   5
  ],
  "from": [
   {
    "title": "Maintenance checklist (Energy Star)",
    "url": "https://www.energystar.gov/saveathome/heating-cooling/maintenance-checklist"
   },
   {
    "title": "Air conditioner maintenance (Save on Energy, Ontario)",
    "url": "https://saveonenergy.ca/en/For-Your-Home/Advice-and-Tips/Air-conditioner-maintenance"
   }
  ]
 },
 {
  "id": "heatpump-filters",
  "name": "Clean the heat pump's indoor filters",
  "area": "Heating and air",
  "needs": "heatpump",
  "mins": 10,
  "who": "anyone",
  "level": 2,
  "why": "Five minutes at the sink keeps the heat pump strong and the hydro bill down.",
  "steps": [
   "Turn the unit off with its remote or thermostat.",
   "On a wall unit, lift the front cover and slide out the thin mesh filters.",
   "Vacuum them, or rinse in lukewarm water, and let them dry fully before putting them back.",
   "Wipe dust off the top of the indoor unit with a dry or barely damp cloth.",
   "If your heat pump uses ducts, check the filter in the indoor cabinet instead and replace it when grey. Then turn the unit back on."
  ],
  "get": [
   "Vacuum with brush",
   "Soft cloth",
   "Spare filter if yours uses ducts"
  ],
  "careful": "Use a steady step stool, and keep water away from the unit's electrical parts.",
  "pro": "Musty smell, black specks, dripping water or weak airflow after cleaning: ask a heat pump contractor for a deep clean.",
  "kind": "every",
  "n": 1,
  "unit": "month",
  "from": [
   {
    "title": "Maintaining your heat pump (Save Energy NB)",
    "url": "https://saveenergynb.ca/education-and-tips/heat-pump-guide/maintaining-your-heat-pump/"
   },
   {
    "title": "Maintenance checklist (Energy Star)",
    "url": "https://www.energystar.gov/saveathome/heating-cooling/maintenance-checklist"
   }
  ]
 },
 {
  "id": "heatpump-outside",
  "name": "Clear around the heat pump",
  "area": "Heating and air",
  "needs": "heatpump",
  "mins": 20,
  "who": "anyone",
  "level": 2,
  "why": "It works all year, so it needs a look before the heat and again before the cold.",
  "steps": [
   "Turn off the outdoor unit's power, then pull out leaves, grass and anything the fan could catch.",
   "Trim plants back at least 2 feet (60 cm). Rinse dirt off gently with a watering can, or in October with the hose before you shut off the outdoor taps. Then turn the power back on and check that it runs.",
   "Every October, book a heat pump contractor for the yearly check of the wiring, coils, refrigerant and drain.",
   "Check the manual: some makers ask for a spring visit too, and the warranty may depend on it.",
   "In winter, clear snow from around the unit after each snowfall and never cover it."
  ],
  "get": [
   "Garden hose",
   "Pruning shears",
   "Work gloves"
  ],
  "careful": "Never chip ice off the coil with a tool; a thin layer of white frost is normal.",
  "pro": "Thick ice that will not melt, cold air in mild weather, loud fan or tripping breaker: call a licensed cooling (refrigeration) or heat pump contractor.",
  "kind": "season",
  "months": [
   4,
   10
  ],
  "from": [
   {
    "title": "Maintaining your heat pump (Save Energy NB)",
    "url": "https://saveenergynb.ca/education-and-tips/heat-pump-guide/maintaining-your-heat-pump/"
   },
   {
    "title": "Heat pump maintenance (Trane)",
    "url": "https://www.trane.com/residential/en/for-owners/maintenance-tips/heat-pumps"
   }
  ]
 },
 {
  "id": "baseboards",
  "name": "Vacuum the baseboard heaters",
  "area": "Heating and air",
  "needs": "baseboard",
  "mins": 45,
  "who": "anyone",
  "level": 2,
  "why": "Curtains, toys and dust against a hot heater can start a fire.",
  "steps": [
   "Turn the heaters off at the electrical panel and let them cool completely.",
   "Vacuum dust from the openings with a soft brush, without touching the sharp metal fins inside.",
   "Wipe the cover with a damp cloth and let it dry.",
   "Move furniture, toys, cords and curtains at least 6 inches (15 cm) from the front and top.",
   "Turn the power on, run each heater and check that it heats and switches off."
  ],
  "get": [
   "Vacuum with soft brush",
   "Damp cloth"
  ],
  "careful": "Power off at the panel first; heaters get hot enough to burn a toddler's hand and to light fabric.",
  "pro": "Scorch marks, buzzing, a tripping breaker, or a heater that will not shut off: leave it off and call a licensed electrical contractor (ECRA/ESA).",
  "kind": "season",
  "months": [
   9
  ],
  "from": [
   {
    "title": "Home Maintenance Schedule, CE 47 (CMHC)",
    "url": "https://assets.cmhc-schl.gc.ca/sf/project/archive/publications/about_your_house-votre_maison/63218.pdf"
   },
   {
    "title": "Electric baseboard heater manual (Marley Engineered Products)",
    "url": "https://www.marleymep.com/wp-content/uploads/5200-2113-003_0.pdf"
   }
  ]
 },
 {
  "id": "bathroom-fans",
  "name": "Clean and test the bathroom fans",
  "area": "Heating and air",
  "needs": "any",
  "mins": 20,
  "who": "anyone",
  "level": 3,
  "why": "A fan that really pulls air is the cheapest mould prevention in the house.",
  "steps": [
   "Hold a square of toilet paper to the running fan; a good fan holds it in place.",
   "Turn the fan off at the electrical panel, then pull the cover down and unhook it.",
   "Wash the cover in soapy water and let it dry.",
   "Vacuum dust from the blades and motor, and wipe with a dry cloth.",
   "Refit the cover, restore power, and check outside that the vent flap opens when the fan runs.",
   "Use the fan for every shower or bath and for at least 30 minutes after."
  ],
  "get": [
   "Vacuum with narrow tool",
   "Step stool",
   "Dish soap"
  ],
  "careful": "Turn the power off at the panel before the cover comes off, and stand on something steady.",
  "pro": "Fan hums but does not spin, or gets hot: licensed electrical contractor. Fan blows into the attic: a ventilation contractor or roofer to vent it outdoors.",
  "kind": "every",
  "n": 1,
  "unit": "year",
  "from": [
   {
    "title": "Home Maintenance Schedule, CE 47 (CMHC)",
    "url": "https://assets.cmhc-schl.gc.ca/sf/project/archive/publications/about_your_house-votre_maison/63218.pdf"
   },
   {
    "title": "Guide to addressing moisture and mould indoors (Health Canada)",
    "url": "https://www.canada.ca/en/health-canada/services/publications/healthy-living/addressing-moisture-mould-your-home.html"
   }
  ]
 },
 {
  "id": "seal-gaps",
  "name": "Seal drafts around windows and doors",
  "area": "Heating and air",
  "needs": "any",
  "mins": 120,
  "who": "handy",
  "level": 2,
  "why": "Small gaps let in rain, cold air and fumes from the garage.",
  "steps": [
   "On a cool, windy day, hold a smoking incense stick near the edges of windows, doors and the attic hatch.",
   "Where the smoke wavers, mark the spot with tape.",
   "Replace flat or torn weatherstripping, the soft strip that seals a door or window that moves.",
   "Outside, cut out cracked caulking around window and door frames, let it dry, and run a new bead. Around wires and gas pipes do not cut: seal over what is there.",
   "Patch or replace torn window screens."
  ],
  "get": [
   "Incense sticks",
   "Weatherstripping",
   "Outdoor caulking and caulking gun",
   "Utility knife"
  ],
  "careful": "Never seal or block a vent or a fresh-air intake. Furnaces, water heaters and fireplaces need air to burn safely.",
  "pro": "Soot, fumes, or smoke blowing back from a gas appliance after sealing: call a TSSA-registered heating contractor. Soft, crumbling wood: a window or siding contractor.",
  "kind": "season",
  "months": [
   9
  ],
  "from": [
   {
    "title": "Home Maintenance Schedule CE 47 (CMHC)",
    "url": "https://assets.cmhc-schl.gc.ca/sf/project/archive/publications/about_your_house-votre_maison/63218.pdf"
   },
   {
    "title": "Keeping the Heat In, chapter 4 (Natural Resources Canada)",
    "url": "https://natural-resources.canada.ca/sites/www.nrcan.gc.ca/files/energy/pdf/housing/Chapter4_e.pdf"
   }
  ]
 },
 {
  "id": "attic",
  "name": "Look in the attic for frost and pests",
  "area": "Heating and air",
  "needs": "attic",
  "mins": 30,
  "who": "handy",
  "level": 2,
  "why": "Damp or animals up there can rot the roof for years before you see a stain below.",
  "steps": [
   "Pick the day during or just after a cold snap, and put on a fitted mask, gloves and old clothes.",
   "Look from the hatch first. If the insulation is loose and pebbly, stop and close the hatch: it may contain asbestos. If you go in, step only on the joists, the wooden beams.",
   "Shine a light on the underside of the roof for heavy frost, dark stains, mould or wet wood.",
   "Look for thin, flattened or wet insulation, and check that bathroom fan ducts run outdoors.",
   "Look for droppings, nests, chewed wires and daylight through gaps.",
   "Take photos to compare next year, then close and latch the hatch against its seal."
  ],
  "get": [
   "Strong flashlight",
   "Fitted dust respirator",
   "Gloves",
   "Sturdy ladder",
   "Phone for photos"
  ],
  "careful": "Loose, pebbly grey-brown or gold insulation may be vermiculite containing asbestos: do not go in or touch it, and close the hatch.",
  "pro": "Frost 10 mm thick or more, rot or wide mould: insulation or roofing contractor. Vermiculite: asbestos testing professional. Animals or droppings: humane wildlife removal company.",
  "kind": "season",
  "months": [
   1
  ],
  "from": [
   {
    "title": "Home Maintenance Schedule, CE 47 (CMHC)",
    "url": "https://assets.cmhc-schl.gc.ca/sf/project/archive/publications/about_your_house-votre_maison/63218.pdf"
   },
   {
    "title": "Keeping the Heat In, chapter 5 (Natural Resources Canada)",
    "url": "https://natural-resources.canada.ca/sites/www.nrcan.gc.ca/files/energy/pdf/housing/Chapter5_e.pdf"
   }
  ]
 },
 {
  "id": "test-alarms",
  "name": "Test the smoke and carbon monoxide alarms",
  "area": "Fire and safety",
  "needs": "any",
  "mins": 10,
  "who": "anyone",
  "level": 1,
  "why": "A dead alarm looks exactly like a working one until you press the button.",
  "steps": [
   "Warn everyone it will be loud, and keep small children well away from the alarm.",
   "Press the test button on every alarm until it sounds, on every floor including the basement.",
   "If one stays silent, change its battery and test again. If it still fails, replace a battery alarm that day. For a wired-in one, put up a battery alarm beside it and call an electrician.",
   "On the way past, check that the needle on the fire extinguisher is in the green."
  ],
  "get": [
   "Step stool",
   "Spare batteries of the right size"
  ],
  "careful": "If a carbon monoxide alarm ever sounds by itself, get everyone outside and call 911.",
  "pro": "A wired-in alarm stays silent after a new battery, or the wiring looks damaged: call a licensed electrical contractor.",
  "kind": "every",
  "n": 1,
  "unit": "month",
  "from": [
   {
    "title": "City of Oshawa: Fire Safety Devices",
    "url": "https://www.oshawa.ca/living-here/fire-services/fire-prevention-and-safety/fire-safety-devices/"
   },
   {
    "title": "Government of Ontario: Fire extinguishers",
    "url": "https://www.ontario.ca/document/fire-safety-guidebook/fire-extinguishers"
   }
  ]
 },
 {
  "id": "alarm-batteries",
  "name": "Change alarm batteries and check their dates",
  "area": "Fire and safety",
  "needs": "any",
  "mins": 30,
  "who": "anyone",
  "level": 1,
  "why": "Do it when the clocks change. Fresh batteries mean no chirping at 3 a.m., and old alarms stop working.",
  "steps": [
   "Check there is a smoke alarm on every storey and outside every sleeping area. Ontario requires both.",
   "If you have a fuel-burning appliance, a fireplace or an attached garage, Ontario also requires a carbon monoxide alarm on every storey and by every sleeping area.",
   "Read the date on each alarm. Replace smoke alarms at 10 years, and carbon monoxide alarms at the date the maker gives.",
   "Put in new batteries. Skip sealed 10-year alarms, which cannot be opened.",
   "Vacuum gently around the openings with a soft brush, then press each test button."
  ],
  "get": [
   "New batteries of the type printed in each alarm",
   "Vacuum with a soft brush",
   "Step stool"
  ],
  "careful": "Put loose batteries out of a child's reach at once, above all small button batteries. Never swap a wired-in alarm for a battery-only one.",
  "pro": "A wired-in alarm needs replacing or adding, or keeps chirping: call a licensed electrical contractor.",
  "kind": "season",
  "months": [
   3,
   11
  ],
  "from": [
   {
    "title": "City of Brantford: Know the Code",
    "url": "https://www.brantford.ca/KnowTheCode"
   },
   {
    "title": "Carbon Monoxide Alarm Rules, Existing Homes (information sheet, City of Guelph copy)",
    "url": "https://guelph.ca/wp-content/uploads/Info-Sheet-CO-Alarm-Requirements-for-Homes-ENGLISH.pdf"
   }
  ]
 },
 {
  "id": "fire-escape",
  "name": "Practise the fire escape plan",
  "area": "Fire and safety",
  "needs": "any",
  "mins": 20,
  "who": "anyone",
  "level": 1,
  "why": "A toddler cannot get out alone, so each adult must already know who carries them.",
  "steps": [
   "Sketch each floor and mark two ways out of every room, starting with the bedrooms.",
   "Decide which adult carries each small child, and who does it if that adult is away.",
   "Pick a meeting spot at the front of the house where firefighters will arrive.",
   "Press an alarm's test button and walk the plan from the bedrooms, closing doors behind you.",
   "Open every window and door you would use, release any window stops, and clear anything in the way. Then close the windows and set every window stop again.",
   "Time it, then try the other way out next time, sometimes in the dark."
  ],
  "get": [
   "Paper and pen",
   "Escape ladder, if an upstairs window is your second way out"
  ],
  "careful": "In a real fire, get out, stay out and call 911 from outside. Never go back in for anything.",
  "pro": "",
  "kind": "every",
  "n": 6,
  "unit": "month",
  "from": [
   {
    "title": "City of Toronto: Home Fire Escape Planning",
    "url": "https://www.toronto.ca/community-people/public-safety-alerts/safety-tips-prevention/home-high-rise-school-workplace-safety/home-fire-escape-planning/"
   },
   {
    "title": "Government of Ontario: Home fire escape planning",
    "url": "https://www.ontario.ca/document/fire-safety-guidebook/home-fire-escape-planning"
   }
  ]
 },
 {
  "id": "shock-switches",
  "name": "Test the shock-protection outlets",
  "area": "Fire and safety",
  "needs": "any",
  "mins": 10,
  "who": "anyone",
  "level": 2,
  "why": "These switches cut the power before a shock or a wiring fire, but only if they still work.",
  "steps": [
   "Find outlets with TEST and RESET buttons, usually in bathrooms, the kitchen and outside. These prevent shocks.",
   "Plug in a lamp, press TEST, and check the light goes off; then press RESET.",
   "Turn off computers, then open only the hinged door of the electrical panel.",
   "Press the test button on each breaker that has one, called AFCI or GFCI; it should trip.",
   "Switch each breaker fully off, then on, to restore power."
  ],
  "get": [
   "Small lamp or night light"
  ],
  "careful": "Open only the panel's hinged door, never the screwed-on metal cover; parts behind it can kill.",
  "pro": "Power stays on after pressing TEST, or a switch will not reset: stop using that circuit and call a licensed electrical contractor.",
  "kind": "every",
  "n": 1,
  "unit": "month",
  "from": [
   {
    "title": "Electrical Safety Authority: Homeowner Electrical Safety Handbook, Inside Your Home",
    "url": "https://esasafe.com/assets/files/esasafe/pdf/Homeowner/ESA_Homeowner-Handbook-INSIDE.pdf"
   },
   {
    "title": "Siemens: AFCI and GFCI homeowner guide",
    "url": "https://assets.new.siemens.com/siemens/assets/api/uuid:d10cec71-f518-4f35-83c4-cd40e8c308ab/afci-gfci-guide-compressed.pdf"
   }
  ]
 },
 {
  "id": "cords-heaters",
  "name": "Check cords, space heaters and holiday lights",
  "area": "Fire and safety",
  "needs": "any",
  "mins": 30,
  "who": "anyone",
  "level": 1,
  "why": "Worn cords and heaters too close to blankets start fires, and toddlers pull and chew cords.",
  "steps": [
   "Throw out any cord that is frayed, cracked or has a bent plug. Do the same with holiday lights.",
   "Pull cords out from under rugs, and unplug extension cords that are left in all the time.",
   "Feel plugs in use. A hot plug or outlet means stop using it.",
   "Plug space heaters straight into the wall, 1 metre from beds, curtains and clothes."
  ],
  "get": [
   "Cord clips"
  ],
  "careful": "Never plug a space heater into an extension cord or power bar, and unplug it before you sleep or go out.",
  "pro": "An outlet is hot, lights flicker, or a breaker keeps tripping: call a licensed electrical contractor. For smoke or burning, get out and call 911.",
  "kind": "season",
  "months": [
   10
  ],
  "from": [
   {
    "title": "Health Canada: Electrical product safety",
    "url": "https://www.canada.ca/en/health-canada/services/home-safety/electrical-products.html"
   },
   {
    "title": "Electrical Safety Authority: Homeowner Electrical Safety Handbook, Inside Your Home",
    "url": "https://esasafe.com/assets/files/esasafe/pdf/Homeowner/ESA_Homeowner-Handbook-INSIDE.pdf"
   }
  ]
 },
 {
  "id": "shut-offs",
  "name": "Know the water and power shut-offs",
  "area": "Fire and safety",
  "needs": "any",
  "mins": 30,
  "who": "anyone",
  "level": 1,
  "why": "When a pipe bursts or a wire sparks, whoever is home needs to shut it off within a minute.",
  "steps": [
   "Find the main water valve, usually in the basement where the pipe comes in near the meter.",
   "On a weekday, turn it off gently. The flow at an upstairs tap should stop within a minute or two.",
   "Open it slowly again, check for drips, and hang a bright tag on it.",
   "Open the hinged door of the electrical panel and check that the labels still match the rooms.",
   "Show every adult and babysitter the valve and the main power switch."
  ],
  "get": [
   "Bright tag",
   "Flashlight",
   "Towel and bucket",
   "Marker"
  ],
  "careful": "Never force a stiff valve, because it can break. Never take off the panel's screwed-on metal cover.",
  "pro": "The valve will not turn, will not stop the water, or drips: call a licensed plumber. The panel smokes, sparks or smells burnt: get out and call 911. It is hot or buzzing: keep away and call a licensed electrical contractor.",
  "kind": "every",
  "n": 1,
  "unit": "year",
  "from": [
   {
    "title": "Responsibilities for underground water lines (City of Guelph)",
    "url": "https://guelph.ca/living/house-and-home/responsibilities-for-underground-water-lines/"
   },
   {
    "title": "Electrical Safety Authority: Toolbox Talks, July 2025",
    "url": "https://esasafe.com/assets/files/esasafe/pdf/Contractor/Toolbox-Talks-July-2025.pdf"
   }
  ]
 },
 {
  "id": "chimney",
  "name": "Book the chimney sweep",
  "area": "Fire and safety",
  "needs": "woodfire",
  "mins": 45,
  "who": "pro",
  "level": 1,
  "why": "Wood smoke leaves creosote, a tar that can catch fire inside the chimney.",
  "steps": [
   "Book a WETT-certified chimney sweep (WETT is Canada's wood-heat training program) before the first fire of fall.",
   "Ask for the chimney, flue pipe and stove or fireplace to be swept and inspected, with a written report.",
   "Look for loose bricks, crumbling mortar, rust, dark stains or white powder, and show the sweep.",
   "Keep the report with the house papers; your insurer may ask for it.",
   "Through winter, burn only dry wood and look for new soot build-up often."
  ],
  "get": [
   "Metal ash bucket with a tight lid"
  ],
  "careful": "Let ashes cool, then keep them in a lidded metal bucket outdoors, about 3 metres from anything that burns.",
  "pro": "After any chimney fire, or if the wall gets very hot: stop using it and call a WETT-certified sweep. For fire or smoke now, call 911.",
  "kind": "season",
  "months": [
   8
  ],
  "from": [
   {
    "title": "Town of Amherstburg Fire Department form quoting the Ontario Fire Code",
    "url": "https://amherstburg.ca/media/4ibbtwoi/inspection-report-fuel-buring-appliances-rm.pdf"
   },
   {
    "title": "WETT Inc.: Frequently Asked Questions",
    "url": "https://www.wettinc.ca/faq"
   }
  ]
 },
 {
  "id": "gas-fireplace",
  "name": "Book the gas fireplace check",
  "area": "Fire and safety",
  "needs": "gasfire",
  "mins": 30,
  "who": "pro",
  "level": 1,
  "why": "A yearly check catches gas leaks and carbon monoxide, which you cannot see or smell.",
  "steps": [
   "Find a TSSA-registered heating contractor (TSSA is Ontario's fuel safety regulator) through COSafety.ca, and get an estimate.",
   "Ask them to check the gas supply, burner, glass and its seal, and the whole vent.",
   "Ask for a written report, and book the furnace and gas water heater for the same visit.",
   "Look outside yourself and clear leaves, nests or snow from the vent opening.",
   "Fix a sturdy gate or guard around it so a small child cannot reach the glass."
  ],
  "get": [
   "Hearth gate or fireplace safety guard"
  ],
  "careful": "The glass gets hot enough to burn within minutes and stays hot long after it is off. Never leave a young child alone near it.",
  "pro": "Cracked glass or sooty marks: stop using it and call a TSSA-registered gas contractor. Gas smell: leave first, then call 911 or Enbridge Gas at 1-866-763-5427 from outside.",
  "kind": "season",
  "months": [
   9
  ],
  "from": [
   {
    "title": "TSSA Autumn Watch booklet",
    "url": "https://cdn.windsorfire.com/wp-content/uploads/Autumn-Watch-Booklet-TSSA-Bilingual-2023.pdf"
   },
   {
    "title": "TSSA: COSafety.ca",
    "url": "https://cosafety.ca/"
   }
  ]
 },
 {
  "id": "barbecue",
  "name": "Check the barbecue for gas leaks",
  "area": "Fire and safety",
  "needs": "bbq",
  "mins": 45,
  "who": "handy",
  "level": 1,
  "why": "Spiders nest in the burner tubes over winter, and hoses crack in the cold.",
  "steps": [
   "With the gas off, clean out grease, and clear cobwebs from the burner tubes with a pipe cleaner.",
   "Look over the hose and the rubber O-ring at the connection; replace anything cracked.",
   "Mix equal parts dish soap and water, and brush it on the hose and every connection.",
   "Keep the burners off, open the tank valve slowly, and watch for growing bubbles, which mean a leak.",
   "If it bubbles, close the valve, tighten the connection and test again.",
   "Read the date on the tank's collar; at 10 years it must be re-certified or exchanged."
  ],
  "get": [
   "Dish soap and a small brush",
   "Pipe cleaner or burner tube brush",
   "Spare O-ring, if yours is cracked"
  ],
  "careful": "Never check for leaks with a flame. Use and store propane outdoors only, never in the garage, and grill 3 metres from doors and windows.",
  "pro": "Bubbles come back after tightening: close the tank valve and call a TSSA-certified gas technician.",
  "kind": "season",
  "months": [
   4
  ],
  "from": [
   {
    "title": "City of Toronto: Barbecue and outdoor cooking",
    "url": "https://www.toronto.ca/community-people/public-safety-alerts/safety-tips-prevention/home-high-rise-school-workplace-safety/barbecue-and-outdoor-cooking/"
   },
   {
    "title": "Government of Ontario: Barbecue safety",
    "url": "https://www.ontario.ca/document/fire-safety-guidebook/barbecue-safety"
   }
  ]
 },
 {
  "id": "stairs",
  "name": "Check stair railings and handrails",
  "area": "Fire and safety",
  "needs": "any",
  "mins": 20,
  "who": "anyone",
  "level": 2,
  "why": "You grab the railing when you slip, and small children hang off it every day.",
  "steps": [
   "Shake every handrail and railing, indoors and at the outside steps; none should move.",
   "Tighten loose brackets into the wall stud, with longer screws if the holes are worn.",
   "Look for loose, cracked or missing spindles, and step on every stair to find wobbly ones.",
   "Measure the gaps, and fit mesh or a clear guard where any is wider than 10 centimetres.",
   "Test the stair lights at top and bottom, and clear the steps."
  ],
  "get": [
   "Screwdriver",
   "Longer wood screws",
   "Tape measure",
   "Banister mesh if gaps are wide"
  ],
  "careful": "Until a loose railing is fixed, keep the stair gate shut and hold your child's hand on the stairs.",
  "pro": "A main post wobbles or a whole section leans: block the stairs if you can and call a carpenter.",
  "kind": "every",
  "n": 1,
  "unit": "year",
  "from": [
   {
    "title": "CMHC: Home Maintenance Schedule (About Your House CE 47)",
    "url": "https://assets.cmhc-schl.gc.ca/sf/project/archive/publications/about_your_house-votre_maison/63218.pdf"
   },
   {
    "title": "Insurance Bureau of Canada: Winter safety",
    "url": "https://www.ibc.ca/stay-protected/seasonal-safety/winter"
   }
  ]
 },
 {
  "id": "emergency-kit",
  "name": "Refresh the 72-hour emergency kit",
  "area": "Fire and safety",
  "needs": "any",
  "mins": 30,
  "who": "anyone",
  "level": 2,
  "why": "In a long power outage you may have to manage without power or tap water for three days.",
  "steps": [
   "Store 4 litres of water per person per day for three days: 12 litres each.",
   "Add three days of food that needs no fridge, plus a manual can opener.",
   "Check the flashlight, radio, batteries, phone power bank, first aid kit, medicine and some small bills.",
   "Update the children's things: diapers in the current size, clothes that fit, snacks and a comfort toy.",
   "Swap out water, food, batteries and medicine that are old or close to expiring.",
   "Update copies of important papers, phone numbers and your family meeting place."
  ],
  "get": [
   "Bottled water, 12 litres a person",
   "Food that needs no fridge",
   "Manual can opener",
   "Flashlight and radio",
   "Batteries and power bank",
   "First aid kit",
   "A bin to hold it all"
  ],
  "careful": "Keep medicine, lighters and small batteries from the kit where the child cannot reach them.",
  "pro": "",
  "kind": "every",
  "n": 6,
  "unit": "month",
  "from": [
   {
    "title": "Emergency kits (Government of Canada, Get Prepared)",
    "url": "https://www.canada.ca/en/services/policing/emergencies/preparedness/get-prepared/emergency-kits.html"
   },
   {
    "title": "Emergency kit activity sheet (Government of Ontario)",
    "url": "https://www.publications.gov.on.ca/store/20170501121/Free_Download_Files/301301.pdf"
   }
  ]
 },
 {
  "id": "medicine",
  "name": "Clear old medicine and restock first aid",
  "area": "Fire and safety",
  "needs": "any",
  "mins": 20,
  "who": "anyone",
  "level": 2,
  "why": "You want the right bandage and a fever medicine that has not expired at 2 a.m., not an empty box.",
  "steps": [
   "Take everything out and set aside anything expired, unused or without a readable label.",
   "Remove personal labels, put loose pills in one sealed bag, and leave liquids in their bottles.",
   "Take it all to a pharmacy for safe disposal; ask the pharmacist about anything you are unsure of.",
   "Check the first aid kit for bandages, gauze, tape, antiseptic wipes, gloves, tweezers, scissors and a thermometer.",
   "Replace whatever is used, damaged or expired, and check children's medicine doses with the pharmacist.",
   "Put all medicine back in a high, locked cabinet, not on a counter or in a purse."
  ],
  "get": [
   "Sealable bag",
   "First aid refills"
  ],
  "careful": "Never flush medicine or pour it down the drain.",
  "pro": "",
  "kind": "every",
  "n": 6,
  "unit": "month",
  "from": [
   {
    "title": "Safe disposal of prescription drugs (Health Canada)",
    "url": "https://www.canada.ca/en/health-canada/services/safe-disposal-prescription-drugs.html"
   },
   {
    "title": "First aid kit contents (Canadian Red Cross)",
    "url": "https://www.redcross.ca/training-and-certification/first-aid-tips-and-resources/first-aid-tips/wellness-and-injury-prevention/kit-contents"
   }
  ]
 },
 {
  "id": "hot-water",
  "name": "Check the hot water is not too hot",
  "area": "Water and drains",
  "needs": "any",
  "mins": 15,
  "who": "anyone",
  "level": 1,
  "why": "Tap water that is too hot can badly burn a small child in about a second.",
  "steps": [
   "Wait two hours after heavy hot water use, then run the bathtub's hot tap at its hottest for two minutes.",
   "Fill a cup, put in a thermometer that reads high temperatures, wait 30 seconds, and read it.",
   "Aim for no more than 49 °C at every tap, starting with the bathtub and bathroom sink.",
   "Look at the heater setting but do not change it. A storage tank belongs at 60 °C, so that Legionella, a dangerous lung bacteria, cannot grow, but only when a mixing valve protects the taps.",
   "If taps are over 49 °C, book a plumber or rental company to fit or adjust a mixing valve.",
   "Test again a day after any change, and still check every bath with your elbow before a child gets in."
  ],
  "get": [
   "Thermometer that reads to at least 70 °C",
   "Mug"
  ],
  "careful": "Never turn a tank up to 60 °C until a mixing valve, which blends in cold water, protects the taps.",
  "pro": "Taps stay above 49 °C, or swing between hot and cold: call a licensed plumber, or the rental company if the heater is rented.",
  "kind": "every",
  "n": 6,
  "unit": "month",
  "from": [
   {
    "title": "Water temperature and burns/scalds (Government of Canada)",
    "url": "https://www.canada.ca/en/public-health/services/water-temperature-burns-scalds.html"
   },
   {
    "title": "Hot tap water (Parachute)",
    "url": "https://parachute.ca/en/injury-topic/burns-and-scalds/hot-tap-water/"
   }
  ]
 },
 {
  "id": "water-tank",
  "name": "Give the hot water tank its yearly check",
  "area": "Water and drains",
  "needs": "heatertank",
  "mins": 30,
  "who": "handy",
  "level": 1,
  "why": "Grit shortens the tank's life, and the relief valve is what stops it from bursting.",
  "steps": [
   "Look for a rental sticker or a charge on a bill. If it is rented, call that company and stop here.",
   "If it runs on gas or oil, ask the technician to do this at the furnace check, and only look for rust, soot and water yourself.",
   "Electric tanks only: put on gloves and eye protection, and check the relief valve's pipe points into a drain or bucket.",
   "Only if the relief valve has been tested before: stand clear, lift its lever so hot water runs, then let it snap shut. If it never was, or you are not sure, leave it and call the company or a plumber.",
   "Put a bucket under the drain valve near the bottom, let a pailful run out, then close it.",
   "Look for rust or water around the tank, and check an hour later that neither valve drips."
  ],
  "get": [
   "Metal or heat-safe bucket",
   "Work gloves",
   "Safety glasses",
   "Towels"
  ],
  "careful": "The water that comes out can scald. Stand clear of both outlets and keep children out of the room.",
  "pro": "The relief valve drips or has never been tested, the drain clogs, or you see rust, soot or a leak: call the rental company, a licensed plumber, or a TSSA-registered contractor for a gas tank.",
  "kind": "every",
  "n": 1,
  "unit": "year",
  "from": [
   {
    "title": "Giant PV1 water heater manual, page 19 (Canadian maker)",
    "url": "https://www.manualslib.com/manual/601583/Giant-Pv1.html?page=19"
   },
   {
    "title": "Temperature and pressure relief valve maintenance (GE Appliances)",
    "url": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=39721"
   }
  ]
 },
 {
  "id": "tankless",
  "name": "Book the tankless heater cleaning",
  "area": "Water and drains",
  "needs": "tankless",
  "mins": 15,
  "who": "pro",
  "level": 2,
  "why": "Hard water leaves scale inside that can ruin the heater and void its warranty.",
  "steps": [
   "Check whether the unit is rented; if so, call the rental company, because repairs are usually covered.",
   "If you own it, book a TSSA-registered contractor who services your brand.",
   "Ask them to descale it, clean the inlet water filter, and check the venting.",
   "Ask how hard your water is and whether you need this more often than yearly.",
   "Check the hot water temperature at the taps afterward, and write the date on the unit."
  ],
  "get": [],
  "careful": "Descaling chemicals can hurt skin and eyes, so keep your child away while the work is done.",
  "pro": "Gas smell: leave first, touch no switches, then call 911 from outside. An error code or no hot water: call a TSSA-registered gas contractor or the rental company.",
  "kind": "every",
  "n": 1,
  "unit": "year",
  "from": [
   {
    "title": "How to descale tankless water heaters (Navien)",
    "url": "https://www.navieninc.com/blog/notice/how-to-descale-tankless-water-heaters"
   },
   {
    "title": "Protecting Ontarians from fraudulent fuels workers (TSSA, March 2026)",
    "url": "https://www.tssa.org/protecting-ontarians-fraudulent-fuels-workers"
   }
  ]
 },
 {
  "id": "sump",
  "name": "Test the sump pump and its backup",
  "area": "Water and drains",
  "needs": "sump",
  "mins": 30,
  "who": "anyone",
  "level": 1,
  "why": "It keeps groundwater out of the basement, and it often fails just when a storm hits.",
  "steps": [
   "Keep your child upstairs with another adult. Find the sump pit, a covered hole in the basement floor with a pump inside, and take off the lid.",
   "Pour in a bucket of water until the pump starts, and check that the level drops and it shuts off.",
   "Put the lid back on, or leave another adult beside the pit. Then go outside and check that water comes out at least 2 m from the house and the pipe is clear.",
   "If there is a backup, press its test button or unplug the main pump, and test with water again.",
   "Once a year, unplug the pump, lift it out, and clean the pump, its screen and the pit.",
   "Plug everything back in, and fasten the lid so a child cannot lift it."
  ],
  "get": [
   "Bucket of water",
   "Rubber gloves",
   "Flashlight"
  ],
  "careful": "Unplug the pump before touching it, and never enter a flooded basement if water has reached outlets, plugs or the electrical panel.",
  "pro": "The pump hums, will not start, will not stop, or the backup fails: call a licensed plumber. If water has reached outlets or the panel, call your electricity company first.",
  "kind": "season",
  "months": [
   3,
   10
  ],
  "from": [
   {
    "title": "Three steps to cost-effective home flood protection (City of Ottawa and Intact Centre)",
    "url": "https://documents.ottawa.ca/sites/default/files/ottawafloodprotection_en.pdf"
   },
   {
    "title": "How can I best protect my home? (Town of Essex)",
    "url": "https://www.essex.ca/live/home-and-property/basement-flooding/how-can-i-best-protect-my-home/"
   }
  ]
 },
 {
  "id": "backwater",
  "name": "Check and clean the backwater valve",
  "area": "Water and drains",
  "needs": "backwater",
  "mins": 20,
  "who": "handy",
  "level": 1,
  "why": "This flap stops city sewage from coming up your basement drain, but only if it can close.",
  "steps": [
   "Tell everyone not to flush or run water, then put on rubber gloves and eye protection. Do this again before very heavy rain.",
   "Find the access box, usually a cover in the basement floor, lift the lid and unscrew the plug.",
   "Shine a flashlight on the gate, the flap inside, and look for debris on it and under it.",
   "Rinse debris away with a hose or bucket of water, and scrub off any grease.",
   "Lift and lower the gate to check it moves freely, and look for a cracked rubber ring.",
   "Screw the plug back tightly, close the lid, and wash your hands well."
  ],
  "get": [
   "Rubber gloves",
   "Safety glasses",
   "Flashlight",
   "Bucket or hose",
   "Long-handled brush"
  ],
  "careful": "This is sewage: keep your child away, cover your eyes and hands, and never leave the plug off.",
  "pro": "The gate is stuck or broken, the plug will not seal, or sewage comes up a drain: call a licensed plumber or drain contractor.",
  "kind": "season",
  "months": [
   3,
   10
  ],
  "from": [
   {
    "title": "Basement flooding infographic 2026 (City of Toronto)",
    "url": "https://www.toronto.ca/wp-content/uploads/2026/04/9694-basement-flooding-infographic-2026.pdf"
   },
   {
    "title": "Protective plumbing devices (City of Hamilton)",
    "url": "https://hamilton.ca/home-neighbourhood/house-home/basement-flooding/protective-plumbing-devices"
   }
  ]
 },
 {
  "id": "taps-off",
  "name": "Shut off and drain the outdoor taps",
  "area": "Water and drains",
  "needs": "any",
  "mins": 20,
  "who": "anyone",
  "level": 1,
  "why": "Water left in an outdoor tap can freeze and split a pipe inside your wall.",
  "steps": [
   "Unscrew every hose, splitter and spray nozzle, drain them, and store them inside.",
   "Find the indoor shut-off for each outdoor tap, usually near where the pipe goes through the wall.",
   "Turn that valve off, then go outside and open the tap so the water runs out.",
   "If the indoor valve has a small drain cap, hold a cup under it, let it drip, then close it.",
   "Leave the outdoor tap open for the winter so leftover water has room to expand.",
   "Also drain rain barrels and any garden watering lines."
  ],
  "get": [
   "Small bucket or cup",
   "Pliers for a stuck hose"
  ],
  "careful": "A hose left on keeps water trapped in the tap, even on a frost-free tap.",
  "pro": "The indoor valve will not turn or close fully, or you cannot find one: call a licensed plumber before the first hard frost.",
  "kind": "season",
  "months": [
   10
  ],
  "from": [
   {
    "title": "Preventing frozen pipes (Region of Peel)",
    "url": "https://peelregion.ca/water/pipes-downspouts/preventing-water-related-issues/preventing-frozen-pipes"
   },
   {
    "title": "Prevent or thaw frozen pipes (City of Toronto)",
    "url": "https://www.toronto.ca/services-payments/water-environment/your-water-pipes-meter/water-related-help-advice/prevent-or-thaw-frozen-pipes/"
   }
  ]
 },
 {
  "id": "taps-on",
  "name": "Turn the outdoor taps back on",
  "area": "Water and drains",
  "needs": "any",
  "mins": 20,
  "who": "anyone",
  "level": 2,
  "why": "A pipe that split over winter only shows itself when the water comes back on.",
  "steps": [
   "Wait until nights stay above 0 °C, then close the outdoor tap and look for cracks or loose parts.",
   "Inside, close the small drain cap if there is one, then open the indoor valve slowly.",
   "Look for drips at the indoor valve and along the pipe.",
   "Open the outdoor tap slowly while a second person watches the pipe and wall inside.",
   "Let it run for a few minutes, then close it and check inside once more."
  ],
  "get": [
   "Flashlight",
   "Towel"
  ],
  "careful": "If you see any water inside, close the indoor valve right away.",
  "pro": "Water shows inside, or the flow outside stays weak: shut the indoor valve and call a licensed plumber.",
  "kind": "season",
  "months": [
   5
  ],
  "from": [
   {
    "title": "How to turn on your outdoor faucet after winter (ATCO)",
    "url": "https://www.atcoenergy.com/blog/how-to-turn-on-your-outdoor-faucet-after-winter"
   }
  ]
 },
 {
  "id": "frozen-pipes",
  "name": "Get the pipes ready for deep cold",
  "area": "Water and drains",
  "needs": "any",
  "mins": 60,
  "who": "handy",
  "level": 1,
  "why": "One frozen pipe can burst and soak a whole floor of the house.",
  "steps": [
   "Find pipes in cold spots, such as the garage, crawl space and outside walls, and slip foam covers over them.",
   "Seal any drafts near them, and keep rooms with pipes above 8 °C. Never block a vent or a fresh-air pipe: the furnace and water heater need that air to burn safely.",
   "On very cold nights, open the cabinet doors under sinks on outside walls. Move cleaners out of reach first.",
   "Below -15 °C, run a pencil-thin stream of water from the tap most likely to freeze.",
   "If a pipe freezes, open the tap and warm the pipe with a hair dryer, never a flame.",
   "Before any winter trip, leave the heat on, shut the main water valve, and have someone check the house."
  ],
  "get": [
   "Foam pipe covers",
   "Weatherstripping or caulking",
   "Hair dryer"
  ],
  "careful": "Never thaw a pipe with a torch, open flame or propane heater, and never leave any heat source unattended.",
  "pro": "A pipe bursts, or there is still no water after thawing: close the main shut-off and call a licensed plumber.",
  "kind": "season",
  "months": [
   11
  ],
  "from": [
   {
    "title": "Prevent or thaw frozen pipes (City of Toronto)",
    "url": "https://www.toronto.ca/services-payments/water-environment/your-water-pipes-meter/water-related-help-advice/prevent-or-thaw-frozen-pipes/"
   },
   {
    "title": "Preventing frozen pipes (Region of Peel)",
    "url": "https://peelregion.ca/water/pipes-downspouts/preventing-water-related-issues/preventing-frozen-pipes"
   }
  ]
 },
 {
  "id": "leaks",
  "name": "Look for leaks and test the toilets",
  "area": "Water and drains",
  "needs": "any",
  "mins": 45,
  "who": "anyone",
  "level": 2,
  "why": "Slow leaks rot floors, grow mould and quietly run up the water bill.",
  "steps": [
   "With a flashlight and dry tissue, feel the pipes under every sink and behind every toilet.",
   "Look behind the washer and dishwasher for bulging or cracked hoses, around the water heater, and at ceilings below bathrooms.",
   "Put a few drops of food colouring in each toilet tank, and wait 15 minutes without flushing.",
   "If colour shows in the bowl, replace the flapper, the rubber seal inside the tank; then flush.",
   "Look for cracked, loose or black caulking around the tub. Cut it out, let the gap dry, and redo it with bathroom silicone.",
   "Read the water meter, use no water for two hours, and read it again; it should not change."
  ],
  "get": [
   "Flashlight",
   "Tissue or paper towel",
   "Food colouring",
   "Replacement toilet flapper"
  ],
  "careful": "Dry anything wet right away, because mould can start growing within 48 hours.",
  "pro": "The meter moves but you find no leak, a ceiling is stained, or the floor by a toilet is soft: call a licensed plumber.",
  "kind": "every",
  "n": 6,
  "unit": "month",
  "from": [
   {
    "title": "Three steps to cost-effective home flood protection (City of Ottawa and Intact Centre)",
    "url": "https://documents.ottawa.ca/sites/default/files/ottawafloodprotection_en.pdf"
   },
   {
    "title": "Detecting toilet leaks (New York City Environmental Protection)",
    "url": "https://www.nyc.gov/site/dep/water/detecting-toilet-leaks.page"
   }
  ]
 },
 {
  "id": "washer-hoses",
  "name": "Replace the washing machine hoses",
  "area": "Water and drains",
  "needs": "washer",
  "mins": 45,
  "who": "handy",
  "level": 2,
  "why": "These hoses are always under pressure, and one that bursts can flood the house in an hour.",
  "steps": [
   "Unplug the washer, close both water taps behind it, and pull it out gently.",
   "Hold a bucket under each hose, and unscrew them from the taps and the machine.",
   "Fit new braided stainless steel hoses with fresh rubber washers, hot to hot and cold to cold.",
   "Tighten by hand, then about a quarter turn with pliers.",
   "Open the taps, look for drips, then push the washer back without kinking the hoses.",
   "Write the date on a tag, and look for bulges or cracks each time you check for leaks."
  ],
  "get": [
   "Two braided stainless steel washer hoses",
   "Pliers",
   "Bucket",
   "Towels"
  ],
  "careful": "The washer is heavy and can tip or trap fingers, so move it with two adults and your child elsewhere.",
  "pro": "The taps behind the washer will not close or drip when closed: call a licensed plumber.",
  "kind": "every",
  "n": 5,
  "unit": "year",
  "from": [
   {
    "title": "Washer stainless steel inlet hoses (GE Appliances)",
    "url": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=37076"
   },
   {
    "title": "Washing machine hoses (Wawanesa Insurance, Canada)",
    "url": "https://www.wawanesa.com/canada/blog/washing-machine-hoses"
   }
  ]
 },
 {
  "id": "well",
  "name": "Test the well water",
  "area": "Water and drains",
  "needs": "well",
  "mins": 45,
  "who": "anyone",
  "level": 1,
  "why": "Nobody checks a private well but you, and bad water often looks and tastes fine.",
  "steps": [
   "Pick up a test bottle from your public health unit or a Public Health Ontario lab.",
   "Follow the kit's instructions, use only its bottle, do not rinse it, and fill it to the line.",
   "Keep it cool and drop it off the same day. It must be tested within 48 hours.",
   "Read the result in 2 to 4 business days; any E. coli means the water is unsafe to drink.",
   "Once a year, also pay for a nitrate test, which matters most for babies and young children.",
   "Each spring, check that the well cap is tight and rain drains away from the well."
  ],
  "get": [
   "Sample bottle from the health unit",
   "Cooler bag with an ice pack"
  ],
  "careful": "If E. coli is found, boil or replace all water used for drinking, cooking and brushing teeth until a new test is clear. If nitrate is high, do not boil the water, because that makes it stronger: use bottled water for children and call the health unit.",
  "pro": "A test finds bacteria twice, or the cap or casing is damaged: call your public health unit first, then a licensed well contractor.",
  "kind": "season",
  "months": [
   4,
   7,
   10
  ],
  "from": [
   {
    "title": "Test your private drinking water source (Public Health Ontario, June 2026)",
    "url": "https://www.publichealthontario.ca/en/about/news/2026/06/well-water-testing"
   },
   {
    "title": "Well water testing (Public Health Ontario)",
    "url": "https://www.publichealthontario.ca/en/Laboratory-Services/Well-Water-Testing"
   }
  ]
 },
 {
  "id": "septic",
  "name": "Book the septic check and filter clean",
  "area": "Water and drains",
  "needs": "septic",
  "mins": 30,
  "who": "pro",
  "level": 1,
  "why": "A neglected tank pushes solids into the yard pipes, and replacing that system costs a fortune.",
  "steps": [
   "Book a licensed sewage hauler or septic company, and tell them the date of the last pump-out.",
   "Every year, ask them to clean the outlet filter and measure the sludge and scum in the tank.",
   "Pump the tank only when the check says so, usually every 3 to 5 years.",
   "Walk the yard yourself: look for soggy or extra-green patches, sewage smells, and damaged lids.",
   "Keep cars, sheds and trees off the tank and pipes, and flush no wipes, even \"flushable\" ones.",
   "File the receipt, because an inspector may accept a recent pump-out record."
  ],
  "get": [
   "Folder for receipts and a sketch of where the tank is"
  ],
  "careful": "Never open, lean over or enter the tank: the gas inside can kill, and a child can fall through a loose lid.",
  "pro": "Sewage smell, soggy ground, slow drains everywhere or sewage backing up: stop using water and call a licensed septic contractor the same day.",
  "kind": "season",
  "months": [
   10
  ],
  "from": [
   {
    "title": "Maintaining your septic system (Town of Bracebridge)",
    "url": "https://www.bracebridge.ca/town-services/building-services/septic-systems/maintaining-your-septic-system/"
   },
   {
    "title": "Caring for your septic system (Region of Waterloo)",
    "url": "https://www.regionofwaterloo.ca/media/zc5bmygg/4839289-region_of_waterloo_source_water_protection_septic_system_fact_sheet.pdf"
   }
  ]
 },
 {
  "id": "basement-damp",
  "name": "Check the basement for damp",
  "area": "Water and drains",
  "needs": "basement",
  "mins": 15,
  "who": "anyone",
  "level": 2,
  "why": "A damp basement grows mould that your family then breathes.",
  "steps": [
   "Put a humidity gauge in the basement for a day; aim for 30 to 50 percent.",
   "If it reads over 50 percent, close the basement windows and run a dehumidifier.",
   "Unplug the dehumidifier, rinse its filter and bucket, then empty it often or run its hose to a drain.",
   "Look for stains, musty smells and drips from cold pipes. In January, look for wet windows upstairs too.",
   "Store things in lidded plastic bins, off the floor and away from outside walls."
  ],
  "get": [
   "Humidity gauge",
   "Dehumidifier",
   "Lidded plastic bins"
  ],
  "careful": "Plug the dehumidifier straight into the wall, and keep the cord and bucket away from your child.",
  "pro": "Water keeps coming through a wall or floor, or mould covers more than about 1 square metre: call a waterproofing contractor or a mould professional.",
  "kind": "season",
  "months": [
   1,
   5,
   7,
   9
  ],
  "from": [
   {
    "title": "Guide to addressing moisture and mould indoors (Health Canada)",
    "url": "https://www.canada.ca/en/health-canada/services/publications/healthy-living/addressing-moisture-mould-your-home.html"
   },
   {
    "title": "Water damage tips (Desjardins)",
    "url": "https://www.desjardins.com/en/tips/water-damage-what-to-do.html"
   }
  ]
 },
 {
  "id": "softener",
  "name": "Check the water softener salt",
  "area": "Water and drains",
  "needs": "softener",
  "mins": 10,
  "who": "anyone",
  "level": 3,
  "why": "Without salt, hard water starts leaving scale in your pipes and heater again.",
  "steps": [
   "Lift the lid of the salt tank and look; refill when it is a quarter to half full.",
   "Push a broom handle gently down through the salt to find any hard crust with a gap underneath.",
   "Break up a crust gently with the handle, and never bang on the tank.",
   "Add clean pellet or nugget softener salt, and do not overfill it in a damp basement.",
   "Look for leaks, and check that the hardness setting matches your city's water."
  ],
  "get": [
   "Softener salt, pellets or nuggets",
   "Broom handle"
  ],
  "careful": "",
  "pro": "The salt never goes down, the water stays hard, or the softener runs constantly: call the softener's service company or a plumber.",
  "kind": "every",
  "n": 1,
  "unit": "month",
  "from": [
   {
    "title": "Checking salt level and adding salt (GE Appliances)",
    "url": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=21066"
   },
   {
    "title": "GE water softener manual, page 13",
    "url": "https://www.manualslib.com/manual/1078594/Ge-Gxss20b.html?page=13"
   }
  ]
 },
 {
  "id": "floor-drains",
  "name": "Pour water down unused drains",
  "area": "Water and drains",
  "needs": "any",
  "mins": 10,
  "who": "anyone",
  "level": 3,
  "why": "A dried-out drain lets sewer gas into the house, and a jug of water stops it.",
  "steps": [
   "Find the floor drain, often near the furnace or laundry, and move anything sitting on it.",
   "Wipe lint, hair and dirt off the grate so flood water could get away.",
   "Pour in a full pitcher of water to refill the trap that blocks sewer smells.",
   "Run spare sinks, tubs and showers for a minute, and flush any toilet nobody uses.",
   "Pull the hair out of any tub or shower drain that runs slowly."
  ],
  "get": [
   "Large pitcher or jug",
   "Rubber gloves"
  ],
  "careful": "Never mix drain cleaners with each other or with bleach; the fumes can be deadly.",
  "pro": "A sewage smell that stays after topping up, or water coming up the drain: call a licensed plumber.",
  "kind": "every",
  "n": 6,
  "unit": "month",
  "from": [
   {
    "title": "CMHC: Home Maintenance Schedule (About Your House CE 47)",
    "url": "https://assets.cmhc-schl.gc.ca/sf/project/archive/publications/about_your_house-votre_maison/63218.pdf"
   },
   {
    "title": "Tarion: Fall home maintenance checklist",
    "url": "https://www.tarion.com/node/970"
   }
  ]
 },
 {
  "id": "leak-alarms",
  "name": "Set out and test water leak alarms",
  "area": "Water and drains",
  "needs": "any",
  "mins": 15,
  "who": "anyone",
  "level": 3,
  "why": "A cheap alarm on the floor catches a leak while it is still a puddle.",
  "steps": [
   "The first time, buy a few battery water alarms from a hardware store, the kind whose battery door is screwed shut.",
   "Set them by the water heater, washer, floor drain and sump pump: on the floor only in rooms your child cannot get into, otherwise behind the tank or washer.",
   "Each year, put in fresh batteries.",
   "Test each one by running a little water into a tub until it touches the sensor.",
   "Dry it off and put it back in its spot."
  ],
  "get": [
   "Battery water alarms",
   "Fresh batteries"
  ],
  "careful": "Keep the alarms and their batteries where a toddler cannot get at them.",
  "pro": "An alarm keeps sounding and you cannot find the leak: shut the main water valve and call a licensed plumber.",
  "kind": "every",
  "n": 1,
  "unit": "year",
  "from": [
   {
    "title": "Government of Canada: Water alarms",
    "url": "https://www.canada.ca/en/services/policing/emergencies/preparedness/get-prepared/hazards-emergencies/floods/flood-risk/prevent-flood-damage/water-alarms.html"
   },
   {
    "title": "Intact Centre on Climate Adaptation: Three Steps to Cost-Effective Home Flood Protection (Huntsville copy)",
    "url": "https://huntsville.ca/media/napjemx4/three-steps-home-flood-pretection-qr.pdf"
   }
  ]
 },
 {
  "id": "around-house",
  "name": "Walk around the house: water and cracks",
  "area": "Outside",
  "needs": "any",
  "mins": 45,
  "who": "anyone",
  "level": 1,
  "why": "Water that sits beside the house ends up in the basement.",
  "steps": [
   "Go out in the rain, or just after, and see where water sits.",
   "Make each downspout, the pipe down from the eavestrough, empty about 2 metres from the house.",
   "Scoop leaves out of the window wells, the dug-out spaces around basement windows.",
   "Fill low spots so the ground slopes away from the house.",
   "Look at the foundation for cracks or damp, and photograph them so you can see if they grow.",
   "From the ground, look for missing or curled shingles, loose siding and rotting wood."
  ],
  "get": [
   "Downspout extensions",
   "Shovel and clean soil",
   "Phone for photos"
  ],
  "careful": "Stay off the roof. Only fit window well covers that open easily from inside, because that window may be a way out in a fire.",
  "pro": "Water still comes in, or a crack is growing or leaking: call a foundation contractor. Missing shingles: a roofer.",
  "kind": "season",
  "months": [
   4,
   11
  ],
  "from": [
   {
    "title": "Three steps to cost-effective home flood protection (City of Ottawa and Intact Centre)",
    "url": "https://documents.ottawa.ca/sites/default/files/ottawafloodprotection_en.pdf"
   },
   {
    "title": "Home Maintenance Schedule CE 47 (CMHC)",
    "url": "https://assets.cmhc-schl.gc.ca/sf/project/archive/publications/about_your_house-votre_maison/63218.pdf"
   }
  ]
 },
 {
  "id": "eavestroughs",
  "name": "Clean the eavestroughs",
  "area": "Outside",
  "needs": "any",
  "mins": 120,
  "who": "handy",
  "level": 1,
  "why": "Blocked eavestroughs spill water beside the house, and that water can end up in the basement.",
  "steps": [
   "Pick a dry, calm day, look up for power wires first, and have a second adult hold the ladder.",
   "Scoop leaves out of the eavestroughs, the metal channels along the roof edge, into a bucket.",
   "Pour a bucket of water in at the far end and watch that it comes out of every downspout.",
   "Look for loose joints, sagging sections and leaks, then tighten or seal them.",
   "Make sure each downspout ends about 2 metres from the house wall and drains away from it."
  ],
  "get": [
   "Sturdy ladder",
   "Work gloves",
   "Scoop and two buckets",
   "Eavestrough sealant"
  ],
  "careful": "Keep yourself, the ladder and tools at least 3 metres from overhead power lines and away from the pole where power enters the house.",
  "pro": "If the eavestrough is above one storey, near wires, or you are unsure on a ladder, hire an eavestrough cleaning company.",
  "kind": "season",
  "months": [
   4,
   11
  ],
  "from": [
   {
    "title": "Home Maintenance Schedule CE 47 (CMHC)",
    "url": "https://assets.cmhc-schl.gc.ca/sf/project/archive/publications/about_your_house-votre_maison/63218.pdf"
   },
   {
    "title": "Home flood protection infographic (Intact Centre, University of Waterloo)",
    "url": "https://intactcentreclimateadaptation.ca/wp-content/uploads/2025/01/IntactCentre-Home-flood-pretection-infographic.pdf"
   }
  ]
 },
 {
  "id": "thaw",
  "name": "Clear snow and drains before the thaw",
  "area": "Outside",
  "needs": "any",
  "mins": 30,
  "who": "anyone",
  "level": 1,
  "why": "When the snow goes all at once, the water by your walls heads for the basement.",
  "steps": [
   "Do this when a mild spell or rain is forecast and snow is still on the ground.",
   "Shovel snow about 1 to 1.5 metres back from the house, onto the lawn.",
   "Clear snow and ice out of window wells and away from basement doors.",
   "Free the ends of downspouts and the sump pipe so water runs away from the house.",
   "Rake leaves, ice and litter off the storm drain at the curb, watching for cars.",
   "After the first big melt, check basement walls and floor for damp spots."
  ],
  "get": [
   "Snow shovel",
   "Rake",
   "Ice breaker",
   "Work gloves"
  ],
  "careful": "Rake the storm drain from the sidewalk side and never lift its grate.",
  "pro": "Water seeping through a wall or floor, or a crack that keeps growing: call a waterproofing contractor. A street drain that stays blocked: call your city.",
  "kind": "season",
  "months": [
   3
  ],
  "from": [
   {
    "title": "Insurance Bureau of Canada: Spring (seasonal safety)",
    "url": "https://www.ibc.ca/stay-protected/seasonal-safety/spring"
   },
   {
    "title": "Government of Canada: Clear snow and ice",
    "url": "https://www.canada.ca/en/services/policing/emergencies/preparedness/get-prepared/hazards-emergencies/floods/flood-risk/prevent-flood-damage/clear-snow-and-ice.html"
   }
  ]
 },
 {
  "id": "deck-check",
  "name": "Check the deck, railings and stairs",
  "area": "Outside",
  "needs": "deck",
  "mins": 60,
  "who": "handy",
  "level": 1,
  "why": "A rotten board or loose railing can drop people, and the damage often hides underneath.",
  "steps": [
   "Push hard on every railing, post and stair rail; nothing should wobble or sway.",
   "Look at the ledger, the board that fastens the deck to the house; it needs bolts or lag screws, not only nails.",
   "Check that metal or plastic flashing covers the ledger top, so water cannot run behind it.",
   "Poke damp spots, posts and joists with a screwdriver; soft or crumbling wood is rot.",
   "Tighten loose bolts and screws, and replace rusted ones with outdoor-rated fasteners.",
   "Fix raised nails, splinters and steps that moved over the winter."
  ],
  "get": [
   "Screwdriver or awl",
   "Flashlight",
   "Wrench set",
   "Outdoor-rated screws and bolts"
  ],
  "careful": "If a railing wobbles or the deck sways, keep everyone off until it is fixed.",
  "pro": "Call a deck builder or home inspector for a rotten or nailed-only ledger, a swaying deck, or any deck over 10 years old.",
  "kind": "season",
  "months": [
   5
  ],
  "from": [
   {
    "title": "Deck inspection and deck safety (Mike Holmes, Make It Right)",
    "url": "https://makeitright.ca/holmes-advice/exterior-renovation-and-landscape-construction/deck-inspection-and-deck-safety/"
   },
   {
    "title": "Check Your Deck consumer checklist (North American Deck and Railing Association)",
    "url": "https://www.nadra.org/wp-content/uploads/2023/05/NADRA_DSM_Checklist.pdf"
   }
  ]
 },
 {
  "id": "deck-seal",
  "name": "Water-test the deck, seal it if needed",
  "area": "Outside",
  "needs": "deck",
  "mins": 30,
  "who": "handy",
  "level": 2,
  "why": "Sealed wood sheds water, so the deck cracks less and lasts longer.",
  "steps": [
   "Sprinkle water on the boards. If it beads up, mark this done: the deck is fine for another year.",
   "If it soaks in, plan a full day. Fix loose or rotten boards first.",
   "Scrub gently with deck cleaner, rinse well, and let it dry for at least two warm days.",
   "Brush on a thin coat of deck stain or sealer, following the label for temperature and drying time.",
   "Lay oily rags flat outdoors to dry before you throw them out. Piled up, they can catch fire."
  ],
  "get": [
   "Deck cleaner",
   "Stiff brush and hose",
   "Penetrating deck stain or sealer",
   "Brush or pad applicator",
   "Gloves and eye protection"
  ],
  "careful": "Never mix bleach with anything containing ammonia; it makes a poisonous gas.",
  "pro": "",
  "kind": "season",
  "months": [
   8
  ],
  "from": [
   {
    "title": "Deck finishing guide (USDA Forest Products Laboratory, hosted by Building Advisor)",
    "url": "https://buildingadvisor.com/wp-content/uploads/2015/04/USDA-Deck-Finishing.pdf"
   },
   {
    "title": "Deck inspection and deck safety (Mike Holmes, Make It Right)",
    "url": "https://makeitright.ca/holmes-advice/exterior-renovation-and-landscape-construction/deck-inspection-and-deck-safety/"
   }
  ]
 },
 {
  "id": "trees",
  "name": "Look over the trees near the house",
  "area": "Outside",
  "needs": "trees",
  "mins": 30,
  "who": "anyone",
  "level": 2,
  "why": "A dead branch is cheaper to remove than the roof or car it lands on.",
  "steps": [
   "Before the leaves open, stand back and look at each tree from all sides.",
   "Look for dead or hanging branches, splits in the trunk, and mushrooms growing at the base.",
   "Look for a new lean, or soil lifting around the roots; keep away and call an arborist right away.",
   "Check whether branches touch the roof, siding or the wire running to your house.",
   "Book a certified arborist, a trained tree specialist, for anything large, high or cracked.",
   "Look again after every major wind or ice storm."
  ],
  "get": [
   "Binoculars",
   "Phone camera"
  ],
  "careful": "Never prune near a power line; electricity can jump, so stay 3 metres back, and 10 metres from a fallen line.",
  "pro": "Call your local electricity company about any branch near wires, and a certified arborist for large, cracked or leaning trees.",
  "kind": "season",
  "months": [
   3
  ],
  "from": [
   {
    "title": "Tree risk management (Purdue University Extension)",
    "url": "https://www.purdue.edu/fnr/extension/tree-risk-management-what-every-property-owner-needs-to-know/"
   },
   {
    "title": "Landscaping and tree pruning (Electrical Safety Authority)",
    "url": "https://esasafe.com/safety/powerline-safety/landscaping-and-tree-pruning"
   }
  ]
 },
 {
  "id": "driveway",
  "name": "Repair driveway cracks, walks and steps",
  "area": "Outside",
  "needs": "driveway",
  "mins": 150,
  "who": "handy",
  "level": 3,
  "why": "Water freezing in small cracks turns them into big ones, and uneven steps trip people.",
  "steps": [
   "Walk the driveway, walks and steps, and mark cracks, loose stones and raised edges.",
   "Pull weeds, sweep the cracks clean, and let them dry.",
   "Fill cracks with a filler made for your surface, asphalt or concrete, following the label.",
   "Lift and re-level loose paving stones, and fix any broken step or loose handrail.",
   "Reseal asphalt only when it looks grey and worn, roughly every 3 years, never every year."
  ],
  "get": [
   "Stiff broom",
   "Crack filler for asphalt or concrete",
   "Gravel or paver sand",
   "Asphalt sealer, only in sealing years"
  ],
  "careful": "Keep children and pets off fresh filler and sealer until the label says it is dry.",
  "pro": "Call a paving or concrete contractor for sinking, large broken areas, or a surface that now drains toward the house.",
  "kind": "season",
  "months": [
   6
  ],
  "from": [
   {
    "title": "Home Maintenance Schedule CE 47 (CMHC)",
    "url": "https://assets.cmhc-schl.gc.ca/sf/project/archive/publications/about_your_house-votre_maison/63218.pdf"
   },
   {
    "title": "How often to sealcoat a driveway (SealMaster)",
    "url": "https://sealmaster.net/faq/often-sealcoat-parking-lot-driveway/"
   }
  ]
 },
 {
  "id": "fence",
  "name": "Check the fence and gate latches",
  "area": "Outside",
  "needs": "fence",
  "mins": 45,
  "who": "handy",
  "level": 2,
  "why": "A gate that really latches keeps a small child in the yard.",
  "steps": [
   "Push each fence post; frost may have loosened or lifted some over the winter.",
   "Open each gate and let go; make sure it swings freely and the latch catches every time.",
   "Tighten hinges and latches, and replace rusted screws, loose boards and anything sharp.",
   "Look along the bottom for gaps a toddler could crawl through, and close them."
  ],
  "get": [
   "Screwdriver or drill",
   "Outdoor-rated screws",
   "Replacement latch",
   "Outdoor paint or stain"
  ],
  "careful": "A fence does not replace watching a toddler, above all where there is a pool, pond or road nearby.",
  "pro": "Call a fence contractor if several posts lean or have rotted at the ground.",
  "kind": "season",
  "months": [
   4
  ],
  "from": [
   {
    "title": "Home Maintenance Schedule CE 47 (CMHC)",
    "url": "https://assets.cmhc-schl.gc.ca/sf/project/archive/publications/about_your_house-votre_maison/63218.pdf"
   },
   {
    "title": "Fences (City of Toronto)",
    "url": "https://www.toronto.ca/services-payments/building-construction/fences-pools-decks/fences/"
   }
  ]
 },
 {
  "id": "mower",
  "name": "Service the lawn mower, then store it",
  "area": "Outside",
  "needs": "mower",
  "mins": 45,
  "who": "handy",
  "level": 3,
  "why": "A sharp, clean mower starts easily and is less likely to quit in June.",
  "steps": [
   "With the engine cold, pull the wire off the spark plug, take the battery out, or unplug it if it has a cord.",
   "Clean dried grass from underneath, then remove the blade and have it sharpened and balanced, or replace it.",
   "Refit the blade as tight as the manual says.",
   "On a gas mower, change the oil and fit a new air filter; replace the spark plug about every two years.",
   "In April, reconnect it outside, add fresh gas, and check that the engine stops when you let go of the handle.",
   "In November, clean it. Run a gas mower outdoors, away from doors and windows, until the gas is gone, or add stabilizer, as the manual says, before you store it."
  ],
  "get": [
   "Oil listed in the manual",
   "Air filter",
   "Spark plug",
   "Heavy gloves",
   "Wrench",
   "Fresh gasoline"
  ],
  "careful": "Always disconnect the spark plug, battery or cord before your hands go near the blade, and keep young children far away while mowing. Never run a gas mower in the garage.",
  "pro": "Call a small engine repair shop if it leaks gas, shakes badly, or keeps running after you let go of the handle.",
  "kind": "season",
  "months": [
   4,
   11
  ],
  "from": [
   {
    "title": "Mower Maintenance (University of Illinois Extension)",
    "url": "https://extension.illinois.edu/lawns/mower-maintenance"
   },
   {
    "title": "Lawnmowers (Montreal Children's Hospital)",
    "url": "https://montrealchildrenshospital.ca/health-info/lawnmowers"
   }
  ]
 },
 {
  "id": "snowblower",
  "name": "Get the snow blower ready, then store it",
  "area": "Outside",
  "needs": "snowblower",
  "mins": 45,
  "who": "handy",
  "level": 2,
  "why": "Old gas left in the tank is a common reason it will not start in a storm.",
  "steps": [
   "Before either visit, let the engine cool and pull the wire off the spark plug.",
   "In April, change the engine oil, clean the machine, and tighten loose nuts and bolts.",
   "In April, reconnect the wire and run it outdoors until the gas is gone, as the manual describes.",
   "In November, check oil, belts, tires, and skid shoes, the metal feet that set the height.",
   "In November, confirm you have spare shear pins, small bolts made to break before the machine does.",
   "Reconnect the wire, add fresh gas and test it outside before the first storm."
  ],
  "get": [
   "Oil listed in the manual",
   "Spare shear pins for your model",
   "Fuel stabilizer",
   "Fresh gasoline",
   "Clean-out stick"
  ],
  "careful": "Never clear a clogged chute by hand: stop the engine, wait, and use a stick. Never run it in the garage.",
  "pro": "Call a small engine repair shop if it will not start, a belt is cracked, or it leaks fuel.",
  "kind": "season",
  "months": [
   4,
   11
  ],
  "from": [
   {
    "title": "Power Shift Snowthrower Operator's Manual (Toro)",
    "url": "https://www.toro.com/getpub/24920"
   },
   {
    "title": "GCV and GSV engine storage (Honda)",
    "url": "https://engines.honda.com/support-and-service/storage-and-transportation/gcv-and-gsv"
   }
  ]
 },
 {
  "id": "mice",
  "name": "Block holes that let mice in",
  "area": "Outside",
  "needs": "any",
  "mins": 90,
  "who": "handy",
  "level": 2,
  "why": "Closing a pencil-wide gap in September beats trapping mice all winter.",
  "steps": [
   "Walk around the house and garage, looking low and high for any gap wider than a pencil, about 6 mm.",
   "Stuff steel wool into small gaps around pipes, then caulk over it. Around wires use caulk only, because steel wool carries electricity.",
   "Cover openings you can reach safely from the ground with 6 mm metal mesh. Leave furnace, gas, dryer and fresh-air vents alone; the dryer outlet only needs a flap that closes. For attic or roof vents, call a roofer or a pest control company.",
   "Replace worn sweeps and weather stripping under outside doors, including the garage door.",
   "Cut back tall grass, and keep firewood off the ground and away from the house.",
   "Store pet food, seed and feed in metal bins with tight lids."
  ],
  "get": [
   "Coarse steel wool",
   "Outdoor caulking",
   "6 mm (1/4 inch) metal mesh",
   "Door sweep",
   "Metal bins with lids"
  ],
  "careful": "Do not sweep or vacuum dry droppings; wear gloves and a mask, wet them with bleach and water, then wipe.",
  "pro": "Call a licensed pest control company if you still see droppings after sealing, or before using any poison around a toddler.",
  "kind": "season",
  "months": [
   9
  ],
  "from": [
   {
    "title": "Rats and mice (Health Canada)",
    "url": "https://www.canada.ca/en/health-canada/services/pest-control-tips/rats-mice.html"
   },
   {
    "title": "Managing rat and mouse pests (Government of British Columbia)",
    "url": "https://www2.gov.bc.ca/gov/content/environment/pesticides-pest-management/managing-pests/animals/rodents"
   }
  ]
 },
 {
  "id": "garage-door",
  "name": "Test the garage door safety stop",
  "area": "Outside",
  "needs": "garageopener",
  "mins": 10,
  "who": "anyone",
  "level": 1,
  "why": "A closing garage door can trap a small child if its safety stop has quit working.",
  "steps": [
   "Keep your child inside, then look at the springs, cables and rollers for fraying or damage without touching them.",
   "Open the door fully, lay a 2x4 flat on the floor in its path, and press close.",
   "The door must hit the wood and go back up by itself.",
   "Close it again and wave a broomstick through the photo eyes, the small sensors near the floor; it must reverse.",
   "If the eye test fails, wipe the lenses with a soft cloth, straighten them and test again.",
   "Twice a year, put a little garage door spray lubricant on the hinges, rollers and tracks."
  ],
  "get": [
   "Short piece of 2x4",
   "Broomstick",
   "Soft dry cloth",
   "Garage door spray lubricant"
  ],
  "careful": "Never loosen or adjust the springs or cables; they are under strong tension and can injure you badly.",
  "pro": "If it fails either test, feels heavy, or has a frayed cable or broken spring, stop using the opener and call a garage door technician.",
  "kind": "every",
  "n": 1,
  "unit": "month",
  "from": [
   {
    "title": "Care & Maintenance (Door & Access Systems Manufacturers Association)",
    "url": "https://doors.org/garage-door-care/care-maintenance"
   },
   {
    "title": "Non-Reversing Automatic Garage Door Openers Are a Hazard (US CPSC)",
    "url": "https://www.cpsc.gov/s3fs-public/garage.pdf"
   }
  ]
 },
 {
  "id": "garage-house-door",
  "name": "Check the door from the garage to the house",
  "area": "Outside",
  "needs": "garage",
  "mins": 10,
  "who": "anyone",
  "level": 1,
  "why": "This door holds back a garage fire and car fumes, but only if it shuts by itself.",
  "steps": [
   "Open the door to the house wide, let go, and watch it.",
   "It should swing shut and click into its latch by itself, every time.",
   "If it stops short, adjust the closer or spring hinge by its instructions, then test again.",
   "Feel around the edges for air, and replace torn or flat weatherstripping.",
   "Look for holes or cracks in the door, and put a missing closer back right away.",
   "While there, lock up gasoline, antifreeze and washer fluid, or move them out of reach."
  ],
  "get": [
   "Screwdriver or small hex key",
   "Self-stick weatherstripping"
  ],
  "careful": "Never prop this door open, and keep small fingers clear while you test it.",
  "pro": "The door is cracked or warped, or still will not latch after adjusting: call a door installer or handyperson.",
  "kind": "every",
  "n": 6,
  "unit": "month",
  "from": [
   {
    "title": "Markham Fire and Emergency Services: Urgent Bulletin, Maintenance of the garage door to the interior of your house (2026)",
    "url": "https://www.markhammuseum.ca/sites/default/files/2026-01/Markham%20Fire%20-%20Urgent%20Bulletin%20-%202026-01.pdf"
   },
   {
    "title": "CMHC: Home Maintenance Schedule (About Your House CE 47)",
    "url": "https://assets.cmhc-schl.gc.ca/sf/project/archive/publications/about_your_house-votre_maison/63218.pdf"
   }
  ]
 },
 {
  "id": "standing-water",
  "name": "Empty wading pools and standing water",
  "area": "Little one",
  "needs": "toddler",
  "mins": 10,
  "who": "anyone",
  "level": 1,
  "why": "A toddler can drown in a few centimetres of water, and mosquitoes breed in it within days.",
  "steps": [
   "Walk the yard once a week, and after rain, looking for anything holding water.",
   "Tip out buckets, wheelbarrows, plant saucers and toys, and store them upside down.",
   "Empty the wading pool as soon as playtime ends, then turn it over.",
   "Put a child-proof lid on the rain barrel.",
   "Change the water in bird baths and pet bowls at least weekly."
  ],
  "get": [],
  "careful": "Stay within arm's reach whenever a small child is near water, even a wading pool.",
  "pro": "",
  "kind": "season",
  "months": [
   5,
   6,
   7,
   8,
   9
  ],
  "from": [
   {
    "title": "Canadian Paediatric Society, Caring for Kids: Water safety for young children",
    "url": "https://caringforkids.cps.ca/handouts/water_safety"
   },
   {
    "title": "City of Hamilton: Home Safety Checklist",
    "url": "https://hamilton.ca/media/10233"
   }
  ]
 },
 {
  "id": "play-set",
  "name": "Check the swing and play set",
  "area": "Outside",
  "needs": "playset",
  "mins": 15,
  "who": "anyone",
  "level": 1,
  "why": "Bolts loosen with every swing, and most serious play set injuries are falls onto hard ground.",
  "steps": [
   "Shake the frame; it should not tip, rock or lift at its anchors.",
   "Tighten nuts and bolts, twice a month while it is in heavy use, and check the plastic caps are on.",
   "Look at swing seats, chains, ropes and hooks for cracks, rust, fraying or an open gap.",
   "Feel wooden parts for splinters or cracks, and sand or replace them.",
   "Rake wood chips back under swings and slides, and top up to 9 inches (23 cm) deep.",
   "In October, bring the swing seats in. It should not be used over frozen ground."
  ],
  "get": [
   "Wrench set",
   "Sandpaper",
   "Rake",
   "Extra wood chips or play sand"
  ],
  "careful": "Keep ropes, leashes, scarves and drawstrings off the play set, and do not use climbers or slides over frozen ground.",
  "pro": "",
  "kind": "season",
  "months": [
   4,
   5,
   6,
   7,
   8,
   9,
   10
  ],
  "from": [
   {
    "title": "Outdoor Home Playground Safety Handbook (US CPSC)",
    "url": "https://www.cpsc.gov/s3fs-public/324.pdf"
   },
   {
    "title": "Built playgrounds (Parachute Canada)",
    "url": "https://parachute.ca/en/injury-topic/playgrounds-and-play-spaces/built-playgrounds/"
   }
  ]
 },
 {
  "id": "pool-gate",
  "name": "Check the pool fence, gate and latch",
  "area": "Outside",
  "needs": "pool",
  "mins": 10,
  "who": "anyone",
  "level": 1,
  "why": "Many small children who drown reached the water through an unlocked door or gate.",
  "steps": [
   "Open the gate, let go, and check it swings shut and latches by itself.",
   "Make sure the latch is beyond a child's reach and the lock works.",
   "Walk the fence for gaps, loose boards and anything a child could climb.",
   "Move chairs, planters and toys away from the fence and out of the pool.",
   "Check that every house door leading to the pool locks up high.",
   "Put the life ring, rope and first aid kit back beside the pool."
  ],
  "get": [
   "Screwdriver",
   "Spare gate latch or spring hinge"
  ],
  "careful": "A fence only buys time: stay within arm's reach of a small child near the pool.",
  "pro": "The gate will not stay latched or a post has moved: lock the door to the yard and call a fence contractor.",
  "kind": "season",
  "months": [
   4,
   5,
   6,
   7,
   8,
   9
  ],
  "from": [
   {
    "title": "Health Canada: Swimming safety",
    "url": "https://www.canada.ca/en/health-canada/services/injury-prevention/swimming-safety.html"
   },
   {
    "title": "City of Toronto: Fences",
    "url": "https://www.toronto.ca/community-people/get-involved/community/fences/"
   }
  ]
 },
 {
  "id": "coop-clean",
  "name": "Clean the coop and change the bedding",
  "area": "Outside",
  "needs": "coop",
  "mins": 40,
  "who": "anyone",
  "level": 1,
  "why": "A dry, clean coop means healthier hens and fewer germs carried into your house.",
  "steps": [
   "Leave your child with another adult, and put on coop-only boots, gloves and a mask.",
   "Scoop out droppings and wet bedding, then add fresh dry bedding.",
   "Scrub the feeder and waterer outdoors, never in the kitchen sink or bathtub, and refill them.",
   "Sniff at hen height: an ammonia smell or damp walls means the coop needs more air, even in winter.",
   "Look at every hen for low energy, swelling, coughing or a sudden drop in eggs.",
   "Leave boots outside, then wash your hands with soap and water right away."
  ],
  "get": [
   "Coop-only boots and gloves",
   "Dust mask",
   "Scoop and scraper",
   "Dry bedding such as pine shavings",
   "Outdoor scrub brush and tub"
  ],
  "careful": "Children under 5 should not touch chickens or anything in the coop; germs such as Salmonella can make them seriously ill.",
  "pro": "Call a veterinarian or the local CFIA (Canadian Food Inspection Agency) office at once for sick birds or sudden deaths; call your doctor if anyone gets diarrhea.",
  "kind": "every",
  "n": 1,
  "unit": "week",
  "from": [
   {
    "title": "Keeping your family healthy with backyard poultry (Ontario Ministry of Health, hosted by Brampton)",
    "url": "https://www.brampton.ca/EN/residents/Animal-Services/Documents/MOH%20-%20Backyard%20Poultry%20Fact%20Sheet.pdf"
   },
   {
    "title": "Tips for safely handling live poultry (Public Health Agency of Canada)",
    "url": "https://www.canada.ca/en/public-health/services/publications/healthy-living/tips-safely-handling-live-poultry.html"
   }
  ]
 },
 {
  "id": "coop-safe",
  "name": "Check the coop for gaps and predators",
  "area": "Outside",
  "needs": "coop",
  "mins": 60,
  "who": "handy",
  "level": 2,
  "why": "Raccoons and weasels need only one weak spot and one night.",
  "steps": [
   "Check every wall, floor, door and roof edge, and close any gap wider than 6 mm (1/4 inch).",
   "Replace torn chicken wire with hardware cloth, a stiff welded metal mesh with small openings.",
   "Check that mesh is buried at least 30 cm (12 inches) deep around the edge to stop digging.",
   "Test every latch; use one that raccoon paws cannot open, such as a clip or carabiner.",
   "Check that the run is covered, and that high vents are open, screened and not blowing on the roost.",
   "Clear tall grass and spilled feed, and lock the hens in every night at dusk."
  ],
  "get": [
   "Hardware cloth, 1/4 inch (6 mm)",
   "Wire cutters and heavy staples",
   "Carabiner or locking clip",
   "Work gloves"
  ],
  "careful": "Do not seal the coop airtight for winter; damp, stale air harms hens more than dry cold.",
  "pro": "",
  "kind": "season",
  "months": [
   4,
   10
  ],
  "from": [
   {
    "title": "Prevention of Predation (University of Maryland Extension)",
    "url": "https://extension.umd.edu/resource/prevention-predation"
   },
   {
    "title": "Small Scale Poultry Housing (Penn State Extension)",
    "url": "https://extension.psu.edu/small-scale-poultry-housing"
   }
  ]
 },
 {
  "id": "dryer-duct",
  "name": "Clean the dryer duct and outside vent",
  "area": "Kitchen and laundry",
  "needs": "dryer",
  "mins": 60,
  "who": "handy",
  "level": 1,
  "why": "Trapped lint burns easily, and a clear duct also dries clothes faster.",
  "steps": [
   "If your dryer runs on gas, stop here and book a TSSA-registered gas contractor. Electric dryers only: unplug it, ease it out, and take the duct (the wide pipe) off the back.",
   "Brush and vacuum lint from the duct, the wall opening and behind the dryer.",
   "Replace plastic or thin foil duct with rigid or semi-rigid metal duct, 4 inches wide on most dryers.",
   "Reconnect everything without crushing the duct, then plug the dryer back in.",
   "Run it and check outside that the vent flap opens and air blows out freely.",
   "Between cleanings, empty the lint screen every load and keep snow off the outside vent."
  ],
  "get": [
   "Dryer duct brush",
   "Vacuum",
   "Metal duct and clamps, if replacing",
   "Screwdriver",
   "Work gloves"
  ],
  "careful": "If it is a gas dryer, do not move it yourself; a strained gas pipe can leak. Never run any dryer while asleep or out.",
  "pro": "It is a gas dryer, or clothes still dry slowly after cleaning: call a TSSA-registered gas contractor for gas, or a dryer vent cleaning service.",
  "kind": "every",
  "n": 1,
  "unit": "year",
  "from": [
   {
    "title": "Government of Ontario: Dryer fire safety",
    "url": "https://www.ontario.ca/document/fire-safety-guidebook/dryer-fire-safety"
   },
   {
    "title": "NFPA: Clothes Dryer and Washing Machine Safety",
    "url": "https://www.energy.gov/sites/prod/files/2016/06/f32/NFPA_DryerWasherSafetyTips.pdf"
   }
  ]
 },
 {
  "id": "hood-filter",
  "name": "Wash the range hood grease filter",
  "area": "Kitchen and laundry",
  "needs": "rangehood",
  "mins": 15,
  "who": "anyone",
  "level": 2,
  "why": "A greasy filter above a hot stove is fuel waiting for a flame. Do it monthly if you fry often.",
  "steps": [
   "Make sure the stove is off and cool and the fan is switched off.",
   "Slide or unclip the metal mesh filter from under the hood.",
   "Soak it in hot water with dish soap, brush gently, and rinse.",
   "Wipe the grease you can reach inside the hood while the filter is out.",
   "Let the filter dry completely, then clip it back in."
  ],
  "get": [
   "Dish soap",
   "Soft brush",
   "Cloth"
  ],
  "careful": "Never use alcohol, acetone or other flammable cleaners near the stove. Do not wash a charcoal filter; replace it.",
  "pro": "",
  "kind": "every",
  "n": 3,
  "unit": "month",
  "from": [
   {
    "title": "Vissani QR027 range hood manual, care and cleaning",
    "url": "https://www.manualslib.com/manual/864918/Vissani-Qr027.html?page=16"
   },
   {
    "title": "GE Appliances: Cleaning metal grease filters",
    "url": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16685"
   }
  ]
 },
 {
  "id": "dishwasher",
  "name": "Clean the dishwasher filter",
  "area": "Kitchen and laundry",
  "needs": "dishwasher",
  "mins": 10,
  "who": "anyone",
  "level": 3,
  "why": "A clogged filter leaves dishes gritty and smelly, and people often blame the machine.",
  "steps": [
   "Pull out the bottom rack and find the round filter in the floor of the machine.",
   "Turn it a quarter turn counterclockwise, lift it out, then slide out the flat filter underneath.",
   "Rinse both under the tap and loosen stuck bits with a soft brush and dish soap.",
   "Look in the hole for glass or bones and remove them with a cloth, not bare fingers.",
   "Put both back and make sure the top one locks and does not spin freely."
  ],
  "get": [
   "Old toothbrush",
   "Dish soap",
   "Cloth"
  ],
  "careful": "Never run the dishwasher without the filters in place. Watch for broken glass in the bottom.",
  "pro": "Call an appliance technician if dirty water stays in the bottom after a clean filter and a full cycle.",
  "kind": "every",
  "n": 1,
  "unit": "month",
  "from": [
   {
    "title": "How to Clean the Dishwasher Filters (Whirlpool)",
    "url": "https://producthelp.whirlpool.com/Dishwashers/Dishwasher_Cleaning_and_Care/How_to_Clean_the_Dishwasher_Filters"
   }
  ]
 },
 {
  "id": "fridge-filter",
  "name": "Change the fridge water filter",
  "area": "Kitchen and laundry",
  "needs": "fridgefilter",
  "mins": 10,
  "who": "anyone",
  "level": 2,
  "why": "An old filter clogs, slows the water and may stop cleaning it properly.",
  "steps": [
   "Find the part number on the old filter or in the manual, and buy that exact one.",
   "Look for an NSF/ANSI mark, which shows the filter was independently tested.",
   "Turn or push the old filter out with a towel underneath, then click the new one in.",
   "Run and throw away the first water, using the amount given in the manual.",
   "Check for drips, reset the filter light, and write the date on the filter."
  ],
  "get": [
   "Replacement filter for your model",
   "Towel",
   "Jug"
  ],
  "careful": "",
  "pro": "Call an appliance technician if water keeps leaking after you refit the filter.",
  "kind": "every",
  "n": 6,
  "unit": "month",
  "from": [
   {
    "title": "When to Change the Water Filter (Whirlpool)",
    "url": "https://producthelp.whirlpool.com/Refrigeration/Water_Filter_Information/Installation_Support/When_to_Change_the_Water_Filter"
   },
   {
    "title": "The reality of tap water (Whirlpool Canada)",
    "url": "https://www.whirlpool.ca/blog/kitchen/water-filters.html"
   }
  ]
 },
 {
  "id": "tip-overs",
  "name": "Check furniture, TV, stove and blind cords",
  "area": "Little one",
  "needs": "toddler",
  "mins": 45,
  "who": "handy",
  "level": 1,
  "why": "A toddler who climbs a drawer or an open oven door can pull the whole thing down on themselves.",
  "steps": [
   "Fasten every dresser, bookcase and TV a child could climb to a wall stud with an anti-tip strap.",
   "Tug every strap, tighten loose screws, and put heavy things in the bottom drawers.",
   "With the stove cold and empty, tilt it gently. If the back lifts, its anti-tip bracket is not holding, so stop using it.",
   "Look at every blind. Replace any with a cord or loop a child can reach, or wind the cord high on a wall hook until you do.",
   "Move beds, chairs and anything climbable away from windows.",
   "Check that every low outlet has a cover or is tamper-resistant."
  ],
  "get": [
   "Anti-tip straps",
   "Wood screws and stud finder",
   "Cord cleats",
   "Outlet covers"
  ],
  "careful": "Any cord or loop a child can reach can strangle them, quickly and quietly. Tying it up is only a stopgap.",
  "pro": "Gas smell: leave first, touch no switches, then call 911 from outside. The stove bracket is missing or does not hold: stop using the stove and call an authorized appliance technician.",
  "kind": "every",
  "n": 6,
  "unit": "month",
  "from": [
   {
    "title": "Furniture, appliance and television tip-overs (Health Canada)",
    "url": "https://www.canada.ca/en/health-canada/services/household-products/furniture-appliance-television-tip-overs.html"
   },
   {
    "title": "Window covering safety (Health Canada)",
    "url": "https://www.canada.ca/en/health-canada/services/home-safety/blind-cord-safety.html"
   }
  ]
 },
 {
  "id": "window-stops",
  "name": "Check window stops before opening windows",
  "area": "Little one",
  "needs": "toddler",
  "mins": 45,
  "who": "handy",
  "level": 1,
  "why": "Children under 7 are most at risk of falling from windows, and a screen will not hold them.",
  "steps": [
   "Before the first warm days, list every window a child could reach or climb to, upstairs first.",
   "Fit window stops, small blocks that limit the opening, so it opens no more than 10 cm (4 inches).",
   "Push each window hard against its stop to prove it holds.",
   "Check an adult can quickly release every stop or guard to escape a fire.",
   "Move beds, chairs and toy boxes away from windows and balcony door handles.",
   "Keep balcony doors locked and move planters and chairs away from railings."
  ],
  "get": [
   "Window stops or guards with a quick release",
   "Screwdriver",
   "Tape measure"
  ],
  "careful": "Never screw a window permanently shut. You may need it to get out of a fire.",
  "pro": "If a window will not lock or a balcony railing moves, keep the child away and call a window installer or a carpenter.",
  "kind": "season",
  "months": [
   4
  ],
  "from": [
   {
    "title": "Fall prevention for children (Parachute Canada)",
    "url": "https://parachute.ca/en/injury-topic/fall-prevention-for-children"
   },
   {
    "title": "Window safety (Fraser Health)",
    "url": "https://www.fraserhealth.ca/windowsafety"
   }
  ]
 },
 {
  "id": "gates-crib",
  "name": "Check stair gates and crib still fit",
  "area": "Little one",
  "needs": "toddler",
  "mins": 15,
  "who": "anyone",
  "level": 1,
  "why": "Around age 2 most children can climb out of a crib or over a gate, often before you expect it.",
  "steps": [
   "Shake each gate and check it latches; the top of the stairs needs one screwed to the wall.",
   "Stop using a gate once the child can climb it, open it, or their chin reaches the top. Most gates are made for children up to age 2, so check the label on yours.",
   "Keep teaching stairs with a hand held, and close doors to risky rooms once a gate goes.",
   "Measure the child. Move to a low bed at 90 cm tall, or the first time they climb out.",
   "While the crib is still used, keep the mattress at its lowest setting and tighten loose bolts.",
   "Place the new bed away from windows and cords, with no gap between mattress and wall."
  ],
  "get": [
   "Tape measure",
   "Screwdriver or the crib's hex key",
   "Low toddler or junior bed when the time comes"
  ],
  "careful": "Never put a pressure gate, one held only by squeezing against the walls, at the top of stairs.",
  "pro": "",
  "kind": "every",
  "n": 2,
  "unit": "month",
  "from": [
   {
    "title": "Cribs, cradles and bassinets (Health Canada)",
    "url": "https://www.canada.ca/en/health-canada/services/safe-sleep/cribs-cradles-bassinets.html"
   },
   {
    "title": "Safety gates (Health Canada)",
    "url": "https://www.canada.ca/en/health-canada/services/infant-care/safety-gates.html"
   }
  ]
 },
 {
  "id": "poisons",
  "name": "Lock up cleaners, medicine and small batteries",
  "area": "Little one",
  "needs": "toddler",
  "mins": 30,
  "who": "anyone",
  "level": 1,
  "why": "A swallowed button battery can cause severe burns inside a child in as little as two hours.",
  "steps": [
   "Get down to the child's height and walk every room, including the garage and laundry area.",
   "Move cleaners, laundry pods, medicine, vitamins, alcohol and cannabis into a high, locked cabinet, in their original containers.",
   "Test each lock and latch, and keep visitors' purses and bags out of reach.",
   "Find everything with a coin-shaped battery: remotes, key fobs, scales, thermometers, candles, musical cards and toys.",
   "Keep only items whose battery door is screwed shut, and lock up spare and used batteries.",
   "Save the poison centre number, 1-844-764-7669, in both phones and post it on the fridge."
  ],
  "get": [
   "Cabinet locks or latches",
   "Small screwdriver",
   "Strong tape for used batteries"
  ],
  "careful": "If a button battery may have been swallowed, go to the nearest emergency department at once. Do not wait for signs or make the child vomit.",
  "pro": "Call 911 if the child collapses, has a seizure or struggles to breathe. For other poisonings call the poison centre at 1-844-764-7669, free, day and night.",
  "kind": "every",
  "n": 6,
  "unit": "month",
  "from": [
   {
    "title": "Factsheet: Button batteries (Health Canada)",
    "url": "https://www.canada.ca/en/health-canada/services/household-products/battery-safety/resources/factsheet-button-batteries.html"
   },
   {
    "title": "Poisoning (Parachute Canada)",
    "url": "https://parachute.ca/poisoning/"
   }
  ]
 },
 {
  "id": "car-seat",
  "name": "Check the car seat fit and expiry",
  "area": "Little one",
  "needs": "toddler",
  "mins": 20,
  "who": "anyone",
  "level": 1,
  "why": "Children outgrow the straps quietly, and a loose or expired seat may not protect them in a crash.",
  "steps": [
   "Find the expiry date on the seat's shell or label, and write it in the planner.",
   "Weigh and measure the child, then compare with the rear-facing and forward-facing limits in the manual.",
   "Keep the child rear-facing until they reach the seat's rear-facing height or weight limit.",
   "Pull the seat at the belt path; it should move no more than 2.5 cm (1 inch). If the seat faces forward, its top tether strap must be clipped to the anchor in the car and pulled tight.",
   "Set straps at or just below the shoulders rear-facing, at or just above them forward-facing.",
   "Tighten until you cannot pinch a fold at the shoulder; put the chest clip at armpit level."
  ],
  "get": [
   "Car seat manual",
   "Vehicle manual",
   "Tape measure",
   "Bathroom scale"
  ],
  "careful": "Take off snowsuits and bulky coats before buckling. Replace any seat that is expired, damaged or has been in a crash, even a small one.",
  "pro": "If the seat still moves more than 2.5 cm, ask your public health unit or a certified child passenger safety technician to check it.",
  "kind": "every",
  "n": 3,
  "unit": "month",
  "from": [
   {
    "title": "Baby passenger safety and car seats (Ottawa Public Health)",
    "url": "https://www.ottawapublichealth.ca/clinics-education-and-supports/pregnancy-and-parenting-support/babies-and-toddlers-0-4-years/baby-and-toddler-safety/baby-passenger-safety-and-car-seats/"
   },
   {
    "title": "Choosing a child car seat (Ontario government)",
    "url": "https://www.ontario.ca/page/choosing-child-car-seat"
   }
  ]
 },
 {
  "id": "recalls",
  "name": "Check for recalls on children's things",
  "area": "Little one",
  "needs": "toddler",
  "mins": 20,
  "who": "anyone",
  "level": 3,
  "why": "Recalled cribs, toys and stoves stay in homes because nobody told the owners.",
  "steps": [
   "Sign up once for email alerts at recalls-rappels.canada.ca.",
   "Photograph the model labels of the crib, car seat, gates, stroller, high chair, stove, dishwasher and dryer.",
   "Search each name on the recall site, and check the box to include archived notices.",
   "Search every second-hand or gifted item before the child uses it.",
   "If something is recalled, stop using it and follow the notice for a repair, refund or disposal."
  ],
  "get": [
   "Phone for photos of labels"
  ],
  "careful": "Do not sell or give away a recalled item.",
  "pro": "",
  "kind": "every",
  "n": 6,
  "unit": "month",
  "from": [
   {
    "title": "Unsafe children's products (Health Canada)",
    "url": "https://www.canada.ca/en/health-canada/topics/consumer-product-safety-education/online-shopping/childrens-products.html"
   },
   {
    "title": "Recalls and safety alerts (Government of Canada)",
    "url": "https://recalls-rappels.canada.ca/en"
   }
  ]
 }
];
  const FEATURES = [
 {
  "group": "Heating and cooling",
  "items": [
   {
    "id": "furnace",
    "name": "Furnace (gas, oil or propane)",
    "usual": true
   },
   {
    "id": "boiler",
    "name": "Boiler and radiators",
    "usual": false
   },
   {
    "id": "baseboard",
    "name": "Electric baseboard heaters",
    "usual": false
   },
   {
    "id": "heatpump",
    "name": "Heat pump",
    "usual": false
   },
   {
    "id": "centralair",
    "name": "Central air conditioning",
    "usual": true
   },
   {
    "id": "hrv",
    "name": "Air exchanger (HRV or ERV)",
    "usual": false
   },
   {
    "id": "humidifier",
    "name": "Humidifier on the furnace",
    "usual": false
   },
   {
    "id": "woodfire",
    "name": "Wood fireplace or wood stove",
    "usual": false
   },
   {
    "id": "gasfire",
    "name": "Gas fireplace",
    "usual": false
   }
  ]
 },
 {
  "group": "Water",
  "items": [
   {
    "id": "heatertank",
    "name": "Hot water tank",
    "usual": true
   },
   {
    "id": "tankless",
    "name": "Tankless water heater",
    "usual": false
   },
   {
    "id": "sump",
    "name": "Sump pump",
    "usual": false
   },
   {
    "id": "backwater",
    "name": "Backwater valve",
    "usual": false
   },
   {
    "id": "softener",
    "name": "Water softener",
    "usual": false
   },
   {
    "id": "well",
    "name": "Well",
    "usual": false
   },
   {
    "id": "septic",
    "name": "Septic tank",
    "usual": false
   }
  ]
 },
 {
  "group": "Inside",
  "items": [
   {
    "id": "basement",
    "name": "Basement",
    "usual": true
   },
   {
    "id": "attic",
    "name": "Attic you can look into",
    "usual": true
   },
   {
    "id": "dryer",
    "name": "Clothes dryer",
    "usual": true
   },
   {
    "id": "washer",
    "name": "Washing machine",
    "usual": true
   },
   {
    "id": "dishwasher",
    "name": "Dishwasher",
    "usual": true
   },
   {
    "id": "rangehood",
    "name": "Range hood",
    "usual": true
   },
   {
    "id": "fridgefilter",
    "name": "Fridge with a water filter",
    "usual": false
   }
  ]
 },
 {
  "group": "Outside",
  "items": [
   {
    "id": "garage",
    "name": "Garage attached to the house",
    "usual": true
   },
   {
    "id": "garageopener",
    "name": "Garage door opener",
    "usual": true
   },
   {
    "id": "driveway",
    "name": "Driveway or walkways",
    "usual": true
   },
   {
    "id": "fence",
    "name": "Fence or gates",
    "usual": true
   },
   {
    "id": "trees",
    "name": "Trees near the house",
    "usual": true
   },
   {
    "id": "deck",
    "name": "Deck",
    "usual": false
   },
   {
    "id": "bbq",
    "name": "Barbecue",
    "usual": true
   },
   {
    "id": "mower",
    "name": "Lawn mower",
    "usual": true
   },
   {
    "id": "snowblower",
    "name": "Snow blower",
    "usual": false
   },
   {
    "id": "playset",
    "name": "Swing or play set",
    "usual": false
   },
   {
    "id": "pool",
    "name": "Pool",
    "usual": false
   },
   {
    "id": "coop",
    "name": "Chicken coop",
    "usual": false
   }
  ]
 },
 {
  "group": "Family",
  "items": [
   {
    "id": "toddler",
    "name": "A toddler or small child",
    "usual": true
   }
  ]
 }
];
  if (typeof module !== 'undefined' && module.exports) module.exports = { JOBS, FEATURES };
  else { root.JOBS = JOBS; root.FEATURES = FEATURES; }
})(typeof window !== 'undefined' ? window : globalThis);
