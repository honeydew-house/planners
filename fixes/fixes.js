'use strict';
/* The ready-made fixes. The sources stand with each one.
   Edit the words freely, but keep the ids: saved work orders use them. In words: what people type when they have this problem.
   likelihood: percent, adds up to 100. facts: which house notes to show (see FACTS). call: big buttons that dial. */
const KINDS=[ // pic: the number of the picture in tools.webp
  { name: "Water and drains", pic: 5 },
  { name: "Heating and air", pic: 2 },
  { name: "Power and lights", pic: 4 },
  { name: "Appliances", pic: 3 },
  { name: "Walls, doors and floors", pic: 1 },
  { name: "Outside and roof", pic: 9 },
  { name: "Pests and smells", pic: 8 },
  { name: "Little ones", pic: 6 }
];
/* the house notes, the same ones as in the home upkeep planner: key, name, hint */
const FACTS=[
  ["filter","Furnace filter size","Printed on the edge of the filter."],
  ["water","Where the main water valve is","Which room, and where to look."],
  ["power","Where the electrical panel is","Which room, and where to look."],
  ["gas","Where the gas shut-off is","Usually near the meter."],
  ["tank","Hot water tank rented from","The company and its phone number."],
  ["heating","Heating company","Name and phone number."],
  ["plumber","Plumber","Name and phone number."],
  ["electrician","Electrician","Name and phone number."],
  ["insurance","Insurance company","Name, phone number and policy number."]
];
const FIXES=[
{
  id: "gas-smell",
  name: "Smell of gas",
  group: "Heating and air",
  words: ["gas smell", "smell gas", "smells like gas", "rotten eggs", "rotten egg smell", "smells like eggs", "eggy smell", "sulphur smell", "sulfur smell", "skunk smell", "gas leak", "leaking gas", "natural gas leak", "natural gas smell", "propane smell", "propane leak", "hissing gas", "hissing pipe", "gas odour", "gas odor", "gass smell", "furnace smells like gas", "gas"],
  urgent: true,
  title: "Gas smell: get out, then call",
  summary: "Get everyone outside now, and only then use your phone. A rotten egg smell means gas may be leaking, and one small spark can set it off. Touch no switches on the way, and do not look for the leak.",
  verdict: "call_pro",
  difficulty: "Pro only",
  time: "1 minute to get out",
  diy_cost: "$0",
  pro_cost: "$0 to $800, depending on the repair",
  call: [
    { label: "Outside? Call 911", tel: "911" },
    { label: "Or Enbridge Gas: 1-866-763-5427", tel: "18667635427" }
  ],
  facts: ["heating"],
  safety: [
    "Gas can explode. Get everyone out at once. Wrap your child in the nearest coat or blanket and go. Do not stop to pack, shut off the stove or look for the leak.",
    "Touch no switches. Leave the lights, stove knobs, thermostat, doorbell and garage door opener alone, and do not plug in or unplug anything. One spark is enough.",
    "Do not use any phone inside, not even for light or to call 911. Do not smoke or light anything.",
    "Do not start a car in the garage or near the house.",
    "A carbon monoxide alarm does not detect gas. A quiet alarm does not mean you are safe."
  ],
  causes: [
    { cause: "A leak at a joint on a gas pipe or appliance", likelihood: 40, check: "The crew finds it with a meter. A hissing sound is a sign. Never look for it yourself." },
    { cause: "A stove knob bumped on, or a burner that did not light", likelihood: 30, check: "Think back once you are outside, and tell the crew. Do not go back in to look." },
    { cause: "A furnace, water heater or fireplace not lighting properly", likelihood: 20, check: "The smell comes when the heat or hot water starts up. Tell the crew." },
    { cause: "Not gas: a dried-out drain or smelly hot water", likelihood: 10, check: "The smell is only at one sink, drain or tap. Still treat it as gas until a crew has checked." }
  ],
  steps: [
    { title: "Get everyone outside now", detail: "Reading this inside? Put the phone in your pocket and go. Wake anyone asleep and carry your child. Take pets only if they are right beside you. Touch no switches and light nothing on the way out. Read the rest once you are far from the house." },
    { title: "Leave by the nearest door", detail: "Use the nearest door, but not the garage, and leave it open behind you to let gas escape. Do not go around opening windows." },
    { title: "Go well away", detail: "Go across the street, or to a neighbour's home that is not joined to yours. In winter, get your child into a warm house quickly. Do not sit in or start a car that is parked by the house." },
    { title: "Call 911 or the gas company", detail: "Call 911. Or call Enbridge Gas, day or night, at 1-866-763-5427. Some cities have their own gas company. Not sure which one is yours, or you use propane? Call 911." },
    { title: "Stay out until they say", detail: "Do not go back in for clothes, keys or pets, even if the smell seems to fade. Tell the crew if a pet is inside. Wait until the firefighters or the gas company tell you it is safe." },
    { title: "Have it repaired before using it", detail: "The gas company makes it safe but usually does not repair appliances. Hire a heating contractor registered with TSSA, Ontario's fuel safety regulator. If the heat is off in winter, ask for the same day, because pipes can freeze." }
  ],
  tools: [],
  materials: [],
  call_pro_if: [
    "You smell rotten eggs, indoors or outdoors, even faintly.",
    "You hear hissing near a gas pipe, meter or appliance.",
    "The smell comes back after a visit.",
    "Anyone feels dizzy, sick or very sleepy. Tell 911."
  ],
  who_to_call: "911",
  prevent: "Have gas appliances checked every year by a TSSA-registered contractor, and fit covers on stove knobs your child can reach.",
  sources: [
    { title: "Smell gas? (Enbridge Gas)", url: "https://www.enbridgegas.com/ontario/safety/smell-gas" },
    { title: "Natural gas emergency (City of Kitchener)", url: "https://www.kitchener.ca/en/living-in-kitchener/natural-gas-emergency.aspx" },
    { title: "Safety violations and who repairs them (Enbridge Gas)", url: "https://enbridgegas.com/ontario/my-account/meter-maintenance/safety-violation" },
    { title: "Natural gas leaks (City of Brantford)", url: "https://www.brantford.ca/living-here/emergency-services-and-safety/emergency-preparedness/types-of-emergencies/natural-gas-leaks/" }
  ]
},
{
  id: "co-alarm",
  name: "Carbon monoxide alarm",
  group: "Heating and air",
  words: ["co alarm", "co alarm going off", "co detector", "co detector beeping", "carbon monoxide", "carbon monoxide alarm", "carbon monoxide detector", "monoxide alarm", "carbon monixide", "carbon dioxide alarm", "co2 alarm", "four beeps", "4 beeps", "loud beeping", "everyone has a headache", "headache", "dizzy", "everyone feels sick", "flu but no fever", "exhaust fumes", "car running in garage", "fumes in house"],
  urgent: true,
  title: "Carbon monoxide alarm: get outside now",
  summary: "Get everyone outside now, then call 911. Carbon monoxide is a deadly gas you cannot see or smell. A loud alarm that repeats, often four beeps and a pause, means it may be in your house. Do not look for the cause.",
  verdict: "call_pro",
  difficulty: "Pro only",
  time: "1 minute to get out",
  diy_cost: "$0, or $30 to $60 for a new alarm",
  pro_cost: "$150 to $1,500, depending on the repair",
  call: [
    { label: "Outside? Call 911", tel: "911" }
  ],
  facts: ["heating"],
  safety: [
    "High levels can kill within minutes. Wake everyone, carry your child, and get out before you do anything else.",
    "Go out even if everyone feels fine. Do not stop to reset the alarm, open windows or look for the cause.",
    "Do not go back in for any reason until firefighters say it is safe, even if the alarm has stopped.",
    "Tell 911 at once if anyone is confused, very sleepy, throwing up, has fainted or will not wake up.",
    "Never run a car in a garage, even with the door open. If you warm up in a car outside, clear snow from its exhaust pipe before you start it."
  ],
  causes: [
    { cause: "A furnace, water heater, fireplace or gas stove not burning or venting properly", likelihood: 40, check: "The crew tests for it with a meter. Tell them which of these was running." },
    { cause: "An outside vent blocked by snow or ice", likelihood: 25, check: "If you can see the vents from where you are standing, look for snow or ice over them. Tell the crew." },
    { cause: "A car, snowblower, generator or barbecue in the garage or near the house", likelihood: 20, check: "One of them was running in the last few hours. Tell 911." },
    { cause: "A weak battery or an old alarm", likelihood: 15, check: "One single chirp every 30 to 60 seconds. Four beeps are the real warning, even when they come only once a minute. See the last step." }
  ],
  steps: [
    { title: "Get everyone outside right now", detail: "Wake everyone who is asleep. Take your phone, carry your child and walk straight out, but not through the garage. Grab coats only if they are by the door. Leave the alarm beeping. Do not stop to open windows." },
    { title: "Call 911 from outside", detail: "Say that your carbon monoxide alarm is going off and how many people were inside. Tell them if anyone has a headache, feels dizzy or sick, or is very sleepy. A toddler cannot tell you, so watch for sleepiness or vomiting." },
    { title: "Stay out and keep warm", detail: "Count heads. Wait at a neighbour's home that is not joined to yours, or in a car parked outside, away from the house, with its exhaust pipe clear of snow. Stay out of the garage, and do not go back for coats, keys or pets." },
    { title: "Tell the crew what was running", detail: "Furnace, gas stove, fireplace, dryer, water heater, or a car, snowblower, generator or barbecue. Say if the alarm has sounded before, and if snow may be covering a vent on the outside wall." },
    { title: "Go back only when they say", detail: "Firefighters test the air with a meter. If anyone felt ill, let the paramedics check them, even if they feel better outside." },
    { title: "Get the cause repaired", detail: "Ask what caused it and leave that appliance off. A heating contractor registered with TSSA, Ontario's fuel safety regulator, must repair it before you use it again." },
    { title: "Only a chirp? Change the battery", detail: "Four beeps, even once a minute, mean carbon monoxide: get out. One single chirp every 30 to 60 seconds usually means a weak battery or a worn-out alarm. Change the battery. Still chirping, or sealed in? Buy a new alarm today. Wired in? Also call an electrician. Not sure? Get out." }
  ],
  tools: [],
  materials: [
    { item: "new carbon monoxide alarm, if yours is too old", cost: "$30 to $60" }
  ],
  call_pro_if: [
    "The alarm is loud and repeating, even if nobody feels ill: call 911.",
    "Anyone feels dizzy, sick or very sleepy at home and better outside: get everyone out and call 911, even if no alarm sounds.",
    "The alarm sounds again after the crew has left: get out and call 911.",
    "Firefighters or the gas company shut off an appliance: call a TSSA-registered heating contractor."
  ],
  who_to_call: "911",
  prevent: "Keep outside vents clear of snow, have fuel-burning appliances checked every year, and test the alarms on every storey and by the bedrooms each month.",
  sources: [
    { title: "Carbon monoxide safety (Government of Ontario)", url: "https://www.ontario.ca/page/carbon-monoxide-safety" },
    { title: "Preventing exposure to carbon monoxide (Health Canada)", url: "https://www.canada.ca/en/health-canada/services/air-quality/pollutants/carbon-monoxide/preventing-exposure.html" },
    { title: "Carbon monoxide safety (Niagara Falls Fire Department)", url: "https://niagarafalls.ca/property-home-and-environment/emergency-services/fire-department/carbon-monoxide-safety/" },
    { title: "Carbon monoxide (Enbridge Gas)", url: "https://www.enbridgegas.com/ontario/safety/carbon-monoxide" }
  ]
},
{
  id: "burst-pipe",
  name: "Water pouring out",
  group: "Water and drains",
  words: ["burst pipe", "pipe burst", "broken pipe", "split pipe", "pipe exploded", "water everywhere", "water pouring", "water gushing", "water spraying", "flooding", "flooded basement", "basement flooded", "water coming through ceiling", "water coming thru ceiling", "ceiling dripping", "bulging ceiling", "washing machine hose burst", "washer flooded", "hot water tank leaking", "water heater leaking", "shut off water", "main water valve"],
  urgent: true,
  title: "Stop the water, then call",
  summary: "Water near outlets, heaters, the furnace or the electrical panel? Stay out. Call your electricity company, and your city to shut the water off. If not, close the main water valve now, then open taps to empty the pipes. A plumber will repair it.",
  verdict: "call_pro",
  difficulty: "Fast, then pro",
  time: "5 to 15 min to stop it",
  diy_cost: "$0 to $50",
  pro_cost: "$250 to $1,500, more for drying out",
  facts: ["water", "power", "plumber", "insurance"],
  safety: [
    "Water and electricity together can kill. Stay out if water has reached outlets, baseboard heaters, the furnace or the electrical panel. Call your electricity company to cut the power.",
    "Keep away from a ceiling that bulges or sags. It is holding water and can fall without warning. Shut the door to that room.",
    "Water from a hot water tank or heating pipe can scald, and a toddler can drown in a bucket. Keep your child in the crib or with another adult.",
    "Never touch a plug, switch, cord or the electrical panel while you stand in water.",
    "Do not use a furnace, water heater, outlet or cord that got wet until a licensed person has checked it."
  ],
  causes: [
    { cause: "A pipe that froze and split", likelihood: 40, check: "It has been very cold, and the pipe runs along an outside wall, in a crawl space or in the garage." },
    { cause: "A hose or valve at the washer, a toilet or a sink", likelihood: 25, check: "The water comes from one hose or valve. Closing the small valve beside it stops the water." },
    { cause: "An overflow or leak in a bathroom upstairs", likelihood: 20, check: "Water drips through the ceiling below a tub, shower or toilet that somebody just used." },
    { cause: "A leaking hot water tank", likelihood: 15, check: "The water is warm, or the puddle starts at the bottom of the tank." }
  ],
  steps: [
    { title: "Look before you step in", detail: "Put your child in the crib. If the water is near outlets, heaters, the furnace or the electrical panel (the grey switch box), stay out. Call your electricity company to cut the power and your city to shut the water off at the street. Never touch a plug, switch, cord or the panel while you stand in water." },
    { title: "Close the main water valve", detail: "It is usually in the basement, on the wall where the water pipe comes in, by the water meter. Round handle: turn it clockwise (to the right) until it stops. Lever: turn it a quarter turn, so it sits across the pipe." },
    { title: "Valve stuck? Call the city", detail: "Do not force it, because it can snap. Call your city or town's water emergency line (311 in many cities) and ask them to shut the water off at the street. If one toilet, sink or washer is leaking, close the small valve beside it." },
    { title: "Open taps to empty the pipes", detail: "Open the lowest cold tap you can reach without stepping in water, and one upstairs. Flush each toilet once. The flow should stop within minutes. Still coming? The valve is not fully shut, or the water is from outside or a drain." },
    { title: "Switch off the water heater", detail: "Has water reached a gas heater? Stay away and call the gas company. Electric tank: switch off its breaker, but only if you and the panel are dry. Gas tank: turn the front dial to Pilot, or Off if the tank leaks. Leaking tank: also close the valve on its cold pipe, if you can stay on dry floor. Rented? Call the rental company." },
    { title: "Catch the water", detail: "Use buckets and towels, and move things off the floor. Leave the switch for a wet ceiling light alone, and turn off that room's breaker if you and the panel are dry. Do not stand under a bulge or poke it." },
    { title: "Take photos", detail: "Photograph the broken part, the water line on the walls and everything that got wet, before you throw anything out. Keep the broken piece for your insurer." },
    { title: "Call a licensed plumber", detail: "Many answer day and night. Keep the main valve closed until the repair is done. Then call your home insurer. Renting? Call your landlord first." },
    { title: "Dry it out today", detail: "Mould can start within 48 hours. Mop up, lift wet rugs, and run fans and a dehumidifier (a machine that pulls water from the air). Plug them in somewhere dry, with cords out of your child's reach. A furnace, heater, outlet or cord that got wet stays off until a licensed person has checked it." }
  ],
  tools: ["flashlight", "buckets", "towels and a mop", "rubber boots", "fan or dehumidifier"],
  materials: [
    { item: "heavy garbage bags", cost: "$5 to $15" }
  ],
  call_pro_if: [
    "The main valve will not turn, or the water keeps coming.",
    "Water came through a ceiling or soaked a wall.",
    "Water reached an outlet, the electrical panel, the furnace or the water heater.",
    "A radiator or heating pipe is leaking. Turn the boiler off at its switch and call a heating company.",
    "You cannot find where the water is coming from."
  ],
  who_to_call: "plumber",
  prevent: "Tag the main valve, change washer hoses every five years, and keep rooms with pipes above 8 °C.",
  sources: [
    { title: "Pipe leak or burst (City of Toronto)", url: "https://www.toronto.ca/services-payments/water-environment/water-sewer-related-emergency/pipe-leak-or-burst/" },
    { title: "Flood safety (Electrical Safety Authority)", url: "https://esasafe.com/safety/storm-safety/flood-safety/" },
    { title: "Find and operate your main water valve (WSSC Water)", url: "https://www.wsscwater.com/customer-service/report-problem/find-and-operate-your-main-water-valve" },
    { title: "Addressing moisture and mould in your home (Health Canada)", url: "https://www.canada.ca/en/health-canada/services/publications/healthy-living/addressing-moisture-mould-your-home.html" }
  ]
},
{
  id: "sparks-burning",
  name: "Sparks or burning smell",
  group: "Power and lights",
  words: ["sparks", "sparks from outlet", "outlet sparked", "sparking outlet", "electrical smell", "burning smell", "smells like burning", "burning plastic smell", "melting plastic", "fishy smell", "smells like fish", "buzzing outlet", "buzzing switch", "hot outlet", "warm outlet", "hot plug", "hot light switch", "burnt outlet", "burnt plug", "burnt smell", "melted plug", "smoke from outlet", "crackling in wall", "electrical fire"],
  urgent: true,
  title: "Sparking or hot outlet: cut its power",
  summary: "Smoke, flames, a burning smell you cannot find, or an electrical panel that is hot or buzzing? Get everyone out and call 911. Is it one outlet, switch or plug that is hot, buzzing or sparking? Switch off its breaker, and leave it off until a licensed electrician has repaired it.",
  verdict: "call_pro",
  difficulty: "Pro only",
  time: "5 min to make it safe",
  diy_cost: "$0",
  pro_cost: "$150 to $500",
  call: [
    { label: "Fire or smoke? Get out and call 911", tel: "911" }
  ],
  facts: ["power", "electrician"],
  safety: [
    "Smoke, flames, crackling in a wall, a burning smell you cannot find, or a hot, buzzing or burnt-smelling electrical panel: get everyone out, shut the door behind you and call 911 from outside.",
    "Somebody got a shock and is still touching it? Do not touch them. Switch off the power first, then call 911.",
    "Never put water on an electrical fire or on anything plugged in.",
    "Do not touch a plug, outlet or switch that is sparking, smoking, melted or wet. Cut the power at the electrical panel instead.",
    "Do not take the cover off the outlet, the switch or the electrical panel. The parts behind it can kill.",
    "Keep your child out of the room until it is repaired."
  ],
  causes: [
    { cause: "A loose or worn outlet or switch", likelihood: 45, check: "The cover is warm, brown or buzzing, or plugs fall out easily." },
    { cause: "Too much plugged into one spot", likelihood: 25, check: "A space heater, kettle or microwave shares the outlet, an extension cord or a power bar." },
    { cause: "A damaged cord, plug or appliance", likelihood: 20, check: "The cord or plug is scorched or cut, or the smell began when that one thing was switched on." },
    { cause: "A bad wire joint inside the wall", likelihood: 10, check: "Lights flicker or dim too. Homes wired from the mid-1960s to the late 1970s may have aluminum wiring." }
  ],
  steps: [
    { title: "Smoke or flames? Get out now", detail: "Take everyone outside, shut doors behind you and call 911. Put no water on it. Get out and call 911 too if you smell burning and cannot find the source, or if the electrical panel (the grey metal box of switches) is hot, buzzing, smoking, sparking or smells burnt." },
    { title: "Keep your child away, cut the power", detail: "Do not touch the outlet, switch or plug, or anybody who is still touching it. The electrical panel is usually in the basement. Is the panel hot or buzzing? Keep away, get out, call 911. If not, with dry hands, on a dry floor, open only its hinged door and switch off that room's breaker. Not sure which? Switch off the main one, the biggest." },
    { title: "Check it is off, but leave the plug in", detail: "If anything plugged in there still works, you have the wrong breaker: switch off the main one. A thing that went quiet does not prove that the outlet is dead, so do not touch the outlet or pull the plug. Leave that to the electrician." },
    { title: "Check that it has stopped", detail: "The buzzing, smell and heat should fade within a few minutes. If they do not, the wall feels hot, or you are not sure, get everyone out and call 911. Firefighters can check inside the wall for heat." },
    { title: "Keep the breaker off", detail: "Tape a note over it so nobody turns it back on. If you shut off the main switch, your furnace is off too, so ask the electrician to come the same day." },
    { title: "Call a licensed electrician today", detail: "By law, anyone you hire for electrical work in your home must be a licensed electrical contractor. Ask for the company's ECRA/ESA licence number. Tell them what you saw, heard and smelled. Renting? Call your landlord too." },
    { title: "Throw out burnt cords and plugs", detail: "Wait until the electrician has been. Never tape up or reuse a scorched cord, plug or power bar. If one appliance made the smell, do not plug it in again." }
  ],
  tools: ["flashlight", "tape and a pen"],
  materials: [],
  call_pro_if: [
    "There is smoke, a flame, or a burning smell you cannot find: get out and call 911.",
    "The electrical panel itself is hot or buzzing: keep away, get out and call 911.",
    "Any outlet, switch or plug is hot, buzzing, brown or wet, or has sparked.",
    "A breaker trips again after you reset it once.",
    "Lights flicker or dim in more than one room."
  ],
  who_to_call: "electrician",
  prevent: "Plug heaters and big appliances straight into the wall, one per outlet, and have loose or warm outlets replaced early.",
  sources: [
    { title: "Homeowner Handbook (Electrical Safety Authority)", url: "https://esasafe.com/assets/files/esasafe/pdf/Homeowner/ESA_Homeowner-Handbook-INSIDE.pdf" },
    { title: "Electrical fire safety (Government of Ontario)", url: "https://www.ontario.ca/document/fire-safety-guidebook/electrical-fire-safety" },
    { title: "Electrical fire safety (Commonwealth of Massachusetts)", url: "https://www.mass.gov/info-details/electrical-fire-safety" },
    { title: "Indoor electrical safety (Manitoba Hydro)", url: "https://www.hydro.mb.ca/safety/indoor/electrical/" },
    { title: "First aid for electrical burns (HealthLink BC)", url: "https://www.healthlinkbc.ca/healthwise/first-aid-electrical-burns" }
  ]
},
{
  id: "sewage-backup",
  name: "Sewage coming up",
  group: "Water and drains",
  words: ["sewage", "sewage backup", "sewer backup", "sewer back up", "sewage in basement", "raw sewage", "sewer water", "floor drain backing up", "basement drain backing up", "water coming up drain", "water coming up floor drain", "dirty water coming up", "dirty water in tub", "toilet water in tub", "tub fills when toilet flushes", "shower fills when toilet flushes", "poop coming up", "poop in tub", "brown water in tub", "septic backup", "septic backing up", "blocked sewer", "sewer line blocked", "sewige"],
  urgent: true,
  title: "Sewage coming up: keep out, do not flush",
  summary: "Keep everyone away from it, and stop using all water so that no more comes up. The main drain out of your house is blocked, or the city sewer is full. Call your city and a drain company.",
  verdict: "call_pro",
  difficulty: "Pro only",
  time: "10 min to contain it",
  diy_cost: "$0 to $60",
  pro_cost: "$300 to $1,000 to clear, more for clean-up",
  facts: ["plumber", "insurance"],
  safety: [
    "Water and electricity can kill. Stay out if the water is near outlets, heaters, the furnace or the electrical panel. Call your electricity company to cut the power.",
    "If you smell gas, leave and call 911 from outside. If water has reached a gas furnace or water heater, stay away from it and call the gas company.",
    "Never open a septic tank (a buried sewage tank in the yard). The gas inside can kill, and a child can fall in.",
    "Do not push a drain snake (a long clearing cable) or a water jet into the outside pipe. A gas line can cross a sewer. Call Ontario Dig Authority first, 1-800-400-2255, for a free check.",
    "Sewage carries germs. Keep your child, pets and anyone pregnant or asthmatic away until all is clean and dry. Others need boots, gloves, eye protection and a mask. Do not use drain cleaner: it burns."
  ],
  causes: [
    { cause: "Your main drain is blocked by grease, wipes or a toy", likelihood: 45, check: "The lowest drain backs up when you flush or run water anywhere in the house." },
    { cause: "Tree roots or a broken pipe outside", likelihood: 25, check: "It keeps coming back. The house is older, or there are big trees in front." },
    { cause: "The city sewer is blocked or full", likelihood: 20, check: "Neighbours have it too, or it started in heavy rain or a fast thaw. Dirty water rises even with no water running in your house." },
    { cause: "A full septic tank", likelihood: 10, check: "Your house has its own tank in the yard, not a city sewer. The ground above may be wet. Never lift its lid: the gas inside can kill." }
  ],
  steps: [
    { title: "Look before you step in", detail: "If the water is near outlets, heaters, the furnace or the electrical panel (the grey metal box of switches), stay out and call your electricity company to cut the power. Smell gas? Leave, and call 911 from outside." },
    { title: "Use no water in the house", detail: "Do not flush or run any tap. Everything you run comes up at the lowest drain. Stop the washer and dishwasher too, but only if the machine and the floor around it are dry." },
    { title: "Keep your child and pets out", detail: "Shut the door or put up the baby gate. Did anyone step in it or touch it? Take off wet shoes and socks right there. Wash with soap and a bowl of water, and do not empty the bowl down a drain." },
    { title: "Check if only one drain is blocked", detail: "If only one sink, tub or toilet backed up, and the others were emptying normally, the clog is close to it. That is a smaller job, and a plunger or a plumber may fix it. Use no drain cleaner: it burns." },
    { title: "Call your city or town", detail: "Ask for sewer emergencies (311 in many cities). They check if the blockage is in the street pipe or yours. Some charge a fee, so ask. Renting? Call your landlord first." },
    { title: "Call a drain company", detail: "Ask them to get the free gas line check (1-800-400-2255, day or night) before they put a cable or water jet in the outside pipe. Have a septic tank? Call a septic company instead, and say if the ground is soaked or flooded: a tank pumped empty then can float up. Never open it yourself, because the gas inside can kill." },
    { title: "Take photos", detail: "Photograph the water, the drain and everything it touched before you clean. Then call your home insurer and ask if you have sewer backup cover. Ask before you throw out anything costly." },
    { title: "Clean small spills with care", detail: "Never mix bleach with another cleaner, and open a window. Wear boots, gloves, mask and eye protection. Drain clear? Wash with soap and water, then rinse. Wipe with 100 mL of plain 5.25% bleach in 1 litre of water (stronger bleach: follow its label). Keep it wet for 10 minutes. Rinse hard toys well." },
    { title: "Throw out what soaked it up", detail: "Carpet, cushions, cardboard, soft toys, soothers and bottle nipples go in heavy garbage bags. Wash your hands well. If anyone gets a fever, diarrhea or vomiting, see a doctor." }
  ],
  tools: ["rubber boots", "rubber gloves", "safety glasses", "mask", "mop and bucket", "flashlight"],
  materials: [
    { item: "bleach", cost: "$5 to $10" },
    { item: "heavy garbage bags", cost: "$5 to $15" },
    { item: "rubber gloves and masks", cost: "$10 to $25" }
  ],
  call_pro_if: [
    "Sewage has come up any floor drain, tub or shower.",
    "The water reached the furnace, the water heater, an outlet or the electrical panel.",
    "It soaked carpet, drywall or furniture. Ask for a cleaning company that handles sewage.",
    "It comes back after the drain was cleared. Ask for a camera inspection."
  ],
  who_to_call: "drain and sewer company",
  prevent: "Put grease, wipes and paper towels in the garbage, and ask a plumber about a backwater valve, a flap that stops sewage coming back.",
  sources: [
    { title: "Blocked or backed up basement drain (City of Toronto)", url: "https://www.toronto.ca/services-payments/water-environment/your-water-pipes-meter/water-related-help-advice/blocked-or-backed-up-basement-drain" },
    { title: "What to do if your basement is flooded (City of Toronto)", url: "https://www.toronto.ca/services-payments/water-environment/managing-rain-melted-snow/basement-flooding/what-to-do-if-your-basement-is-flooded/" },
    { title: "Cleaning up after a sewage backup (York Region)", url: "https://york.ca/media/96196/download" },
    { title: "Call before you clear a blocked sewer (Ontario Dig Authority)", url: "https://ontariodigauthority.ca/locates-overview/sewer-safety-inspections/" }
  ]
},
{
  id: "child-locked-in",
  name: "Toddler locked in",
  group: "Little ones",
  words: ["toddler locked in", "kid locked in", "child locked in", "baby locked in", "son locked in", "daughter locked in", "locked in bathroom", "locked in bedroom", "locked in room", "locked himself in", "locked herself in", "locked himself in bathroom", "locked herself in bathroom", "toddler stuck in bathroom", "toddler stuck in room", "kid trapped in room", "bathroom door locked", "bedroom door locked", "locked from inside", "unlock bathroom door", "open locked bathroom door", "privacy lock", "kid locked in car", "baby locked in car"],
  urgent: true,
  title: "Child locked in: listen first, then unlock",
  summary: "Locked in a car? Water in the tub or running, smoke, or a child who is hurt or quiet? Or you cannot tell? Call 911 first, on speaker. Most bathroom and bedroom locks open from outside: a small flat screwdriver or thin nail in the hole in the knob often does it in a minute.",
  verdict: "diy_with_care",
  difficulty: "Easy",
  time: "1 to 10 min",
  diy_cost: "$0 to $30",
  pro_cost: "$100 to $300 for a locksmith",
  call: [
    { label: "In danger, or not sure? Call 911", tel: "911" }
  ],
  safety: [
    "Call 911 first if your child is locked in a car, if a tap is running, if there could be any water in the tub or sink, if you smell smoke, if your child is hurt or goes quiet, or if you cannot tell. A child can drown in a few centimetres of water, without a sound.",
    "Do not kick or shove the door, because your child may be right behind it. If your child is in real danger, ask 911 whether to force it.",
    "Never leave the house to get help or a tool while your child is locked in. Call from the door.",
    "Do not climb a ladder to a window, above all in winter. Leave that to firefighters.",
    "Pick up nails, pins and tools as soon as the door is open."
  ],
  causes: [
    { cause: "The lock button or turn got pushed", likelihood: 75, check: "The knob will not turn from your side. There is a small hole or a slot in the middle of it." },
    { cause: "The lock or latch is broken", likelihood: 15, check: "The knob spins freely but nothing moves, or the tool in the hole does nothing." },
    { cause: "Something is blocking the door", likelihood: 10, check: "The knob turns, but the door only opens a crack. A drawer, stool or toy is behind it." }
  ],
  steps: [
    { title: "Listen before anything else", detail: "Is water running, or could there be some in the tub? Is your child crying, talking or silent? If there is water, smoke, an injury or silence, or you cannot tell, call 911 now, on speaker, and keep working on the door. Locked in a car? Call 911 right away." },
    { title: "Keep your voice calm", detail: "Sit by the door and talk or sing. Do not shove the door. Your child may be right behind it. Ask them to turn the knob or pull the handle, which often pops the lock. Then ask them to sit well back." },
    { title: "Find the slot or small hole", detail: "Look in the middle of the knob, or just beside the lever. A slot? Turn it with a coin or butter knife. A small round hole? The tool for it is often kept on top of the door frame." },
    { title: "Push a thin tool straight in", detail: "Use a thin nail, a straightened paper clip or a tiny screwdriver. Push until you feel it press something. When it clicks, keep pushing and turn the knob." },
    { title: "No click? Turn the tool slowly", detail: "Slide in a small flat screwdriver until it stops. Turn it slowly until it drops into a groove. Then turn it left for a lever or right for a knob. If that does nothing, try the other way." },
    { title: "Not open in a few minutes? Call 911", detail: "Do this for a small child alone behind a locked door, and do not wait at all if you are not sure that they are safe. Never leave the house to get help or a tool, and do not climb to a window. Firefighters can often open it without damage. If your child is safe, calm and old enough to wait, a locksmith can do it." },
    { title: "While you wait: the hinge pins", detail: "Only if the door opens toward you and a second adult can hold it, because it is heavy and comes off on your side. The pins are the rods in the hinges. Ask your child to sit far back. Tap each pin up from below with a nail and hammer, bottom hinge first." },
    { title: "Check your child, then the lock", detail: "Look for bumps, empty pill bottles or spilled cleaner. Hard to wake or trouble breathing? Call 911. Swallowed something? Call the poison centre, 1-844-764-7669, day or night. Then tape down the latch, the metal tongue in the door's edge, so it cannot lock again." }
  ],
  tools: ["small flat screwdriver", "thin nail or large paper clip", "hammer", "flashlight"],
  materials: [
    { item: "door knob without a lock", cost: "$15 to $30" },
    { item: "door knob cover", cost: "$5 to $15" }
  ],
  call_pro_if: [
    "There is water, smoke, an injury or silence behind the door, or you cannot tell: call 911.",
    "The door is not open after a few minutes: call 911.",
    "Your child is locked alone in a car, or in the house with you outside: call 911.",
    "The lock is broken but your child is safe and calm: call a locksmith."
  ],
  who_to_call: "911",
  prevent: "Swap the knob for one without a lock, or keep the opening tool on top of the door frame where only adults can reach.",
  sources: [
    { title: "Unlocking a privacy lock from outside (Weiser Canada)", url: "https://ca.weiserlock.com/support" },
    { title: "Bath and bedroom privacy locks (Allegion)", url: "https://kc.allegion.com/kb/user-question/bath-bedroom-privacy-lock" },
    { title: "Bathroom safety (American Academy of Pediatrics)", url: "https://www.healthychildren.org/English/safety-prevention/at-home/pages/Bathroom-Safety.aspx" },
    { title: "When to call 911 (City of Winnipeg)", url: "https://legacy.winnipeg.ca/fps/operations/911/Whentocall.stm" }
  ]
},
{
  id: "no-heat",
  name: "No heat",
  group: "Heating and air",
  words: ["no heat", "no heat in house", "furnace not working", "furnace won't start", "furnace won't turn on", "furnace not heating", "furnace blowing cold air", "cold air from vents", "house is cold", "house is freezing", "heater not working", "heat not working", "heating not working", "thermostat blank", "furnace keeps shutting off", "furnace clicking", "furnace light blinking", "furnace error code", "furnice not working", "boiler not working", "radiators cold", "heat pump not heating", "baseboard heater cold", "pilot light out"],
  title: "Furnace will not heat the house",
  summary: "It is often the thermostat, a switch that got bumped off, a clogged filter, or snow over the outside pipes. Look at the furnace and those pipes before you switch anything on, because a blocked pipe can push deadly fumes inside. If it still will not run after one restart, turn it off and call a heating company.",
  verdict: "diy_with_care",
  difficulty: "Easy checks",
  time: "15 to 30 min",
  diy_cost: "$0 to $40",
  pro_cost: "$150 to $700, more after hours",
  facts: ["filter", "power", "heating"],
  safety: [
    "Rotten egg smell, or the carbon monoxide alarm sounding? Get everyone out, touch no switches and call 911 from outside.",
    "Never heat the house with the stove, oven or barbecue, or run a generator indoors. The fumes can kill.",
    "Restart the furnace once only. Do not press buttons inside it, light it by hand or open the gas parts. That is a job for a gas technician.",
    "Keep a space heater 1 metre from beds, curtains and toys, plugged straight into the wall. Unplug it when you sleep or leave, and never leave your child alone with it.",
    "Do not climb on a roof or chip at ice to clear a vent. You can fall, or break the pipe and let fumes into the house."
  ],
  causes: [
    { cause: "Thermostat setting or dead batteries", likelihood: 25, check: "The screen is blank, or it is set to Off or Cool, or set below the room temperature." },
    { cause: "No power to the furnace", likelihood: 25, check: "The furnace switch is off, its breaker has tripped, or its door is not shut tight. No lights, no hum." },
    { cause: "A clogged filter, or snow over the outside pipes", likelihood: 25, check: "The filter is grey and furry, or the plastic pipes on the outside wall are buried or iced." },
    { cause: "A worn part inside", likelihood: 25, check: "It clicks or hums but never lights, or it starts and stops. A small light on it may be flashing." }
  ],
  steps: [
    { title: "Look before you switch anything on", detail: "Rotten egg smell, or the carbon monoxide alarm? Get everyone out and call 911. Water around the furnace or the electrical panel, soot, a burning smell or a broken pipe? Leave it off, keep away from anything wet, and call a heating company." },
    { title: "Clear the outside pipes", detail: "Look for one or two plastic pipes on the outside wall. None there? Skip this. Clear snow with your hands or a soft broom. If they are iced solid, broken or out of reach, leave the furnace off and call." },
    { title: "Set the thermostat", detail: "Set it to Heat, a few degrees above the room, with the fan on Auto. If the screen is blank or dim, change the batteries. Wait five minutes." },
    { title: "Find the furnace switch", detail: "It looks like an ordinary light switch, on the furnace, on the wall beside it or on the ceiling above it. Somebody may have bumped it off. Make sure it is on." },
    { title: "Check the breaker once", detail: "The panel is the grey metal box of switches. Hot, buzzing or smells burnt: get out, call 911. Wet: keep away, call an electrician. If not, find the switch marked furnace. If it sits halfway, push it firmly to Off, then to On. If it trips again, leave it off and call." },
    { title: "Note any flashing light", detail: "Many furnaces have a small window in the door with a light behind it. Count the flashes or film them before you cut the power. The code tells the technician what is wrong." },
    { title: "Change a dirty filter", detail: "Turn the furnace switch off first. Slide the filter, a flat framed screen, out of its slot beside the furnace. If it is grey and furry, put in a new one, arrow pointing toward the furnace. Shut the door tight, or it will not run." },
    { title: "Restart it once", detail: "Turn the furnace switch back on and wait five minutes. If it will not light, or it starts and stops, switch it off and call a heating company. Rented furnace? Call the rental company." },
    { title: "Not a gas furnace? Read this", detail: "Electric furnace or baseboards: check every breaker marked heat, and the filter. Heat pump: thin frost is normal. For thick ice, call, and use the emergency heat setting if you have one. Boiler: check its switch and thermostat, leave its valves alone, and call." },
    { title: "Keep your child and pipes warm", detail: "Stay in one closed room, in layers. Leave for family or friends before your child gets cold. Move cleaners out of reach and open cupboards under sinks. House near 8 °C? Switch off the water heater, close the main water valve, then open the taps." }
  ],
  tools: ["flashlight", "soft broom", "phone for photos"],
  materials: [
    { item: "furnace filter, same size as the old one", cost: "$10 to $30" },
    { item: "thermostat batteries", cost: "$5 to $10" }
  ],
  call_pro_if: [
    "It will not run after one restart, it keeps stopping, or its breaker trips a second time.",
    "The gas meter outside is cased in ice. Leave the ice alone and call the gas company. Loose snow you can brush off gently.",
    "You see soot, water around the furnace, or an outside pipe that is broken or iced solid.",
    "A burning smell does not fade within a few minutes. Switch the furnace off. Smoke? Get out and call 911.",
    "The house is getting cold and you have a small child. Ask for a visit the same day."
  ],
  who_to_call: "heating company",
  prevent: "Check the filter every month, brush snow off the outside pipes, and each September book a check-up by a contractor registered with TSSA, Ontario's fuel safety regulator.",
  sources: [
    { title: "Keep gas meters and vents clear of snow and ice (TSSA)", url: "https://www.tssa.org/caution-homeowners-keep-gas-meters-fuel-burning-appliance-vents-free-snow-ice" },
    { title: "Gas furnace owner's manual: before you call for service (ICP)", url: "https://www.shareddocs.com/hvac/docs/1009/Public/0D/OM9GFSAB-02.pdf" },
    { title: "Heat pump not heating (Carrier Canada)", url: "https://www.carrier.com/residential/en/ca/products/heat-pumps/heat-pump-not-heating/" },
    { title: "Electrical products and space heaters (Health Canada)", url: "https://www.canada.ca/en/health-canada/services/home-safety/electrical-products.html" }
  ]
},
{
  id: "power-out",
  name: "Power is out",
  group: "Power and lights",
  words: ["power out", "power is out", "power went out", "power outage", "no power", "no power in house", "no electricity", "blackout", "hydro out", "hydro is out", "hydro went out", "whole house dark", "street is dark", "main breaker tripped", "ice storm", "power line down", "wire down", "generator", "freezer thawing", "food in fridge no power", "no heat no power", "candles"],
  title: "Power out in winter",
  summary: "Look outside first. If the street is dark, report it and keep the heat in. If only your house is dark, the main breaker may have tripped. A closed-up house usually stays warm for a few hours. Decide early where you could go, and leave before your child gets cold.",
  verdict: "diy_with_care",
  difficulty: "Easy",
  time: "10 min to check",
  diy_cost: "$0 to $50",
  pro_cost: "$150 to $500, much more if the outside wire is torn off",
  facts: ["power", "electrician"],
  safety: [
    "Never run a generator, barbecue or camp stove in the house or garage, even with the door open. The fumes can kill. Do not heat with a gas stove or oven.",
    "Stay at least 10 metres, about the length of a school bus, from any fallen wire. Keep children and pets inside and call 911.",
    "Run a generator outside only, at least 6 metres (20 feet) from every building, your neighbours' too, with its exhaust pointing away from doors and windows. Never plug it into a wall outlet.",
    "Use flashlights, not candles. If a candle is all you have, keep it 30 cm from anything that burns, out of your child's reach, and never leave it.",
    "If the carbon monoxide alarm sounds, get everyone outside and call 911."
  ],
  causes: [
    { cause: "An outage on your street or in your area", likelihood: 75, check: "Streetlights and neighbours' windows are dark too." },
    { cause: "Your main breaker has tripped", likelihood: 10, check: "The whole house is out but neighbours have power. The biggest switch in the panel sits halfway." },
    { cause: "One breaker has tripped", likelihood: 10, check: "Only some rooms are out." },
    { cause: "Damage to the wire into your house", likelihood: 5, check: "Only your house is out and the main breaker looks normal. A wire or pipe outside may hang or lean." }
  ],
  steps: [
    { title: "Look outside", detail: "Are streetlights and neighbours' windows dark too? Look from the door or a window. A wire down, or the wire or pipe on your own wall torn or leaning? Stay inside, leave the panel alone, and call 911 and your electricity company." },
    { title: "Only your house? Check the panel", detail: "The panel is the grey metal box of switches. Hot, buzzing or smells burnt: get out, call 911. Wet: keep away, call an electrician. If not, with dry hands on a dry floor, look for a tripped switch. If one sits halfway, push it firmly to Off, then On, once. If it trips again, leave it off and call an electrician." },
    { title: "Report it", detail: "Call or go online to your electricity company. The number is on your bill. Hydro One is 1-800-434-1235, day or night. Tell them if someone needs power for medical equipment." },
    { title: "Turn things off", detail: "Turn off the stove, iron, hair tools and space heaters so that nothing heats up when you are asleep. Unplug the TV and computer. Turn the thermostat down. Leave the fridge and freezer plugged in, and one light on." },
    { title: "Keep the heat in", detail: "Shut curtains and outside doors, and move everyone into one room, in layers. Use a wood stove or a gas fireplace that works without power, with a working battery carbon monoxide alarm and your child kept well back from the hot glass." },
    { title: "Keep the fridge shut", detail: "Food stays safe for about 4 hours in a closed fridge and 48 hours in a full, closed freezer (24 if half full). Throw out meat, milk and leftovers that have been at room temperature for two hours or more." },
    { title: "House near freezing? Drain the pipes", detail: "If the house drops below about 8 °C with no power in sight, switch off the water heater's breaker first. Gas heater: turn its dial to Pilot. Close the main water valve, by the meter in the basement. Open every tap and flush the toilets." },
    { title: "Leave before your child gets cold", detail: "Go to family, friends or a warming centre, which your city or town lists online. Check that the roads are safe. Take medicine, diapers, warm clothes and chargers. If there is time, drain the pipes and switch off the main breaker first, but never stay in the cold for that." },
    { title: "Power back? Turn up heat first", detail: "Stove off first. Turn the heat up, wait 10 to 15 minutes, then plug in the rest. Drained the pipes? Close the taps, open the main valve slowly and look for leaks. Run a hot tap until it flows before switching on the water heater." }
  ],
  tools: ["flashlight", "phone power bank", "battery or crank radio"],
  materials: [
    { item: "batteries", cost: "$10 to $20" }
  ],
  call_pro_if: [
    "A wire is down, or the pipe it runs into on your wall is bent or loose: stay away, and call 911 and your electricity company.",
    "Only your house is out and no breaker has tripped: call your electricity company.",
    "A breaker trips again after one reset: call a licensed electrician.",
    "Lights are much too bright or too dim when the power returns: switch off the main breaker. Call your electricity company, then an electrician.",
    "Someone needs power for medical equipment and the backup is running low: call 911."
  ],
  who_to_call: "your electricity company",
  prevent: "Keep a flashlight on every floor, a charged power bank, and three days of food and water ready before winter.",
  sources: [
    { title: "Power outages and blackouts (Government of Ontario)", url: "https://www.ontario.ca/page/power-outages-and-blackouts" },
    { title: "Power outages: get prepared (Government of Canada)", url: "https://www.canada.ca/en/services/policing/emergencies/preparedness/get-prepared/hazards-emergencies/power-outages/how-prepare.html" },
    { title: "Winter outage steps (Hydro Ottawa)", url: "https://hydroottawa.com/en/blog/five-things-do-during-and-after-winter-outage" },
    { title: "Food and drinking water in an emergency (Health Canada)", url: "https://www.canada.ca/en/health-canada/services/food-drinking-water-safe-emergency.html" }
  ]
},
{
  id: "frozen-pipe",
  name: "Frozen pipe",
  group: "Water and drains",
  words: ["frozen pipe", "frozen pipes", "pipe froze", "pipe frozen", "frozen tap", "frozen faucet", "frozen line", "tap froze", "no water from tap", "no water in kitchen", "no water in bathroom", "no water one tap", "only a trickle", "water barely coming out", "tap not working", "faucet not working", "no hot water one tap", "thaw pipe", "thaw frozen pipe", "unfreeze pipe", "frost on pipe", "ice in pipe", "pipe frozen in wall"],
  title: "One tap frozen on a cold day",
  summary: "If one tap stops on a very cold day and the others work, its pipe has probably frozen. The ice may have cracked it, so find your main water valve first. Then open the tap and warm the pipe slowly.",
  verdict: "diy_with_care",
  difficulty: "Easy but slow",
  time: "1 to 6 hours",
  diy_cost: "$0 to $20",
  pro_cost: "$150 to $600",
  facts: ["water", "plumber"],
  safety: [
    "Never use a torch, an open flame, a propane heater or a barbecue. They can set the wall on fire and fill the house with carbon monoxide, a deadly gas.",
    "Water and electricity can kill. If the pipe is leaking or the floor is wet, use nothing electric and call a plumber. Keep the hair dryer, its cord and your hands dry.",
    "The pipe may have split. Water can pour out as the ice melts, so know where your main water valve is before you start.",
    "Never leave a hair dryer, heating pad or heater running alone. Keep your child away from it and its cord.",
    "Do not pour boiling water on the pipe. It can burst the pipe and scald you."
  ],
  causes: [
    { cause: "The pipe to that tap is frozen", likelihood: 75, check: "Other taps work. The pipe runs along an outside wall, or through a crawl space, garage or cold cupboard." },
    { cause: "The pipe into the house is frozen, or the city has a problem", likelihood: 15, check: "No tap in the house works. Ask a neighbour if they have water." },
    { cause: "A closed valve or a clogged tap screen", likelihood: 10, check: "The day is not that cold, or only this tap is weak. Unscrew the small screen at its tip and rinse it." }
  ],
  steps: [
    { title: "Try every tap", detail: "Hot and cold, upstairs and down. If only one is dry or trickling, carry on here. If all of them are dry, go to the last step." },
    { title: "Find your main water valve", detail: "It is usually in the basement, where the water pipe comes through the wall, by the meter. You may need to close it fast: round handle clockwise, or lever a quarter turn." },
    { title: "Open the frozen tap", detail: "Turn on both hot and cold and leave them on. Moving water helps melt the ice, and you will hear when it starts. Keep the sink drain clear, with no plug in." },
    { title: "Open the cupboard under it", detail: "First move cleaners out of your child's reach. Then leave the cupboard doors open and turn the heat up a degree or two." },
    { title: "Find the cold spot", detail: "Feel along the pipe for the coldest part, or look for frost. If you see a crack, a bulge or a drip, stop, close the main water valve and call a plumber." },
    { title: "Warm the pipe slowly", detail: "Only with dry hands on a dry floor: use a hair dryer on low, kept moving. Or use towels soaked in warm water. Start at the tap end and work back toward the cold spot. Stay with it the whole time." },
    { title: "Keep going until it runs fully", detail: "This can take 1 to 6 hours. A trickle means it is working. Stop when the water runs as strongly as it did before." },
    { title: "Check for leaks", detail: "Run a dry tissue along the pipe, and look at the ceiling below. Check again in an hour. If you see water, close the main valve and call a plumber." },
    { title: "Know when to stop and call", detail: "Frozen inside a wall, or no change after a few hours? Call a plumber. No water anywhere in the house? Call your city or town first (311 in many cities), because the frozen pipe may be theirs." }
  ],
  tools: ["hair dryer", "towels", "bucket", "flashlight"],
  materials: [
    { item: "foam pipe covers", cost: "$5 to $20" }
  ],
  call_pro_if: [
    "The pipe is cracked, bulging or dripping. Close the main water valve first.",
    "The frozen part is inside a wall or a tight crawl space, or you cannot find it.",
    "There is still no water after a few hours of warming.",
    "No tap works, but your neighbours have water.",
    "The frozen pipe belongs to radiators or a boiler. Call a heating company."
  ],
  who_to_call: "plumber",
  prevent: "On nights below -15 °C, leave that cupboard open and run a pencil-thin stream of water, and put a foam cover on the pipe.",
  sources: [
    { title: "Prevent or thaw frozen pipes (City of Toronto)", url: "https://www.toronto.ca/services-payments/water-environment/your-water-pipes-meter/water-related-help-advice/prevent-or-thaw-frozen-pipes/" },
    { title: "Frozen pipes (City of Brantford)", url: "https://www.brantford.ca/living-here/utilities-and-water/water-services-and-reports/frozen-pipes/" },
    { title: "Protect your water lines and meter from freezing (City of Calgary)", url: "https://www.calgary.ca/water/drinking-water/frozen-water-lines.html" },
    { title: "Frozen pipes (City of Saskatoon)", url: "https://saskatoon.ca/node/785200" }
  ]
},
{
  id: "ac-not-cooling",
  name: "AC not cooling",
  group: "Heating and air",
  words: ["ac not cooling", "ac not working", "ac not cold", "air conditioner not cooling", "air conditioner not working", "air conditioning not working", "ac blowing warm air", "warm air from vents", "central air not cooling", "ac running but hot", "house too hot", "upstairs too hot", "ac frozen", "ac iced up", "ice on ac", "ice on copper pipe", "outside unit not running", "ac fan not spinning", "ac leaking water", "a/c not cold", "heat pump not cooling", "freon", "refrigerant leak", "air conditoner"],
  title: "Air conditioner runs, house stays warm",
  summary: "It is often a dirty filter, shut vents, a wrong setting, or an outdoor unit choked with leaves and fluff. Ice on the copper pipe means turn cooling off and let it melt. If ice comes back, a technician has to fix it.",
  verdict: "diy_with_care",
  difficulty: "Easy checks",
  time: "30 min, plus thawing",
  diy_cost: "$0 to $40",
  pro_cost: "$200 to $1,200",
  facts: ["filter", "power", "heating"],
  safety: [
    "Call 911 if your child is confused, faints, or has hot skin and a high temperature. That is heat stroke. Move them somewhere cool, wet their skin and fan them while you wait.",
    "Switch off the outdoor unit at its breaker, its switch in the grey metal electrical panel, before you touch it. Its fan can start without warning.",
    "Never open the metal panels on either unit. Keep your child away from the outdoor fan and from tools.",
    "Leave the refrigerant, the cooling fluid in the copper pipes, alone. By law in Ontario only a certified technician may handle it.",
    "Do not chip at ice, or use a hair dryer or hot water on it. You can damage the coil, the part that gets cold."
  ],
  causes: [
    { cause: "A dirty filter or blocked vents", likelihood: 35, check: "Weak air from the vents. The filter is grey and furry, or furniture covers a vent." },
    { cause: "The outdoor unit is dirty, blocked or off", likelihood: 25, check: "Its fan is not turning, or its sides are covered in fluff, leaves or grass." },
    { cause: "Low refrigerant or a failed part", likelihood: 25, check: "Ice comes back with a clean filter, or the outdoor unit hums and will not start." },
    { cause: "A wrong thermostat or fan setting", likelihood: 15, check: "The air is cool at times and room-warm at others. The fan is set to On, not Auto." }
  ],
  steps: [
    { title: "Check the thermostat", detail: "Set it to Cool, a few degrees below the room, with the fan on Auto. Change the batteries if the screen is dim. Do not run it when it is below about 16 °C outside, because it can ice up." },
    { title: "Open every vent", detail: "Move furniture, rugs and toys off the floor vents and off the big return grille that sucks air in. Close windows and outside doors." },
    { title: "Look for ice", detail: "Check the thicker copper pipe, usually wrapped in black foam, beside the furnace and at the outdoor unit. Frost or ice? Turn cooling Off now, and do not turn it back on until it melts." },
    { title: "Change a dirty filter", detail: "Turn off the furnace switch, which looks like a light switch on or near the furnace. Slide out the filter beside it. If it is grey and furry, put in a new one the same size, arrow toward the furnace. Switch back on." },
    { title: "Let any ice melt", detail: "No ice? Skip this. Do not chip it or heat it. Keep cooling Off, turn the fan On, and put towels by the furnace. Thin frost can melt in one to three hours, thick ice in four to eight or more." },
    { title: "See if the outdoor unit runs", detail: "With cooling on, once any ice has melted, its fan should turn. If it does not, check for a tripped breaker marked AC, and reset it once. If it trips again, leave it off and call." },
    { title: "Clear the outdoor unit", detail: "Switch off its breaker first. Pick off leaves and fluff by hand, and cut plants back 60 cm (2 feet). Rinse the sides with a gentle garden hose, never a pressure washer. Dry your hands, then switch the breaker back on." },
    { title: "Give it a few hours", detail: "Once any ice is gone, set the thermostat back to Cool, with the fan on Auto. On very hot days the house cools slowly. If ice comes back or the air is not cool, turn it off and call." },
    { title: "Keep your child cool meanwhile", detail: "Close blinds, move to the lowest floor and offer water often. A cool bath helps if you stay within arm's reach. If the house stays very hot, go to a library, mall or splash pad." }
  ],
  tools: ["garden hose", "flashlight", "towels"],
  materials: [
    { item: "furnace filter, same size as the old one", cost: "$10 to $30" },
    { item: "thermostat batteries", cost: "$5 to $10" }
  ],
  call_pro_if: [
    "Ice comes back after a new filter and open vents.",
    "The outdoor unit will not run, hums loudly or trips its breaker again.",
    "Water is pooling around the furnace.",
    "You smell burning. Switch the system off at the breaker. Smoke? Get out and call 911.",
    "The house is still warm after a day of cooling."
  ],
  who_to_call: "heating company",
  prevent: "Check the filter every month in summer, keep 60 cm clear around the outdoor unit, and book a check-up each May.",
  sources: [
    { title: "AC not blowing cold air (Carrier Canada)", url: "https://www.carrier.com/residential/en/ca/products/air-conditioners/air-conditioner-service/ac-not-blowing-cold-air/" },
    { title: "Will a frozen AC fix itself? (Carrier)", url: "https://www.carrier.com/us/en/residential/hvac-resources/air-conditioners/will-frozen-ac-fix-itself/" },
    { title: "Certificate to handle refrigerants (Government of Ontario)", url: "https://www.ontario.ca/page/certificate-handle-refrigerants" },
    { title: "Keep children cool in extreme heat (Health Canada)", url: "https://www.canada.ca/en/health-canada/services/publications/healthy-living/keep-children-cool-extreme-heat.html" }
  ]
},
{
  id: "faucet-drips",
  name: "Tap keeps dripping",
  group: "Water and drains",
  words: ["dripping tap", "tap drips", "leaky tap", "leaky faucet", "faucet dripping", "faucet won't stop dripping", "drip drip at night", "tap drips when off", "tap won't turn off all the way", "kitchen tap leaking", "bathroom tap dripping", "bathtub tap dripping", "shower drips", "shower head drips", "hot water drip", "water around tap handle", "tap cartridge", "tap washer", "o-ring", "fawcet", "faucit", "leeky tap"],
  title: "Stop a dripping tap",
  summary: "A worn part inside the tap is letting water past. Newer taps have a cartridge, a plug-in part that turns the water on and off. Older two-handle taps often have a small rubber washer. Swapping the worn part usually stops the drip.",
  verdict: "diy_with_care",
  difficulty: "Medium",
  time: "45 to 90 min",
  diy_cost: "$5 to $80",
  pro_cost: "$150 to $400",
  facts: ["water", "plumber"],
  safety: [
    "Shut the water off, and prove it is off, before you loosen anything. Otherwise parts can shoot out, hot water can burn you, and the room can flood.",
    "Never leave only the cold valve closed. The tap would then run all hot, and hot tap water can burn a small child in seconds.",
    "Tub or shower: after changing the cartridge, test the hottest water before your child gets in. It must not be over 49 °C.",
    "Never force a stiff valve or a stuck handle. Old ones can snap and start a flood. Stop and call a plumber.",
    "Small parts are easy to choke on, and some are sharp. Keep your child out of the room, and drop every loose part into a cup up high."
  ],
  causes: [
    { cause: "Worn cartridge, in most single-handle taps", likelihood: 50, check: "It has one handle, or two that turn only a quarter turn, and it drips from the spout when closed." },
    { cause: "Worn rubber washer, in older two-handle taps", likelihood: 30, check: "The handles turn round and round, and you have to crank one hard to slow the drip." },
    { cause: "Worn O-ring, a thin rubber ring around the inside part", likelihood: 15, check: "Water shows up around the handle or the base, mostly while the tap is running." },
    { cause: "Grit in the tap, or very high water pressure", likelihood: 5, check: "The drip started right after plumbing or street work, or several taps began dripping together." }
  ],
  steps: [
    { title: "Find out which side drips", detail: "Find the hot and cold valves under the sink. Gently turn one clockwise until it stops. Drip gone? That side is worn. If not, try the other. The hot one can stay closed for now, never the cold alone: all-hot water can burn your child." },
    { title: "Shut the water off", detail: "Never force a stiff valve. Close both valves under the sink. A tub or shower usually has none, so close the main water valve, usually in the basement where the pipe comes in. Open the tap. Go on only when the water stops." },
    { title: "Cover the drain and take photos", detail: "Close the drain or push a rag into it, so no small screw falls in. Take a photo before each part comes off. You will need to know the order and which way each part faced." },
    { title: "Take off the handle", detail: "Do not force a stuck handle. Look for a screw under the small cap on top, or on the side or back. Some need a hex key, an L-shaped metal key. Wrap your tools in tape so they do not scratch." },
    { title: "Lift out the worn part", detail: "Undo the nut counter-clockwise, or pull out the little metal clip, that holds the part in. Twist gently and lift straight out. On an older tap, the rubber washer is at the bottom of the metal rod you just took out." },
    { title: "Buy an exact match", detail: "Take the old part to a hardware or plumbing store, with the tap's brand and model if you can find them. Parts that look alike often do not fit. On a two-handle tap, change both sides at once." },
    { title: "Clean, grease and put it back", detail: "Wipe out any grit. Rub plumber's silicone grease on the rubber rings. Face the new part the same way as the old one, or hot and cold swap. Put the clip or nut back, snug, not hard. Without it, the part can shoot out." },
    { title: "Turn the water on slowly", detail: "Leave the tap on. Open the valves a little at a time, counter-clockwise. It may spit air. Let it run, then turn it off. Feel for drips at the spout, the handle and under the sink. Look again in an hour." },
    { title: "Tub or shower? Test the heat", detail: "A part inside many tub and shower taps limits the heat. A new cartridge can upset it. Run the hottest water for two minutes, then test a cupful with a thermometer. Over 49 °C, or hot and cold swapped? Call a plumber before bath time." }
  ],
  tools: ["Screwdrivers, flat and cross-head", "Hex key set", "Adjustable wrench", "Long-nose pliers, for the clip", "Flashlight", "Masking tape", "Towel, and a cup for small parts", "Thermometer that reads hot water, for a tub or shower"],
  materials: [
    { item: "Matching cartridge", cost: "$15 to $60" },
    { item: "Washer and O-ring kit, for older taps", cost: "$5 to $10" },
    { item: "Plumber's silicone grease", cost: "$5 to $10" }
  ],
  call_pro_if: [
    "A valve will not turn, will not close fully, or leaks.",
    "The handle, nut or cartridge will not come loose with gentle force.",
    "The tap is badly corroded or cracked, or still drips with new parts.",
    "It is a tub or shower, and the wall beside it or the ceiling below is damp or stained."
  ],
  who_to_call: "plumber",
  prevent: "Close taps gently, because cranking the handle hard wears the rubber parts out faster.",
  sources: [
    { title: "Repairing faucets (City of Calgary)", url: "https://www.calgary.ca/uep/water/water-conservation/indoor-water-conservation/water-leaks-and-basic-repairs/repairing-faucets.html" },
    { title: "Water temperature and burns or scalds (Government of Canada)", url: "https://www.canada.ca/en/public-health/services/water-temperature-burns-scalds.html" },
    { title: "Changing a shower cartridge (Moen, tap maker)", url: "https://solutions.moen.com/Article_Library/1222_Cartridge:_Single_Handle_Shower-_PosiTemp" },
    { title: "Set the heat limit again after a new cartridge (Toto, tap maker)", url: "https://www.manualslib.com/manual/1497789/Toto-Tsptm.html?page=5" }
  ]
},
{
  id: "toilet-runs",
  name: "Toilet keeps running",
  group: "Water and drains",
  words: ["toilet running", "toilet won't stop running", "toilet keeps running", "toilet runs all night", "toilet hissing", "toilet refills by itself", "toilet flushes by itself", "ghost flush", "phantom flush", "jiggle the handle", "tank keeps filling", "toilet keeps filling", "tank won't fill", "water trickling in toilet", "toilet noise", "flapper", "flaper", "fill valve", "high water bill", "dual flush leaking", "toliet running", "toilet wont stop"],
  title: "Stop a toilet that keeps running",
  summary: "Water is slipping from the tank into the bowl, so the tank keeps refilling. The usual cause is a worn flapper, the rubber seal at the bottom of the tank. A new one costs about $8 to $20 and needs almost no tools.",
  verdict: "diy",
  difficulty: "Easy",
  time: "20 to 40 min",
  diy_cost: "$0 to $55",
  pro_cost: "$120 to $300",
  facts: ["water", "plumber"],
  safety: [
    "Keep your child out of the bathroom while you work. A toddler can fall head first into a toilet and drown in a few centimetres of water.",
    "The tank lid is heavy china and breaks into sharp pieces. Lay it flat on a towel on the floor, where nobody will step on it.",
    "Do not force a stiff shut-off valve. It can break and flood the room. If it will not turn, call a plumber."
  ],
  causes: [
    { cause: "Worn or dirty flapper", likelihood: 55, check: "Food colouring in the tank turns up in the bowl within 20 minutes, without a flush." },
    { cause: "Water level set too high", likelihood: 20, check: "Water is spilling into the overflow tube, the open pipe standing up in the middle of the tank." },
    { cause: "Chain too tight, too long or caught", likelihood: 15, check: "The noise stops when you jiggle the handle." },
    { cause: "Worn fill valve, the tall part that lets water in", likelihood: 10, check: "The tank hisses or never stops filling, even with a good flapper and the right water level." }
  ],
  steps: [
    { title: "Open the tank and look", detail: "Lay the lid flat on a towel, away from your child. The water in the tank is clean, but wear gloves if it is blue or holds a cleaning tablet. Jiggle the handle. Noise stops? The chain or the seal is not sitting right." },
    { title: "Free the chain", detail: "The chain runs from the handle to the flapper, the rubber seal at the bottom. It should hang with a little slack. Too tight holds the seal open. Too long gets caught under it. Move the clip to another link." },
    { title: "Set the water level", detail: "Water should sit 1.5 to 2.5 cm below the top of the overflow tube, the open pipe in the middle. Too high? Find the fill valve, the tall part that lets water in. Turn its screw, or squeeze its clip and slide the float down." },
    { title: "Test for a hidden leak", detail: "Put about 10 drops of food colouring in the tank. Wait 15 to 20 minutes and do not flush. Colour in the bowl means the flapper is leaking. No colour, but still running? Skip to the last step." },
    { title: "Shut off the water", detail: "Do not force a stiff valve. Turn the valve on the wall behind the toilet clockwise until it stops. Flush, and hold the handle down to empty the tank." },
    { title: "Swap the flapper", detail: "Note how long the chain is. Unhook the old flapper from its two side pegs and from the chain. Take it to the store to match the size, usually 2 or 3 inches. Wipe the ring it sat on, then clip the new one on." },
    { title: "Two buttons? Change the round seal", detail: "A dual-flush toilet, with two buttons on top, has no flapper. Its seal is a rubber ring under the round tower in the middle. Look up the toilet's model, often stamped inside the tank, to see how the tower comes out." },
    { title: "Turn it on and test", detail: "Open the valve counter-clockwise and let the tank fill. Flush twice and listen. Do the food colouring test again. Put the lid back on the tank before your child comes back in." },
    { title: "Still running? Suspect the fill valve", detail: "If the tank never stops filling, the fill valve is worn out. A new one costs $15 to $35 and comes with instructions. Not up for it? Close the valve behind the toilet and call a plumber." }
  ],
  tools: ["Towel for the lid", "Food colouring", "Rag or sponge", "Rubber gloves, if the tank has a cleaning tablet", "Screwdriver, for the water level"],
  materials: [
    { item: "Flapper, 2 or 3 inch", cost: "$8 to $20" },
    { item: "Fill valve, only if needed", cost: "$15 to $35" },
    { item: "Seal for a dual-flush toilet, only if needed", cost: "$5 to $15" }
  ],
  call_pro_if: [
    "The valve behind the toilet will not close, or starts to drip.",
    "The tank or the bowl has a crack.",
    "It still runs after a new flapper and a new fill valve.",
    "There is water on the floor around the toilet."
  ],
  who_to_call: "plumber",
  prevent: "Change the flapper every 3 to 5 years, and skip the chlorine tablets that sit in the tank, because they wear out the rubber.",
  sources: [
    { title: "Toilet leaks and repair guide (City of Calgary)", url: "https://www.calgary.ca/UEP/Water/Documents/Water-Documents/Homeowner%20Water%20Guides/Toilet-Leaks-and-Repair-Guide.pdf" },
    { title: "Fix a toilet leak (Portland Water Bureau)", url: "https://www.portland.gov/water/water-efficiency-programs/fixatoiletleak" },
    { title: "Leaks in the home (City of Brantford)", url: "https://www.brantford.ca/living-here/utilities-and-water/water-services-and-reports/water-emergencies/leaks-in-the-home/" },
    { title: "Child safety: preventing drowning (HealthLink BC)", url: "https://www.healthlinkbc.ca/healthwise/child-safety-preventing-drowning" }
  ]
},
{
  id: "toilet-clogged",
  name: "Toilet is clogged",
  group: "Water and drains",
  words: ["clogged toilet", "toilet clogged", "toilet blocked", "toilet plugged", "plugged toilet", "toilet overflowing", "toilet won't flush", "toilet backing up", "water rising in toilet", "toilet full of water", "toy in toilet", "flushed a toy", "kid flushed toy", "flushed wipes", "too much toilet paper", "poop won't go down", "toilet gurgling", "plunger", "toilet wont go down", "cloged toilet", "clogged toliet"],
  title: "Unclog a toilet, toy or not",
  summary: "Something is stuck in the bend inside the toilet. Do not flush again, or it may overflow. A flange plunger, the kind with a rubber sleeve on the cup, clears most clogs. If a toy went down, pull it back. Do not push it through.",
  verdict: "diy",
  difficulty: "Easy",
  time: "15 to 45 min",
  diy_cost: "$0 to $85",
  pro_cost: "$150 to $450",
  facts: ["water", "plumber"],
  safety: [
    "Never pour in drain cleaner. It burns skin and eyes, and it splashes when you plunge. If some is already in the bowl, do not plunge or reach in. Call a plumber and say so.",
    "Keep your child out and the lid down. Toddlers can fall in head first and drown in a few centimetres of water. Empty any bucket right away.",
    "Never mix bleach with toilet bowl cleaner, vinegar or ammonia. It makes a toxic gas.",
    "If sewage comes up in a tub, shower or floor drain too, the main pipe is blocked. Stop using all water in the house, do not plunge, and call a plumber.",
    "Toilet water is full of germs. Wear rubber gloves, then wash the floor and your hands with soap."
  ],
  causes: [
    { cause: "Too much paper or waste", likelihood: 65, check: "The bowl fills, then drains away slowly. Nobody saw anything else go in." },
    { cause: "A toy, wipe or other object", likelihood: 25, check: "It happened all at once, a small toy is missing, or it clogs again a day after you clear it." },
    { cause: "Main drain pipe blocked", likelihood: 7, check: "Other drains gurgle, or water comes up in the tub or floor drain when you flush." },
    { cause: "Blocked air vent on the roof, sometimes by ice", likelihood: 3, check: "Every flush is weak and drains gurgle, but the plunger and the auger find nothing." }
  ],
  steps: [
    { title: "Do not flush. Stop the water.", detail: "Water still rising? Lift off the tank lid and push down the flapper, the rubber seal at the bottom of the tank. The water there is clean. Then gently turn the valve behind the toilet clockwise until it stops. No flapper? Just close the valve." },
    { title: "Look at your other drains", detail: "Check the tub, the shower and the basement floor drain. If water is coming up there, or they gurgle, the main pipe is blocked. Use no water anywhere in the house and call a plumber. Do not plunge." },
    { title: "Make room in the bowl", detail: "Drain cleaner in there? Do not touch or plunge it. Call a plumber. If not, put on rubber gloves. Bowl nearly full? Wait 10 minutes, or scoop some into a bucket. Empty it into another toilet right away, so your child cannot reach it." },
    { title: "Toy went in? Reach for it", detail: "With a gloved hand, feel up into the hole at the bottom of the bowl and pull out what you can. Cannot reach it? Plunging can push a toy deeper. Try no more than five slow pushes with hard pulls, then skip to step 8." },
    { title: "Paper clog? Plunge gently, then firmly", detail: "Lay old towels around the toilet. Use a flange plunger, the kind with a rubber sleeve on the cup. Fit it over the hole, with the rubber under water. Push gently the first time, so it does not splash. Then pump 15 to 20 times." },
    { title: "No toy? Try a toilet auger", detail: "An auger is a cable with a crank. Never force it. Wear safety glasses, and leather gloves over the rubber ones. Pull the handle up, set the curved end in the bowl, and turn clockwise while pushing gently. When it catches, pull back slowly." },
    { title: "Test before you flush", detail: "Pour half a bucket of water into the bowl. Stop if it rises. If it goes down fast, open the valve and flush once, with a hand ready to push the flapper down. Then flush three more times with a little paper." },
    { title: "Still blocked? Stop there", detail: "A stuck toy or brush often means lifting the toilet off the floor and pulling it out from below. That is a job for a plumber. Leave the valve closed, shut the lid, and use another toilet." },
    { title: "Clean up safely", detail: "Never mix bleach with toilet bowl cleaner, vinegar or ammonia, because it makes a toxic gas. Wash the floor, the gloves and the plunger with soapy water, then your hands. Put the tools out of your child's reach." }
  ],
  tools: ["Flange plunger", "Toilet auger, also called a closet auger", "Rubber gloves, and leather work gloves for the auger", "Safety glasses", "Bucket, and a plastic cup for scooping", "Old towels"],
  materials: [
    { item: "Flange plunger", cost: "$10 to $25" },
    { item: "Toilet auger", cost: "$20 to $60" }
  ],
  call_pro_if: [
    "Water or sewage comes up in any other drain. Tell your city too, 311 in many cities, because the block may be on its side. Before anyone clears the pipe to the street, call Ontario Dig Authority (the old Ontario One Call), 1-800-400-2255, for the free gas line check.",
    "A hard toy, a brush or another object will not come out.",
    "The plunger and the auger both fail, or it clogs again within a few days.",
    "Drain cleaner is in the bowl and it is still blocked.",
    "You have a septic tank and every drain is slow. Stop using water and call a septic company the same day."
  ],
  who_to_call: "plumber",
  prevent: "Flush only toilet paper, put wipes in the garbage even if the pack says flushable, and keep the lid down with a toddler latch.",
  sources: [
    { title: "Use household chemicals safely (Health Canada)", url: "https://www.canada.ca/en/health-canada/services/home-safety/household-chemical-safety.html" },
    { title: "Blocked sewer: call before you clear (Enbridge Gas)", url: "https://www.enbridgegas.com/safety/blocked-sewer" },
    { title: "Toilet auger operating instructions (General Pipe Cleaners)", url: "https://drainbrain.com/wp-content/uploads/2024/09/Handy-Augers-ENG-FR-SP-0513.pdf" },
    { title: "Toilet clogged with a toy (Benjamin Franklin Plumbing)", url: "https://www.benjaminfranklinplumbing.com/expert-tips/toilets/help-what-do-i-do-if-i-have-a-toilet-clogged-wit/" }
  ]
},
{
  id: "toilet-leaks-base",
  name: "Water around the toilet",
  group: "Water and drains",
  words: ["water around toilet", "toilet leaking", "toilet leaking at base", "toilet leaks at bottom", "water under toilet", "puddle by toilet", "wet floor bathroom", "leak when flushing", "toilet rocks", "toilet wobbles", "toilet is loose", "toilet moves", "toilet bolts loose", "wax ring", "wax seal", "toilet seal", "soft floor by toilet", "toilet sweating", "sewer smell bathroom", "toliet leaking"],
  title: "Stop a leak around the toilet",
  summary: "Water at the floor often means the wax ring has failed. That is the soft seal between the toilet and the drain pipe. Rule out the easy causes first: a sweaty tank, a dripping hose, or loose bolts. A new ring costs about $10.",
  verdict: "diy_with_care",
  difficulty: "Hard",
  time: "2 to 3 hours",
  diy_cost: "$5 to $70",
  pro_cost: "$200 to $600",
  facts: ["water", "plumber"],
  safety: [
    "If the floor feels soft, spongy or sunken, stay off it and stop using the toilet. The wood may be rotten and could give way. Call a plumber.",
    "With the toilet off, the open pipe lets in sewer gas and is a hole for little hands. Plug it with a rag too big to fall in.",
    "The water may be sewage. Keep your child out, wear rubber gloves, and wash the floor and your hands with soap.",
    "A toilet is heavy and breaks into sharp pieces. Two adults lift it together. Tighten the floor nuts only until snug, because too tight cracks it.",
    "House built before 1990? Do not scrape, sand or cut old floor tiles or vinyl. They can contain asbestos, and breathing in the dust can cause cancer."
  ],
  causes: [
    { cause: "Worn wax ring", likelihood: 45, check: "Dry the floor and flush. Water creeps out at the base within a few minutes." },
    { cause: "Loose bolts, so the toilet rocks", likelihood: 20, check: "Push it gently from side to side. It moves." },
    { cause: "Drip from the hose, the valve or the tank bolts", likelihood: 20, check: "Dry tissue pressed to those parts comes away wet, even when nobody has flushed." },
    { cause: "Tank sweating", likelihood: 15, check: "Fine drops cover the whole outside of the tank, often after showers or when the toilet keeps running." }
  ],
  steps: [
    { title: "Check the floor, then dry everything", detail: "Press the floor with your foot. Soft or spongy? Stay off it and call a plumber. Firm? Dry the tank, hose, valve and floor. Wait 10 minutes without flushing. If the tank, hose or valve is wet again, the wax ring is not the problem." },
    { title: "Fix the easy leaks first", detail: "Hose nut wet? Tighten it by hand, then a quarter turn. Bolts under the tank wet? They need new rubber washers. Fine drops all over the tank? It is sweating. Run the fan longer, and fix the toilet if it keeps running." },
    { title: "Rocking? Snug the floor bolts", detail: "The china cracks if you over-tighten. Pry off the two caps at the base. Gap under the toilet? Slide in plastic toilet shims, thin wedges, first. Then turn each nut only a little, one side and then the other, until snug." },
    { title: "Flush and watch the floor", detail: "Dry the floor and flush. If water still comes out at the base, the wax ring is leaking. Close the valve behind the toilet gently, clockwise. Never force it. Use another toilet until this one is fixed." },
    { title: "Empty the toilet", detail: "Many people call a plumber here, and that is fine. Doing it yourself? Wait until your child is asleep. With the valve closed, flush and hold the handle down. Sponge the rest of the water into a bucket. Undo the hose at the tank." },
    { title: "Lift it off with two people", detail: "Cut the caulk, the rubbery strip around the base, and take off the nuts. With another adult, rock it gently, lift straight up, and lay it on old towels. Push a rag into the pipe, one too big to fall in." },
    { title: "Scrape, then check the flange", detail: "House built before 1990? Do not scrape the floor itself: old tiles and vinyl can contain asbestos. Scrape the wax off the toilet and the flange, the ring on the pipe that the bolts hook into. Cracked or loose flange? Stop and call a plumber." },
    { title: "Set one new ring", detail: "Take out the rag. Fit new bolts and centre one new ring, never two. With two people, lower the toilet straight down over the bolts. Press down evenly with your weight. Do not lift or rock it again, or the seal breaks." },
    { title: "Tighten, fill and test", detail: "Snug the nuts a little at a time, one side, then the other. Hose on hand-tight, plus a quarter turn. Open the valve, flush five times and check with dry tissue. Caulk the front and sides. Leave a gap at the back so leaks show." }
  ],
  tools: ["Adjustable wrench", "Flat screwdriver", "Putty knife", "Utility knife", "Bucket and sponge", "Rubber gloves", "Old towels and one big rag"],
  materials: [
    { item: "Wax ring with a plastic sleeve, extra thick if the flange sits below the floor", cost: "$5 to $15" },
    { item: "Toilet floor bolts with nuts", cost: "$5 to $10" },
    { item: "Plastic toilet shims, if it rocks", cost: "$3 to $8" },
    { item: "Braided water hose, if the old one is worn", cost: "$8 to $20" },
    { item: "Bathroom caulk", cost: "$8 to $18" }
  ],
  call_pro_if: [
    "The floor is soft, spongy or stained, or the ceiling below is wet.",
    "The flange, the ring on the drain pipe, is cracked, loose or rusted through.",
    "The toilet itself is cracked.",
    "The valve behind the toilet will not close.",
    "It still leaks after a new wax ring."
  ],
  who_to_call: "plumber",
  prevent: "If the toilet starts to rock, snug the bolts or add shims that week, because rocking breaks the seal.",
  sources: [
    { title: "How to replace a toilet wax ring (Oatey Canada)", url: "https://www.oatey.ca/faqs-blog-videos-case-studies/blog/how-replace-toilet-wax-ring" },
    { title: "5 reasons your toilet is leaking (Oatey Canada)", url: "https://www.oatey.ca/faqs-blog-videos-case-studies/blog/5-reasons-why-your-toilet-leaking-and-how-fix-it" },
    { title: "Toilet installation guide (Kohler, toilet maker)", url: "https://techcomm.kohler.com/techcomm/pdf/1401792-2.pdf" },
    { title: "Health risks of asbestos (Health Canada)", url: "https://www.canada.ca/en/health-canada/services/air-quality/indoor-air-contaminants/health-risks-asbestos.html" }
  ]
},
{
  id: "drain-slow",
  name: "Drain is slow or blocked",
  group: "Water and drains",
  words: ["slow drain", "clogged drain", "blocked drain", "plugged sink", "sink won't drain", "tub won't drain", "shower not draining", "standing water in tub", "standing water in shower", "sink full of water", "water not going down", "sink backed up", "kitchen sink clogged", "bathroom sink slow", "hair in drain", "grease in drain", "gurgling drain", "drain smells", "p-trap", "snake the drain", "drano", "cloged sink", "draine"],
  title: "Clear a slow or blocked drain",
  summary: "In a bathroom it is nearly always hair and soap just below the opening. In a kitchen it is usually grease and food in the bend under the sink. You can clear most of them by hand, with no chemicals.",
  verdict: "diy",
  difficulty: "Easy",
  time: "20 to 60 min",
  diy_cost: "$0 to $80",
  pro_cost: "$150 to $350",
  facts: ["plumber"],
  safety: [
    "Do not use drain cleaner. It can burn skin, eyes and throat, a child can get into it in seconds, and mixing it with other cleaners can make toxic gas.",
    "If drain cleaner is already in there, do not plunge, snake or open the pipe. Call a plumber and say what was used.",
    "Drain cleaner swallowed or in eyes? Call the poison centre, 1-844-764-7669, or 911 if someone collapses or struggles to breathe. Do not make them vomit. Rinse eyes or skin with lukewarm water for 15 minutes.",
    "Garburator, the food grinder in some sinks: turn off its breaker first, and never put your hand in it.",
    "Pipe to the street blocked? Before anyone clears it, call Ontario Dig Authority, the old Ontario One Call, at 1-800-400-2255 for a free gas line check. A gas pipe may run through it."
  ],
  causes: [
    { cause: "Hair and soap near the top", likelihood: 50, check: "It is a tub, shower or bathroom sink, and you can see or hook hair just below the opening." },
    { cause: "Grease and food in the bend", likelihood: 30, check: "It is the kitchen sink, and it got slower over days or weeks." },
    { cause: "The stopper, or something dropped in", likelihood: 10, check: "It drains well with the stopper out, or it blocked all at once." },
    { cause: "Main drain pipe blocked", likelihood: 10, check: "Several drains are slow or gurgle, or water comes up in the lowest drain of the house." }
  ],
  steps: [
    { title: "Check the other drains", detail: "Is another sink, tub or toilet slow or gurgling? Is water coming up from the basement floor drain? Then the main pipe is blocked. Stop using all water and call a plumber. Only one slow drain? Carry on." },
    { title: "Ask about drain cleaner", detail: "Did anyone pour drain cleaner in? Then stop here. It is still in the pipe, and it can burn you if you plunge or open it. Call a plumber and say what was used." },
    { title: "Garburator? Cut its power first", detail: "A garburator is the food grinder in some kitchen sinks. Never put your hand in it. Turn off its breaker in the electrical panel before you plunge, reach in or open the pipe." },
    { title: "Pull out the hair", detail: "Put on gloves. Lift or unscrew the stopper, the plug in the drain. Push a plastic hair strip, a long thin strip with teeth, down the hole. Turn it, pull it up slowly, and repeat. Put it straight in the garbage." },
    { title: "Plunge it", detail: "Use a flat cup plunger, not the toilet one. Block the overflow hole, or the other half of a double sink, with a wet cloth. Run water until it covers the rubber. Pump 15 to 20 times, then pull off fast." },
    { title: "Clean the bend under the sink", detail: "Turn off the taps and move any cleaners up out of your child's reach. Put a bucket under the P-trap, the U-shaped pipe. Undo its two big nuts counter-clockwise and tip it out. Scrub it in another sink, because this one has no pipe now." },
    { title: "Feed in a hand snake", detail: "This thin cable has a crank. Never force it. Wear safety glasses and leather gloves. Feed it into the wall pipe. For a tub, use the overflow hole behind the plate under the tap, never the drain. Turn clockwise. When it catches, pull back slowly." },
    { title: "Put it back and test", detail: "Put each washer, the thin ring in the nut, back the way it was, slanted side facing the joint. Tighten by hand, then a quarter turn at most. Fill the sink, let it go, and feel every joint with dry tissue." }
  ],
  tools: ["Rubber gloves", "Leather work gloves, for the snake", "Safety glasses", "Flat cup plunger", "Bucket", "Wet cloth", "Slip-joint pliers", "Screwdriver, for a tub's overflow plate", "Flashlight"],
  materials: [
    { item: "Plastic hair strips", cost: "$5 to $10" },
    { item: "Flat cup plunger", cost: "$8 to $15" },
    { item: "Hand snake", cost: "$15 to $45" },
    { item: "Hair catcher for the tub", cost: "$3 to $10" }
  ],
  call_pro_if: [
    "More than one drain is slow, or dirty water comes up anywhere. Tell your city too, 311 in many cities, because the block may be on its side.",
    "Drain cleaner was used and the drain is still blocked.",
    "The pipes under the sink are rusty metal, or the nuts will not budge.",
    "The snake does not clear it, or it blocks again within a few weeks.",
    "You have a septic tank and every drain is slow. Stop using water and call a septic company the same day."
  ],
  who_to_call: "plumber",
  prevent: "Keep a hair catcher in the tub, and wipe greasy pans with paper towel before you wash them.",
  sources: [
    { title: "Use household chemicals safely (Health Canada)", url: "https://www.canada.ca/en/health-canada/services/home-safety/household-chemical-safety.html" },
    { title: "Blocked sewer: call before you clear (Enbridge Gas)", url: "https://www.enbridgegas.com/safety/blocked-sewer" },
    { title: "Drain snake manual, page 7: gloves, glasses and bathtubs (RIDGID, tool maker)", url: "https://www.manualsdir.com/manuals/237145/ridgid-power-spin.html?page=7" },
    { title: "How to install a P-trap (Oatey)", url: "https://www.oatey.com/resources/project-guides/how-install-p-trap" }
  ]
},
{
  id: "sink-leaks-under",
  name: "Water under the sink",
  group: "Water and drains",
  words: ["water under sink", "leak under sink", "sink leaking", "kitchen sink leaking", "bathroom sink leak", "pipe leaking under sink", "leaky pipe", "dripping pipe", "drain pipe leaking", "p-trap leaking", "hose leaking", "shut off valve leaking", "wet cupboard", "wet cabinet", "water in cabinet", "puddle under sink", "cupboard floor wet", "swollen cabinet", "musty cupboard", "leeking sink"],
  title: "Fix a leak under the sink",
  summary: "Most leaks under a sink come from a loose joint in the drain pipe, and you can often snug it by hand. A leak that never stops is on the supply side, a hose or valve, and needs the water shut off first.",
  verdict: "diy_with_care",
  difficulty: "Easy to medium",
  time: "30 to 90 min",
  diy_cost: "$0 to $65",
  pro_cost: "$150 to $400",
  facts: ["water", "plumber"],
  safety: [
    "If a plug, an outlet or the garburator in there is wet, do not reach in. Turn off its breaker first, and only if you can stand on a dry floor.",
    "If water is spraying, or a valve will not close, shut the main water valve, usually in the basement where the pipe comes in. Stuck too? Your city can shut it off at the street.",
    "Move every cleaner in that cupboard out of your child's reach. Do not let leaked ones mix, because some make toxic gas together.",
    "Never force a stiff valve. It can snap and flood the kitchen."
  ],
  causes: [
    { cause: "Loose or worn joint in the drain pipe", likelihood: 45, check: "It drips only while water is going down the drain." },
    { cause: "Water supply hose or shut-off valve", likelihood: 25, check: "It drips all the time, even with the tap off." },
    { cause: "Seal around the drain opening, or the tap itself", likelihood: 20, check: "It leaks when a full sink empties, or when water splashes around the bottom of the tap." },
    { cause: "Dishwasher, garburator or water filter hose", likelihood: 10, check: "The cupboard is wet only after that machine has run." }
  ],
  steps: [
    { title: "Shut off the water", detail: "Look before you reach in. Plug or outlet wet? Keep your hands out. Standing on dry floor, turn off its breaker, then close the main water valve, usually in the basement. Nothing electric wet? Turn both valves under the sink clockwise, gently, until they stop." },
    { title: "Empty the cupboard and dry it", detail: "Put every cleaner up high, out of your child's reach. Put a bucket under the drip. Dry the pipes, the hoses and the cupboard floor, so you can see new drops." },
    { title: "Find the wet joint", detail: "Open the valves slowly, and close them if it sprays. Wrap dry tissue around each joint. Wet with the tap off: a supply hose or valve. Wet with the tap running: the drain pipe. Wet only when a full sink empties: the drain opening." },
    { title: "Snug the drain nuts", detail: "The drain pipes are joined by big round nuts. Plastic ones crack if you over-tighten. Turn the wet one clockwise by hand, then a quarter turn with pliers at most. Run water for a minute and check with fresh tissue." },
    { title: "Still drips? Change the washer", detail: "Keep the bucket there. Undo the nut and look at the washer, the thin ring inside it. If it is cracked or flattened, buy the same size: 1-1/4 inch for most bathrooms, 1-1/2 inch for kitchens. The slanted side faces the joint." },
    { title: "Change a leaking supply hose", detail: "Close both small valves, then open the tap until it stops running. Undo the hose at each end with a wrench, bucket ready. Fit a new braided one with the same length and ends. Hand-tight, then a quarter turn." },
    { title: "Test it now and tomorrow", detail: "Open the valves, fill the sink, let it go, and feel every joint. Look again in the morning. Dry the cupboard within two days so mould does not start. Put the cleaners back behind a child lock." }
  ],
  tools: ["Flashlight", "Bucket or baking pan", "Towels and dry tissue", "Slip-joint pliers", "Adjustable wrench"],
  materials: [
    { item: "Washers for the drain pipe, or a full P-trap kit", cost: "$3 to $20" },
    { item: "Braided water supply hose", cost: "$8 to $20" },
    { item: "Water alarm for the cupboard floor", cost: "$15 to $25" }
  ],
  call_pro_if: [
    "A valve leaks, will not turn, or will not stop the water.",
    "The water comes from inside the wall or under the floor.",
    "The leak is around the drain opening or under the tap, and snugging it does not help.",
    "The cupboard floor is soft, black or sagging.",
    "An outlet, a plug or the garburator got wet. Leave it off and call a licensed electrical contractor."
  ],
  who_to_call: "plumber",
  prevent: "Keep a water alarm on the cupboard floor, and feel the pipes with dry tissue twice a year.",
  sources: [
    { title: "How to install a P-trap (Oatey)", url: "https://www.oatey.com/resources/project-guides/how-install-p-trap" },
    { title: "Leaking under the sink base (Moen, tap maker)", url: "https://solutions.moen.com/Article_Library/Bathroom_Faucet:_Leaking_Under_The_Sink_Base" },
    { title: "Pipe leak or burst (City of Toronto)", url: "https://www.toronto.ca/services-payments/water-environment/water-sewer-related-emergency/pipe-leak-or-burst/" },
    { title: "Electrical equipment exposed to water (Electrical Safety Authority)", url: "https://esasafe.com/assets/files/esasafe/pdf/Electrical_Safety_Products/Guidelines/Guideline-for-electrical-installations-exposed-to-water.pdf" }
  ]
},
{
  id: "low-pressure",
  name: "Weak water pressure",
  group: "Water and drains",
  words: ["low water pressure", "weak water pressure", "no water pressure", "water barely coming out", "water coming out slow", "trickle", "tap trickles", "slow tap", "weak shower", "shower pressure", "clogged shower head", "low flow", "kitchen tap slow", "hot water weak", "no water", "water stopped", "whole house water slow", "pressure dropped", "frozen pipe", "aerator", "preshure"],
  title: "Get your water pressure back",
  summary: "One weak tap is usually grit in the aerator, the small screen at the tip of the spout. Weak water everywhere points to a half-closed valve, the water softener or work on the street. In deep cold, suspect a frozen pipe.",
  verdict: "diy",
  difficulty: "Easy",
  time: "15 to 60 min",
  diy_cost: "$0 to $25",
  pro_cost: "$150 to $500",
  facts: ["water", "plumber"],
  safety: [
    "Never thaw a pipe with a torch, a propane heater or any flame. It can set the house on fire. Use a hair dryer and stay with it the whole time.",
    "If a frozen pipe has split, close the main water valve before it thaws. The flood starts when the ice melts.",
    "Stand on a dry floor to use the hair dryer. Keep it and its cord out of water and away from your child.",
    "Never force a stiff main valve. It can break and flood the basement.",
    "Little tap parts are a choking hazard. Keep them in a cup up high."
  ],
  causes: [
    { cause: "Clogged aerator or shower head", likelihood: 45, check: "Only one tap or shower is weak, and it is weak on hot and cold." },
    { cause: "Half-closed valve, water softener or filter", likelihood: 25, check: "Every tap is weak, or it started right after plumbing work or a filter change." },
    { cause: "Street work, old pipes or a worn pressure valve", likelihood: 20, check: "Your neighbours have it too, or it has been slowly getting worse for years." },
    { cause: "Frozen pipe", likelihood: 10, check: "It is very cold outside, and one tap has dropped to a trickle or stopped." }
  ],
  steps: [
    { title: "Try every tap", detail: "Run hot, then cold, at a few taps. One weak tap means a problem in that tap. Weak everywhere means a valve, the softener or the street. A sudden trickle in deep cold may be ice, so do step 2 now." },
    { title: "Very cold out? Thaw it gently", detail: "Open the weak tap. Stand on a dry floor and use a hair dryer, never a flame. Start near the tap and work toward the coldest bit, often on an outside wall. Stay with it. If it leaks, close the main water valve." },
    { title: "Ask a neighbour or the city", detail: "If every tap is weak, ask next door. If they have it too, the trouble is in the street. Check your city's website or call its water line, 311 in many cities. There is nothing to fix in your house." },
    { title: "Clean the tap's screen", detail: "Plug the sink. The aerator is the small screen at the tip of the spout. Wrap it in a cloth and turn it counter-clockwise. Lay the parts out in order, rinse, soak in vinegar, brush, and put back hand-tight." },
    { title: "Clean the shower head", detail: "Hold the pipe still, so nothing breaks inside the wall. Unscrew the head counter-clockwise, with a cloth under the wrench. Rinse its screen. Soak it in vinegar overnight, away from your child. Wrap thread tape clockwise on the pipe and screw it on by hand." },
    { title: "Check the valves are fully open", detail: "Never force a stiff valve. Under a weak sink, turn both small valves counter-clockwise until they stop. For the whole house, find the main valve, usually in the basement. A lever should line up with the pipe. A round handle turns counter-clockwise to open." },
    { title: "Bypass the softener or filter", detail: "A water softener uses water while it cleans itself, so wait an hour and try again. Then turn its bypass valve and run a tap. If the pressure comes back, the unit needs a new filter or a service call." }
  ],
  tools: ["Soft cloth", "Pliers or adjustable wrench", "Old toothbrush", "Cup for small parts", "Hair dryer, for a frozen pipe"],
  materials: [
    { item: "White vinegar", cost: "$3 to $5" },
    { item: "New aerator", cost: "$5 to $15" },
    { item: "Thread tape, the thin white tape that seals screw threads", cost: "$2 to $4" }
  ],
  call_pro_if: [
    "A pipe has split or bulged, or there is still no water after a few hours of gentle heat.",
    "Every tap is weak, the main valve is open, and the neighbours are fine.",
    "Only the hot water is weak, at every tap.",
    "The main valve is stuck, drips or will not open.",
    "The water meter moves when no water is running, or a wall or floor is damp. That is a hidden leak."
  ],
  who_to_call: "plumber",
  prevent: "Rinse the tap screens twice a year, and below -15 °C leave a pencil-thin stream running at the tap most likely to freeze.",
  sources: [
    { title: "No water or low water pressure (City of Toronto)", url: "https://www.toronto.ca/services-payments/water-environment/your-water-pipes-meter/water-related-help-advice/no-water-or-low-water-pressure/" },
    { title: "Prevent or thaw frozen pipes (City of Toronto)", url: "https://www.toronto.ca/services-payments/water-environment/your-water-pipes-meter/water-related-help-advice/prevent-or-thaw-frozen-pipes/" },
    { title: "Low water pressure troubleshooting (Township of King)", url: "https://www.king.ca/sites/default/files/2022-07/Low%20Water%20Pressure%20Troubleshooting%20Guideline%20-%20Website.pdf" },
    { title: "How to replace a shower head (Delta, tap maker)", url: "https://www.deltafaucet.com/il/home-improvement-101/how-replace-shower-head" }
  ]
},
{
  id: "no-hot-water",
  name: "No hot water",
  group: "Water and drains",
  words: ["no hot water", "hot water not working", "water heater not working", "hot water tank", "hot water heater", "cold shower", "runs out of hot water", "hot water runs out fast", "not enough hot water", "lukewarm water", "water not getting hot", "no warm water", "tank leaking", "pilot light out", "water heater error code", "water heater blinking light", "tankless not working", "rental water heater", "breaker for water heater", "hotwater tank", "hot watter"],
  title: "What to do with no hot water",
  summary: "The water heater has usually lost power, shut itself down, or been emptied by showers. You can safely check the outside vent, the plug and the breaker. Anything inside it is for a pro, or for the rental company if you rent it.",
  verdict: "call_pro",
  difficulty: "Checks only",
  time: "15 min of checks",
  diy_cost: "$0",
  pro_cost: "$150 to $600 to repair, $1,200 to $3,500 for a new tank, often $0 if rented",
  facts: ["tank", "power", "plumber"],
  safety: [
    "Treat a rotten-egg smell as a gas leak. Get everyone outside, touch no switches or phones inside, then call 1-866-763-5427 (Enbridge Gas) or 911.",
    "Carbon monoxide alarm, or headaches, dizziness or nausea: get everyone outside and call 911. A snow-blocked vent can push this deadly gas into the house.",
    "Do not light a burner, open a cover or reset parts inside. Gas can explode, and an electric heater can kill you with a shock.",
    "Do not carry pots of boiled water to the tub. Young skin burns far faster than yours. Give your child a quick wash with a warm cloth.",
    "Never turn the heater up to get more hot water. Hotter tap water can scald a child in seconds."
  ],
  causes: [
    { cause: "No power: plug, switch, breaker or a failed electric part", likelihood: 35, check: "The heater is electric, or has a cord, and it is silent with no lights on." },
    { cause: "Burner has shut itself off, sometimes from a snow-blocked vent", likelihood: 30, check: "It runs on gas. A light blinks, an error code shows, or it quit after a storm." },
    { cause: "Tank used up, or slower in winter", likelihood: 25, check: "Showers start hot and go cold. Hot water is back an hour or two later." },
    { cause: "Leaking tank, or a hot tap left running", likelihood: 10, check: "There is a puddle by the tank, or a hot tap somewhere is dripping or open." }
  ],
  steps: [
    { title: "Smell gas? Get out first", detail: "If you smell rotten eggs, or a carbon monoxide alarm is sounding, take everyone outside now. Do not touch a switch on the way. Call 911 from outside. No smell and no alarm? Carry on." },
    { title: "Look for a puddle", detail: "Tank leaking? Stay out of the water, which may scald or shock you. If you can reach with dry feet, gently close the valve on the cold pipe above it (clockwise, or lever crosswise). Turn off its breaker or gas valve. Then call." },
    { title: "Try a few hot taps", detail: "If only one tap runs cold, the trouble is that tap. If everyone just showered, wait an hour or two. In winter the water comes in colder, so the tank takes longer to catch up. Gas stove or furnace out too? Call the gas company." },
    { title: "Clear snow from the vent", detail: "Do not climb on the roof or hit the pipe. Find the heater's vent, often a plastic pipe through an outside wall, and brush the snow away gently with a soft broom. Wait 10 minutes. Some heaters restart by themselves." },
    { title: "Check the plug and breaker", detail: "Dry hands, dry floor. Many gas heaters have a cord too: is it plugged in? Electrical panel hot, buzzing or smells burnt: get out, call 911. If not, open only its hinged door. If the heater's breaker has tripped, push it fully off, then on, once. If it trips again, leave it off." },
    { title: "Take photos, change nothing", detail: "Take a picture of any error code or blinking light, the dial and the label. If the dial says Pilot, Off or Vacation, leave it and tell the technician. Do not turn the heat up." },
    { title: "Rented? Call that company", detail: "Many Ontario tanks are rented. Look for a company sticker on the tank or a rental charge on a bill. If you find one, call that company, and let nobody else work on it. Repairs are usually covered." },
    { title: "Own it? Call the right trade", detail: "Gas: a heating contractor registered with TSSA, Ontario's fuel safety regulator. Electric: a licensed electrical contractor or a plumber. Enbridge Gas does not repair water heaters. Tell them the code and what you have checked." }
  ],
  tools: ["Flashlight", "Soft broom or car brush", "Phone, for photos of the label and the code"],
  materials: [],
  call_pro_if: [
    "The breaker trips again, or you smell burning.",
    "The tank or a pipe on it is leaking.",
    "It shows an error code, has no flame, or carries a warning tag.",
    "There is still no hot water two hours after these checks.",
    "Hot water runs out much sooner than it used to, day after day."
  ],
  who_to_call: "heating company",
  prevent: "Clear the outside vent after every big snowfall, and book the yearly check your heater's manual asks for.",
  sources: [
    { title: "Smell gas? What to do (Enbridge Gas)", url: "https://www.enbridgegas.com/smellgas" },
    { title: "Keep vents and gas meters free of snow and ice (TSSA)", url: "https://www.tssa.org/tssa-urges-ontarians-keep-gas-meters-and-fuel-burning-appliance-vents-free-snow-and-ice-0" },
    { title: "Heating water with gas: rentals, repairs and leaks (Enbridge Gas)", url: "https://www.enbridgegas.com/ontario/using-natural-gas/heating-water-with-gas" },
    { title: "Water temperature and burns or scalds (Government of Canada)", url: "https://www.canada.ca/en/public-health/services/water-temperature-burns-scalds.html" }
  ]
},
{
  id: "sump-pump",
  name: "Sump pump is acting up",
  group: "Water and drains",
  words: ["sump pump not working", "sump pump won't turn on", "sump pump keeps running", "sump pump runs all the time", "sump pump won't shut off", "sump pump humming", "sump pump noise", "sump pump alarm", "pump not pumping", "sump pit full", "pit overflowing", "hole in basement floor", "pump in basement floor", "water in basement", "basement flooding", "float switch", "frozen sump pipe", "discharge pipe frozen", "sub pump", "some pump", "sump pumb"],
  title: "Get the sump pump working",
  summary: "The sump pump sits in a pit in the basement floor and pushes ground water outside. Most trouble is a stuck float, the part that rises with the water and turns it on, lost power, or an outside pipe blocked with ice.",
  verdict: "diy_with_care",
  difficulty: "Medium",
  time: "30 to 60 min",
  diy_cost: "$0 to $400",
  pro_cost: "$250 to $1,800",
  facts: ["power", "plumber"],
  safety: [
    "Do not step into a wet basement if water is near outlets, cords, the furnace or the electrical panel. It can kill you. Call your electricity company to cut the power first.",
    "An open pit can drown a small child. Keep your child upstairs with another adult, and fasten the lid whenever you leave, even for a minute.",
    "Unplug the pump before you touch it, lift it or put a hand in the pit. Stand on a dry spot in rubber-soled shoes. Never run it on an extension cord.",
    "Does a basement toilet or shower drain into the pit, or does it smell of sewage? That is a sewage pit. Leave the lid on and call a plumber.",
    "A pump that has been running is hot, with hot oil inside. Unplug it, let it cool, and never lift it by its cord. One maker says to wait two and a half hours."
  ],
  causes: [
    { cause: "Float stuck, or its switch worn out", likelihood: 40, check: "The pump starts when you lift the float, or keeps running when the pit is empty." },
    { cause: "No power", likelihood: 25, check: "There is no hum at all, and a lamp plugged into the same outlet stays dark." },
    { cause: "Outside pipe or one-way valve blocked, often by ice", likelihood: 20, check: "The pump runs, but the level stays the same and no water comes out outside." },
    { cause: "Worn-out pump, or more water than it can handle", likelihood: 15, check: "It hums or rattles and moves little water, or the pit refills within minutes." }
  ],
  steps: [
    { title: "Look from the stairs first", detail: "Is there water on the floor near outlets, cords or the electrical panel? Stay out. Call your electricity company to cut the power, then a plumber. Dry floor? Leave your child upstairs with another adult. Sewage smell from the pit? Leave the lid on." },
    { title: "Check the power", detail: "With dry hands, on a dry floor, push the plug in firmly. Press the reset button on the outlet, if it has one. Look for a tripped breaker in the panel and reset it once. If it trips again, leave it off." },
    { title: "Free the float", detail: "The float is the plastic ball or block that rises with the water. Lift it with a dry wooden broom handle, not your hand. If the pump starts, the float was stuck. Unplug the pump, then move whatever it caught on." },
    { title: "Test the pump without its switch", detail: "Two plugs stacked together? One belongs to the float. Pull both out and plug the pump straight into the wall. If it runs, only the switch is bad. Unplug it after a few minutes, or sooner if the pit empties." },
    { title: "Check the pipe outside", detail: "Clear snow off its end. Ice inside? Unplug the pump before it burns out, and watch the pit. Take off a frozen hose for the winter. Melt ice in the pipe with warm water, never a flame or hair dryer. Plug the pump back in." },
    { title: "Runs nonstop? Watch the water", detail: "Pit empty but it still runs? Unplug it and free the float. Pump running but the level will not drop? The pipe or the one-way valve is blocked, or too much water is coming in. Call a plumber." },
    { title: "Clean the pump", detail: "Unplug it and let it cool. Loosen the clamp on its pipe, and expect some water. Lift it by the handle, never the cord. Rinse the bottom screen and scoop out gravel. Set it back flat, float clear of the walls. Tighten the clamp." },
    { title: "Test it with a bucket", detail: "Plug it in and pour a bucket of water into the pit. The pump should start, empty the pit and stop by itself. Check that water comes out outside, at least 2 m from the house. Fasten the lid." },
    { title: "No working pump? Buy time", detail: "Unplug it. Bail the pit with a bucket and empty it outside, well away from the house. Lift boxes and rugs off the floor. Fasten the lid each time you leave, and call a plumber." }
  ],
  tools: ["Flashlight", "Dry wooden broom handle", "Bucket", "Rubber gloves and rubber-soled shoes", "Screwdriver, for the pipe clamp"],
  materials: [
    { item: "Plug-in float switch", cost: "$30 to $70" },
    { item: "New sump pump, if yours is dead", cost: "$150 to $350" },
    { item: "Water alarm", cost: "$15 to $25" }
  ],
  call_pro_if: [
    "Water has reached outlets, cords or the panel. Call your electricity company first, then a plumber.",
    "The pump hums without pumping, trips the breaker or smells burnt.",
    "The water keeps rising while the pump runs.",
    "The outside pipe is frozen and you cannot clear it.",
    "You need a new pump or a battery backup and have never fitted one."
  ],
  who_to_call: "plumber",
  prevent: "Test it with a bucket of water every spring and fall, and keep the end of the outside pipe clear of snow.",
  sources: [
    { title: "Flood safety (Electrical Safety Authority)", url: "https://esasafe.com/safety/storm-safety/flood-safety/" },
    { title: "Sump pump troubleshooting (Pentair, pump maker)", url: "https://www.pentair.com/en-us/education-support/water-education-center/flood-awareness-and-prevention/sump-pump-troubleshooting/troubleshooting-faq.html" },
    { title: "Pump owner's manual (Zoeller, pump maker)", url: "https://zoellerpumps.com/wp-content/uploads/sites/3/2024/10/fm0937.pdf" },
    { title: "Sump pump hoses in winter (City of Winnipeg)", url: "https://legacy.winnipeg.ca/waterandwaste/drainageFlooding/lotGrading/sumpPumpDischargeViolationQA.stm" }
  ]
},
{
  id: "ceiling-stain",
  name: "Ceiling is stained or sagging",
  group: "Walls, doors and floors",
  words: ["ceiling stain", "brown stain on ceiling", "yellow stain ceiling", "water stain", "ceiling ring", "wet ceiling", "damp patch ceiling", "ceiling leaking", "ceiling dripping", "water dripping from ceiling", "water coming through light", "ceiling sagging", "ceiling bulging", "bubble in ceiling", "paint bubbling ceiling", "ceiling falling", "drywall wet", "roof leak", "leak from upstairs bathroom", "ice dam", "cieling stain", "celing leak"],
  title: "Brown stain or sagging ceiling",
  summary: "Water is getting in from above, most often from a bathroom, a pipe or the roof. A sagging patch is holding water and can drop without warning. Clear the room first, stop the water, then find where it comes from.",
  verdict: "call_pro",
  difficulty: "Pro job",
  time: "10 min to make safe",
  diy_cost: "$0 to $95",
  pro_cost: "$300 to $2,500",
  facts: ["water", "plumber", "insurance"],
  safety: [
    "Keep everyone out from under a sag or a drip. Wet drywall is very heavy and can fall all at once. Do not poke it to let the water out.",
    "Water can make a light or switch deadly. Do not touch any in that room. Turn off its breaker only if you can reach the panel on dry floor.",
    "Leave a wet light, fan or outlet off until a licensed electrical contractor has checked it, even if it looks dry. Replace a smoke alarm that got wet.",
    "House built before 1991? Do not scrape, sand, drill or cut the ceiling. Old ceilings can contain asbestos, which can cause cancer, and old paint can contain lead, which harms young children most.",
    "Do not climb on a snowy roof or chip at the ice. A fall, or falling ice, can kill."
  ],
  causes: [
    { cause: "Bathroom, pipe or appliance above", likelihood: 55, check: "There is a bathroom, kitchen or laundry above, and it gets wetter when that room is used." },
    { cause: "Roof leak, or an ice dam (a ridge of ice at the roof edge)", likelihood: 20, check: "The attic is above, big icicles hang at the roof edge, and it drips on mild days." },
    { cause: "Frost melting in the attic, or a fan that blows into it", likelihood: 15, check: "The attic is above, and spots show up when it warms after a long cold spell." },
    { cause: "Old leak that has dried", likelihood: 10, check: "It feels dry, and it has not grown past a pencil line in weeks." }
  ],
  steps: [
    { title: "Clear the room now", detail: "Take your child and everyone else out. Do not stand under the patch or poke it, because a sagging ceiling can drop all at once. Look from the doorway, then close the door. Only a flat, dry, old stain? Skip to step 8." },
    { title: "Leave lights and switches alone", detail: "Water may have reached the wires, so use a flashlight. Sparks, smoke or buzzing? Get everyone out and call 911. If the floor at the electrical panel is dry and the leak is nowhere near it, turn off that room's breaker. If not, leave it." },
    { title: "Stop the water", detail: "Stop all showers, flushing, laundry and the dishwasher. Still dripping? Close the main water valve, usually in the basement where the pipe comes in. Never force it. Turn a round handle clockwise, or a lever until it sits across the pipe." },
    { title: "Catch drips only if it is safe", detail: "If it sags or bulges at all, or water is near a light, fan or outlet, leave everything and stay out. If the ceiling is flat and firm, slide a bucket under the drip and pull rugs and furniture away. Empty the bucket often, and keep your child away from it." },
    { title: "Take photos from the doorway", detail: "Take pictures of the ceiling, the floor and anything wet, and write down the time. Call your insurance company soon, before any repairs start. They will want the photos." },
    { title: "Work out what is above", detail: "A bathroom, kitchen or laundry above points to a pipe or a worn seal. An attic above points to the roof or melting frost. Look from the ground for big icicles. Do not climb up." },
    { title: "Call the right trade", detail: "Bathroom or pipe above: a plumber, and say it is leaking now. Attic or roof above: a roofer, or a roof snow removal company for ice. Wet light or outlet: a licensed electrical contractor." },
    { title: "Small, dry, old stain? Watch it", detail: "Only if it is flat and hard. From a steady stool, draw a dated pencil line around it. Check it after showers, storms and thaws. Never sand it in a house built before 1991. Dry for a month? Cover it with stain-blocking primer, then paint." }
  ],
  tools: ["Flashlight", "Bucket or bin", "Towels", "Phone, for photos", "Pencil"],
  materials: [
    { item: "Stain-blocking primer, only for an old dry stain", cost: "$15 to $35" },
    { item: "Ceiling paint", cost: "$25 to $60" }
  ],
  call_pro_if: [
    "The ceiling sags, bulges, drips or feels soft.",
    "The stain grows, changes or comes back.",
    "Water is near a light, a fan, an outlet or a smoke alarm.",
    "You cannot tell where the water is coming from.",
    "There is more than about one square metre of mould."
  ],
  who_to_call: "plumber",
  prevent: "Fix a rocking toilet and cracked tub caulk early, and have the attic checked for air leaks if ice builds up along the roof edge.",
  sources: [
    { title: "Repairing your flooded home: sagging ceilings (Red Cross and FEMA)", url: "https://www.kittyhawknc.gov/wp-content/uploads/2018/02/Red_Cross_-_Repairing_Your_Flooded_Home.pdf" },
    { title: "Electrical equipment exposed to water (Electrical Safety Authority)", url: "https://esasafe.com/assets/files/esasafe/pdf/Electrical_Safety_Products/Guidelines/Guideline-for-electrical-installations-exposed-to-water.pdf" },
    { title: "Chemicals and home projects: lead paint and asbestos (Health Canada)", url: "https://www.canada.ca/en/health-canada/services/home-safety/chemical-diy-projects.html" },
    { title: "Attic moisture, ice dams and water through the ceiling (CMHC, archived copy)", url: "https://bac-lac.wayback.archive-it.org/web/20061211031559/http://dsp-psd.pwgsc.gc.ca/Collection/NH18-24-13E.pdf" }
  ]
},
{
  id: "mould-bathroom",
  name: "Black spots in the bathroom",
  group: "Pests and smells",
  words: ["mould", "mold", "black mould", "black mold", "mildew", "black spots on ceiling", "bathroom ceiling spots", "spots on bathroom wall", "mould on ceiling above shower", "mould in shower", "mould on caulk", "mouldy silicone", "dirty caulk", "black stuff around tub", "black grout", "moldy grout", "mouldy bathroom", "musty bathroom", "wet bathroom walls", "bathroom fan not working", "fuzzy spots", "mold in bathrom"],
  title: "Clean bathroom mould and stop it",
  summary: "The spots are mould, and it grows because the room stays damp. A small patch wipes off with soap and water. It comes back unless the room dries out, so test the fan and run it longer. Black caulk has to be replaced.",
  verdict: "diy_with_care",
  difficulty: "Easy to medium",
  time: "1 to 2 hours, plus drying",
  diy_cost: "$5 to $75",
  pro_cost: "$500 to $3,000",
  safety: [
    "Never mix bleach with vinegar, ammonia or other cleaners. It makes a toxic gas. You do not need bleach here: soap and water works on small patches.",
    "Keep children, anyone pregnant, older people and anyone with asthma out of the room, and the room beside it, until it is clean and dry.",
    "Turn the fan off at its breaker before you take the cover down. Stand on a steady step stool, never on the edge of the tub.",
    "Wear a well-fitting N95 mask, rubber gloves and safety goggles with no air holes.",
    "House built before 1991? Do not sand, scrape or cut the ceiling or walls. Old drywall and plaster can contain asbestos, and old paint can contain lead, which harms young children most."
  ],
  causes: [
    { cause: "Fan too weak, too dirty or not used long enough", likelihood: 60, check: "One square of toilet paper will not stay up against the running fan." },
    { cause: "Old caulk or grout holding water", likelihood: 20, check: "The spots follow the edge of the tub, shower or sink." },
    { cause: "Hidden leak", likelihood: 10, check: "The spot is soft, wet or brown, or it grows when nobody has showered." },
    { cause: "Cold ceiling or wall with thin insulation", likelihood: 10, check: "The spots sit in the corners or along an outside wall, mostly in winter." }
  ],
  steps: [
    { title: "Measure it first", detail: "Add up the patches. If they cover more than about one square metre, the size of a big bath towel, or the ceiling feels soft or wet, stop. Do not scrub. Close the door and call a pro." },
    { title: "Clear the room and gear up", detail: "Send your child to the far end of the house with another adult. Take out towels, bath toys and toothbrushes. Close the door. Put on the mask, the goggles and the gloves." },
    { title: "Wipe with soap and water", detail: "Mix unscented dish soap into warm water. Do not add bleach. Stand on a steady step stool, never the tub edge. Wipe the spots with a damp cloth, turning it often. Do not soak the drywall. Wipe again with clean water." },
    { title: "Dry it right away", detail: "Dry the surface with a clean towel and leave the fan on until the room is dry. Seal used cloths in a garbage bag. Mould under the paint? That drywall must be replaced. House built before 1991? Do not cut it. Call a pro." },
    { title: "Scrub the grout", detail: "Grout is the hard line between tiles. Scrub it with an old toothbrush and the same soapy water, then rinse and dry. Throw the toothbrush out so nobody uses it." },
    { title: "Replace black caulk", detail: "Caulk is the rubbery strip along the tub. Black inside it does not wash out. Cut it out, let the gap dry fully, and run a thin line of bathroom silicone. Keep it dry as long as the tube says, often 24 to 48 hours." },
    { title: "Test the fan", detail: "Turn it on and hold up one square of toilet paper. The fan should hold it there. If it falls, turn off the fan's breaker, pull the cover down, and wash and vacuum off the dust." },
    { title: "Dry the room every day", detail: "Run the fan during every shower and for 30 minutes after. Wipe down wet walls and leave the door open. A $15 humidity gauge helps: aim for 30 to 50 percent." },
    { title: "Paint last, if at all", detail: "Never paint over mould, because it keeps growing underneath. In a house built before 1991, do not sand first. Wait until the spot has stayed clean and dry for a few weeks, then use a paint made for bathrooms." }
  ],
  tools: ["N95 mask", "Safety goggles with no air holes", "Rubber gloves", "Steady step stool", "Soft cloths and an old toothbrush", "Utility knife or plastic scraper", "Caulking gun", "Vacuum with a narrow tool"],
  materials: [
    { item: "N95 masks", cost: "$5 to $25" },
    { item: "Unscented dish soap", cost: "$3 to $6" },
    { item: "Bathroom silicone", cost: "$8 to $18" },
    { item: "Humidity gauge", cost: "$10 to $25" }
  ],
  call_pro_if: [
    "The mould covers more than about one square metre in total. Ask for a mould clean-up company.",
    "It comes back after you cleaned it and fixed the fan.",
    "The ceiling or wall is soft, wet or stained brown. That points to a leak.",
    "The fan hums but does not spin, or gets hot. Call a licensed electrical contractor.",
    "Someone at home has breathing trouble that eases when they are away. See a doctor too."
  ],
  who_to_call: "handyperson",
  prevent: "Run the fan during every shower and for 30 minutes after, and dry any leak within two days.",
  sources: [
    { title: "Guide to addressing moisture and mould indoors (Health Canada)", url: "https://www.canada.ca/en/health-canada/services/publications/healthy-living/addressing-moisture-mould-your-home.html" },
    { title: "Mould (Halton Region)", url: "https://www.halton.ca/for-residents/environmental-health/indoor-air-quality/mould" },
    { title: "Never mix bleach with other cleaning products (Health Canada)", url: "https://recalls-rappels.canada.ca/en/alert-recall/reduce-your-risk-toxic-gases-never-mix-bleach-other-cleaning-products" },
    { title: "Chemicals and home projects: lead paint and asbestos (Health Canada)", url: "https://www.canada.ca/en/health-canada/services/home-safety/chemical-diy-projects.html" }
  ]
},
{
  id: "musty-basement",
  name: "Basement smells musty",
  group: "Pests and smells",
  words: ["musty basement", "musty smell", "basement smells", "stinky basement", "damp basement", "wet basement", "basement smells like mould", "moldy basement", "mold smell", "mildew smell", "earthy smell", "old smell", "sewer smell in basement", "floor drain smell", "damp walls", "white powder on wall", "basement humidity", "dehumidifier", "clammy", "smells like wet dog", "musky smell", "basment"],
  title: "Dry out a musty basement",
  summary: "A musty smell means something down there is staying damp: the air, the walls, or boxes and carpet. A dried-out floor drain can smell too. Look for water coming in first. Then dry the air to between 30 and 50 percent humidity.",
  verdict: "diy_with_care",
  difficulty: "Easy",
  time: "1 hour, then a week",
  diy_cost: "$10 to $450",
  pro_cost: "$300 to $1,500 for a crack, $8,000 or more for waterproofing",
  safety: [
    "Treat a rotten-egg smell as a gas leak. Get everyone outside, touch no switches, then call 1-866-763-5427 (Enbridge Gas) or 911.",
    "Water on the floor near outlets, cords or the electrical panel: stay out and call your electricity company.",
    "Some dehumidifiers from dozens of brands, sold from 2003 to 2017, were recalled because they can catch fire. Search yours at recalls-rappels.canada.ca, old notices included, before you plug it in.",
    "More than about one square metre of mould, or any sewage: keep your child upstairs and call a pro. Do not clean it yourself.",
    "Plug a dehumidifier straight into the wall, never an extension cord. Keep the cord and the water bucket away from your child."
  ],
  causes: [
    { cause: "Damp, still air", likelihood: 40, check: "A humidity gauge reads over 50 percent, but the walls and floor are dry." },
    { cause: "Water coming through a wall or the floor", likelihood: 30, check: "You see damp patches, peeling paint or white powder on concrete, worse after rain or a thaw." },
    { cause: "Damp boxes, carpet or a small plumbing leak", likelihood: 15, check: "The smell is strongest in one corner, by the laundry, or when you lift the carpet edge." },
    { cause: "Dried-out floor drain", likelihood: 15, check: "It smells like sewage, strongest right at the drain in the floor." }
  ],
  steps: [
    { title: "Rule out gas and flooding first", detail: "Does it smell like rotten eggs? Take everyone outside now, touch no switches, and call the gas company from there. Water on the floor near a cord or outlet? Stay out and call your electricity company. Neither? Carry on." },
    { title: "Refill the floor drain", detail: "Pour a full pitcher of water into the floor drain. It fills the bend that blocks sewer smells. Put the grate back on, so your child cannot get a hand or foot in. Run any sink nobody uses for a minute." },
    { title: "Hunt for water", detail: "With a flashlight, look low on the walls, in corners, at windows and behind boxes. Check around the water heater, the washing machine and the sump pit. Feel the edge of the carpet. Take photos of anything wet." },
    { title: "Tape foil to the wall", detail: "Dry a patch of wall and tape down a square of foil, 30 cm wide, on all sides. Wait 24 hours. Wet behind the foil means water is coming through the wall. Dry behind it means the damp is in the air." },
    { title: "Measure the air", detail: "Leave a humidity gauge down there for a day. One costs about $15. You want 30 to 50 percent. In winter, a high number often means water is getting in, or wet laundry is drying there." },
    { title: "Run a dehumidifier safely", detail: "First look up yours at recalls-rappels.canada.ca, because some older ones can catch fire. Plug it straight into the wall and close the windows. Run its hose to a drain, or empty the bucket every day. Keep the cord and the bucket away from your child." },
    { title: "Clear out what stays damp", detail: "Throw out wet cardboard, and any carpet or underpad that got wet or smells. Keep the rest in lidded plastic bins, off the floor and away from outside walls, so air can move behind them." },
    { title: "Send water away outside", detail: "Make each downspout, the pipe down from the eavestrough, empty about 2 m from the house. Shovel snow away from basement windows and walls, so a thaw does not run in. Do not pile it on a vent." },
    { title: "Check again in a week", detail: "Smell gone and gauge under 50 percent? You are done. If a wall is still wet, call a company that does basement waterproofing. Get two or three quotes before you agree to any digging." }
  ],
  tools: ["Flashlight", "Large pitcher", "Kitchen foil and strong tape", "Rubber gloves", "Humidity gauge"],
  materials: [
    { item: "Humidity gauge", cost: "$10 to $25" },
    { item: "Dehumidifier, a machine that dries the air, if the gauge stays over 50", cost: "$250 to $400" },
    { item: "Lidded plastic bins", cost: "$10 to $20 each" },
    { item: "Downspout extensions", cost: "$10 to $30 each" }
  ],
  call_pro_if: [
    "Water keeps coming through a wall or the floor.",
    "The mould covers more than about one square metre, or it comes back.",
    "The drain still smells after you pour in water, or water comes up from it. Call a plumber.",
    "Sewage has backed up. Keep everyone out.",
    "Someone at home has coughing or wheezing that eases when they are away. See a doctor too."
  ],
  who_to_call: "drain and sewer company",
  prevent: "Keep it between 30 and 50 percent humidity, store things in plastic bins, and pour water in the floor drain every six months.",
  sources: [
    { title: "Smell gas? What to do (Enbridge Gas)", url: "https://www.enbridgegas.com/smellgas" },
    { title: "Guide to addressing moisture and mould indoors (Health Canada)", url: "https://www.canada.ca/en/health-canada/services/publications/healthy-living/addressing-moisture-mould-your-home.html" },
    { title: "Dehumidifier recall, more than 50 brands (Health Canada, 2016)", url: "https://recalls-rappels.canada.ca/en/alert-recall/gd-midea-air-conditioning-equipment-company-recalls-various-brand-dehumidifiers" },
    { title: "Sewer drain blockages and backups: know what to do (City of Toronto)", url: "https://www.toronto.ca/wp-content/uploads/2026/11/9a41-sewer-drain-blockages-backups-know-what-to-do-infographic.pdf" }
  ]
},
{
  id: "outlets-dead",
  name: "Outlet stopped working",
  group: "Power and lights",
  words: ["outlet not working", "dead outlet", "plug not working", "plug stopped working", "wall plug dead", "no power in one room", "power out in part of house", "bathroom outlet dead", "kitchen plugs not working", "outside plug not working", "outlit", "recepticle", "receptacle", "socket", "gfci", "gfi", "reset button", "reset wont stay in", "outlet with buttons", "christmas lights went out", "outlet sparked", "outlet is warm", "outlet buzzing", "half the plugs work"],
  title: "One or more outlets stopped working",
  summary: "Most likely a safety outlet has shut itself off, often in another room, or a breaker has tripped. A safety outlet (GFCI) has small TEST and RESET buttons on its face. Pressing RESET, or resetting the breaker once, usually brings the power back.",
  verdict: "diy_with_care",
  difficulty: "Easy, with care",
  time: "10 to 30 min",
  diy_cost: "$0 to $10",
  pro_cost: "$150 to $350",
  facts: ["power", "electrician"],
  safety: [
    "Smoke, sparks or flames from an outlet or the electrical panel (the metal box of breakers): get everyone out and call 911.",
    "A hot, buzzing, scorched or burnt-smelling outlet can start a fire. Do not use it. Switch off its breaker, or the main one if you are not sure, and call a licensed electrical contractor.",
    "Water near outlets, cords or the panel can carry a shock. Stay out of it and call your electricity company to cut the power.",
    "Open only the panel's hinged door, never the screwed-on metal cover. Parts behind it can kill.",
    "Keep your child away from a dead outlet: the power can come back without warning. Put in a plug-in cover that fits tightly, because a loose one can choke a child."
  ],
  causes: [
    { cause: "A safety outlet has shut itself off", likelihood: 45, check: "Press RESET on every outlet with two small buttons, in every room and outside. The dead outlet comes back on." },
    { cause: "A breaker has tripped", likelihood: 30, check: "In the panel, one switch sits in the middle or out of line with the others. Several outlets or lights are usually dead together." },
    { cause: "Worn outlet or loose wire", likelihood: 15, check: "Only one outlet is dead, plugs fall out of it, or it works on and off. This is electrician work." },
    { cause: "A wall switch controls it", likelihood: 10, check: "Plug in a lamp and flip every switch in the room. The lamp comes on." }
  ],
  steps: [
    { title: "Look, smell and listen first", detail: "Smoke or sparks: get out and call 911. An outlet that is hot, buzzing, brown-marked or smells burnt: do not touch it. Turn off its breaker (its switch in the electrical panel) and call an electrician. Stay out of water near outlets or cords." },
    { title: "Test the outlet with a lamp", detail: "Never test a wet outlet. Use a lamp that works in another room. Try the top half and the bottom half of the outlet. Then flip every wall switch in the room, because a switch may control it." },
    { title: "Unplug everything that went dead", detail: "With dry hands, do this at every dead outlet, and unplug outdoor holiday lights too. A damp or damaged cord may be what cut the power. Put aside anything with a cut cord, a bent plug or a black mark." },
    { title: "Press RESET on every two-button outlet", detail: "Dry your hands first, and do not touch a wet outlet. Check the bathrooms, kitchen, laundry, basement, garage and outside. One two-button outlet can shut off plain outlets in other rooms. Push RESET in firmly until it clicks. Power back? Go to step 6." },
    { title: "Reset the breaker, once only", detail: "Panel hot, buzzing or smells burnt: get out, call 911. Otherwise, dry hands, dry floor, stand to one side and open the hinged door. Push the out-of-line switch fully OFF, then ON. None out of line? Go to step 7." },
    { title: "Plug things back in one by one", detail: "Plug in and switch on one item, then wait a minute before the next. If the power cuts out again, the last item is faulty, or the total is too much. Unplug it, then press RESET or reset the breaker one last time." },
    { title: "Still dead? Leave it off and call", detail: "Switch off the breaker for that outlet and leave it off. Put a snug child cover in the outlet. Call a licensed electrical contractor. In Ontario a homeowner must file with the Electrical Safety Authority before replacing an outlet." }
  ],
  tools: ["Small lamp that works", "Flashlight"],
  materials: [
    { item: "Plug-in child covers for outlets", cost: "$4 to $10" }
  ],
  call_pro_if: [
    "The outlet or its cover is hot, buzzing, scorched, cracked or loose in the wall.",
    "RESET will not stay in, or the breaker trips again, with everything unplugged.",
    "Half the house is out, or the stove and dryer quit too. Call your electricity company first.",
    "The dead outlet runs something you need today, such as the furnace, sump pump, fridge or freezer.",
    "The outlet needs replacing. If the house was wired from the mid-1960s to the late 1970s, say it may have aluminum wire."
  ],
  who_to_call: "electrician",
  prevent: "Press TEST, then RESET, on every safety outlet once a month, and have it replaced if TEST does not cut the power.",
  sources: [
    { title: "Toronto Hydro: What to do during an outage", url: "https://www.torontohydro.com/what-to-do-during-an-outage" },
    { title: "Electrical Safety Authority: Homeowner Electrical Safety Handbook, Inside Your Home", url: "https://esasafe.com/assets/files/esasafe/pdf/Homeowner/ESA_Homeowner-Handbook-INSIDE.pdf" },
    { title: "EPCOR (Edmonton's electricity company): Reset your breaker panel", url: "https://www.epcor.com/ca/en/ab/edmonton/outages/understand/reset-breaker-panel.html" },
    { title: "Electrical Safety Authority: Bulletin 2-3-19, which work must be filed", url: "https://esasafe.com/assets/files/esasafe/pdf/Electrical_Safety_Products/Bulletins/02-03-19.pdf" }
  ]
},
{
  id: "breaker-trips",
  name: "Breaker keeps tripping",
  group: "Power and lights",
  words: ["breaker keeps tripping", "breaker trips", "breaker popped", "braker", "breaker wont stay on", "breaker wont reset", "breaker flipped", "fuse blown", "fuse keeps blowing", "fuse box", "electrical panel", "power goes out in one room", "lost power in kitchen", "power keeps cutting out", "space heater trips breaker", "microwave and kettle", "hair dryer trips breaker", "vacuum trips breaker", "christmas lights trip breaker", "overloaded circuit", "short circuit", "circut breaker", "afci", "buzzing panel"],
  title: "A breaker keeps tripping",
  summary: "A breaker is a safety switch in the electrical panel that cuts the power when something is wrong. Usually too many heavy users, such as a heater and a kettle, share one circuit. Unplug everything, reset it once, then add things back slowly.",
  verdict: "diy_with_care",
  difficulty: "Easy, with care",
  time: "20 to 40 min",
  diy_cost: "$0 to $20",
  pro_cost: "$150 to $450",
  facts: ["power", "electrician"],
  safety: [
    "The panel (the metal box of breakers) is hot or buzzing, smokes, sparks or smells burnt: get everyone out and call 911.",
    "Open only the panel's hinged door, never the screwed-on metal cover. Parts behind it can kill.",
    "Water near the panel, outlets or cords can carry a shock. Stay out of it and call your electricity company to cut the power.",
    "If it trips with nothing plugged in, leave it off. Never hold or tape a breaker on. Wires in the wall can overheat and start a fire.",
    "Plug a space heater straight into the wall, never into an extension cord or power bar. Keep it 1 metre from beds and curtains, and unplug it before you sleep or go out."
  ],
  causes: [
    { cause: "Too many heavy users at once", likelihood: 60, check: "It trips when a heater, kettle, microwave, toaster or hair dryer run together, and holds when you use one at a time." },
    { cause: "One faulty appliance or cord", likelihood: 20, check: "It trips as soon as one certain item is plugged in or switched on." },
    { cause: "Something wet outside or in a bathroom", likelihood: 10, check: "It trips in rain, snow or thaw, or when the outdoor holiday lights are on." },
    { cause: "Bad wiring or a worn-out breaker", likelihood: 10, check: "It trips with everything unplugged, or you notice heat, buzzing or a burnt smell. Electrician only." }
  ],
  steps: [
    { title: "Leave it off and look around", detail: "Check the rooms that lost power. Smoke or sparks: get out and call 911. A hot or scorched outlet: leave the breaker off and call an electrician. Water near outlets: stay out of it and call your electricity company." },
    { title: "Find out what it runs", detail: "Every light and outlet that went dead shares this breaker. Write them down. If the fridge or freezer is one of them, keep its door shut. A closed fridge keeps food cold for about 4 hours." },
    { title: "Unplug everything that went dead", detail: "Dry your hands first. Turn the light switches off too. Check each plug and cord as you go. Black marks, melted plastic, or a pinched or cut cord: do not use that item again. Unplug outdoor holiday lights as well." },
    { title: "Reset the breaker, once only", detail: "Panel hot, buzzing or smells burnt: get out and call 911. Otherwise, with dry hands on a dry floor, open the hinged door and stand to one side. Push the tripped switch fully OFF, then fully ON." },
    { title: "Trips with nothing plugged in? Stop", detail: "Leave it off and call an electrician. The fault is in the wiring, a light or the breaker itself. Some breakers have small lights that show why they tripped. Write down what you see and tell the electrician." },
    { title: "Add things back one at a time", detail: "Turn on the lights. Plug in and switch on one item, wait 2 minutes, then another. If it trips, unplug the last item and reset once more. It is faulty, or the total is too much (step 7). Trips again? Leave it off and call." },
    { title: "Spread out the heavy users", detail: "The usual 15 amp circuit carries about 1,800 watts at most. One space heater uses about 1,500. A kettle, toaster, microwave or hair dryer uses nearly as much. Run one at a time, or move one to a different circuit." }
  ],
  tools: ["Flashlight", "Pen and paper"],
  materials: [
    { item: "Outdoor light string or cord, if yours is damaged", cost: "$10 to $20" }
  ],
  call_pro_if: [
    "It trips with everything unplugged, or keeps tripping after you spread out the heavy users.",
    "An outlet or a switch is hot, buzzing or scorched. If it is the panel, get out and call 911 first.",
    "You have a fuse box and a fuse keeps blowing. A new fuse must have the same amp number, never a higher one.",
    "It runs the furnace, the sump pump or wired-in smoke alarms and will not stay on. In winter, call the same day.",
    "The breaker needs replacing. That work must be filed with the Electrical Safety Authority."
  ],
  who_to_call: "electrician",
  prevent: "Use heaters, kettles, toasters and microwaves on different circuits, and label each breaker with the rooms it runs.",
  sources: [
    { title: "Electrical Safety Authority: Homeowner Electrical Safety Handbook, Inside Your Home", url: "https://esasafe.com/assets/files/esasafe/pdf/Homeowner/ESA_Homeowner-Handbook-INSIDE.pdf" },
    { title: "Toronto Hydro: What to do during an outage", url: "https://www.torontohydro.com/what-to-do-during-an-outage" },
    { title: "Siemens Canada: AFCI and GFCI breaker diagnostic guide", url: "https://assets.new.siemens.com/siemens/assets/api/uuid:d10cec71-f518-4f35-83c4-cd40e8c308ab/afci-gfci-guide-compressed.pdf" },
    { title: "Health Canada: Electrical product safety", url: "https://www.canada.ca/en/health-canada/services/home-safety/electrical-products.html" }
  ]
},
{
  id: "lights-flicker",
  name: "Lights keep flickering",
  group: "Power and lights",
  words: ["lights flickering", "flickering light", "light flickers", "flikering", "lights dim", "lights dimming", "lights pulsing", "lights blinking", "one lamp flickers", "whole house flickers", "led flicker", "led bulb flickers", "dimmer", "dimmer buzzing", "lights dim when furnace starts", "lights dim when fridge starts", "lights too bright", "some lights bright some dim", "brownout", "brown out", "loose bulb", "power surge", "lights go on and off", "partial power"],
  title: "Lights flicker or go dim",
  summary: "One flickering light is usually a loose or worn-out bulb, or an LED bulb that does not suit its dimmer. Flickering in several rooms can mean a loose wire, which can start a fire. That needs an electrician or your electricity company.",
  verdict: "diy_with_care",
  difficulty: "Easy checks",
  time: "10 to 30 min",
  diy_cost: "$0 to $25",
  pro_cost: "$150 to $400",
  facts: ["power", "electrician"],
  safety: [
    "Smoke or sparks from a light, a switch or the electrical panel (the metal box of breakers): get everyone out and call 911.",
    "A wire is down or hanging low outside, which happens in ice storms: stay at least 10 metres back, keep your child inside and call 911.",
    "Some lights too bright while others go dim can mean a loose main wire, with a risk of fire and shock. Turn off the main breaker and call your electricity company.",
    "A light or switch that is hot, buzzing, wet or smells burnt: do not touch it. Turn off its breaker and leave it off until a licensed electrical contractor has looked.",
    "Turn the light off and let the bulb cool before you touch it. Use a steady stepladder, not a chair, with your child well back."
  ],
  causes: [
    { cause: "Bulb is loose or worn out", likelihood: 40, check: "Only one light flickers, and it stops when you tighten the cool bulb or change it." },
    { cause: "LED bulb does not suit the dimmer", likelihood: 25, check: "The light has a dimmer, and it flickers or buzzes most when turned down low." },
    { cause: "Loose wire in the house or at the street", likelihood: 20, check: "Several rooms flicker, or lights get brighter and dimmer for no clear reason. Electrician or electricity company only." },
    { cause: "A big motor starting up", likelihood: 15, check: "One quick dip as the furnace, fridge, dryer or pump starts, then the light is steady again." }
  ],
  steps: [
    { title: "Check for heat, water, smells, buzzing", detail: "Smoke or sparks: get out and call 911. A light or switch that is hot, buzzing, wet or smells burnt: do not touch it. Turn off its breaker, the switch for that room in the electrical panel. Leave it off until an electrician has looked." },
    { title: "Some too bright, others dim? Act now", detail: "Skip this if your lights only flicker. Panel hot, buzzing or burnt-smelling: get out and call 911. Otherwise, with dry hands and a flashlight, turn off the main breaker, the biggest switch in the panel. Call your electricity company now. Your furnace stops too." },
    { title: "Count how many lights do it", detail: "Only one light: go on to step 4. Several lights or rooms: go to step 7. Watch for a few minutes and note when it happens, such as when the furnace or fridge starts." },
    { title: "Tighten the bulb", detail: "Switch the light off, or unplug the lamp, and let the bulb cool fully. Stand on a steady stepladder with your child well back. Turn the bulb to the right until it is snug, not tight. Switch on and look." },
    { title: "Try a new bulb", detail: "Light off, bulb cool, as before. Use no more watts than the label on the lamp or fixture allows. If a good bulb flickers too, the lamp, fixture or switch is at fault. Unplug the lamp, or leave the light off and call an electrician." },
    { title: "On a dimmer? Use the right bulb", detail: "Turn the dimmer up to full. If the flicker stops, the bulb and the dimmer do not suit each other. Buy LED bulbs marked dimmable. If that does not help, have an electrician swap the dimmer for one made for LED bulbs." },
    { title: "Several lights? Ask a neighbour", detail: "If their lights flicker too, the trouble is in the street, so call your electricity company. One quick dip when a furnace or fridge starts is common. Dips that last, or that keep getting worse, are not." },
    { title: "Only your house? Call today", detail: "Flickering in several rooms can mean a loose wire, and a loose wire can start a fire. Call a licensed electrical contractor the same day. Ask your electricity company to check the wire that feeds your house." }
  ],
  tools: ["Steady stepladder", "Flashlight"],
  materials: [
    { item: "LED bulb, marked dimmable if it is on a dimmer", cost: "$4 to $12 each" }
  ],
  call_pro_if: [
    "Some lights get brighter while others go dim. Call the electricity company first.",
    "More than one room flickers and your neighbours' lights are fine.",
    "A light, switch or outlet is hot, buzzing, scorched, wet or smells burnt.",
    "A new bulb still flickers in the same light.",
    "The house was wired from the mid-1960s to the late 1970s, so it may have aluminum wire."
  ],
  who_to_call: "electrician",
  prevent: "Buy bulbs marked dimmable for any light on a dimmer, and never go over the watts on the fixture's label.",
  sources: [
    { title: "Electrical Safety Authority: Homeowner Electrical Safety Handbook, Inside Your Home", url: "https://esasafe.com/assets/files/esasafe/pdf/Homeowner/ESA_Homeowner-Handbook-INSIDE.pdf" },
    { title: "GrandBridge Energy (Ontario): Indoor electrical safety", url: "https://grandbridgeenergy.com/outages-safety/safety-tips/indoor-safety-electrical-safety-grandbridge-energy" },
    { title: "EWEB: Partial power and flickering lights", url: "https://www.eweb.org/outages-and-safety/power-outages/partial-power-and-flickering-lights" },
    { title: "Leviton: How to avoid flickering LED lights", url: "https://leviton.com/support/literature/blogs/how-avoid-flickering-led-lights" }
  ]
},
{
  id: "alarm-chirps",
  name: "Smoke alarm chirping or beeping",
  group: "Power and lights",
  words: ["smoke alarm chirping", "smoke detector beeping", "smoke detecter", "fire alarm beeping", "fire alarm going off", "alarm chirps every minute", "beeping at night", "co2 detector", "beeping noise", "three beeps", "four beeps", "carbon monoxide alarm", "carbon monoxide detector", "carbon monixide", "co alarm", "co detector beeping", "low battery beep", "chirping after new battery", "false alarm", "goes off when cooking", "goes off in the shower", "alarm wont stop", "wired in alarm", "end of life"],
  title: "Smoke or carbon monoxide alarm is beeping",
  summary: "Loud beeps in threes or fours are a real warning: get everyone out and call 911. Four beeps mean carbon monoxide even if they come only once a minute. A single chirp each minute means a weak battery or worn-out alarm, which you can fix.",
  verdict: "diy_with_care",
  difficulty: "Easy",
  time: "10 to 30 min",
  diy_cost: "$5 to $100",
  pro_cost: "$150 to $350",
  call: [
    { label: "3 or 4 loud beeps? Get out, call 911", tel: "911" }
  ],
  safety: [
    "Loud beeps in threes or fours: get everyone out and call 911 from outside. Four beeps mean carbon monoxide even when they come only once a minute, because many alarms slow down after 4 minutes.",
    "Headache, dizziness, nausea, confusion or odd sleepiness can be carbon monoxide, even if the alarm is quiet. You cannot see or smell this gas. Get out and call 911.",
    "Never stop the noise by leaving the battery out or the alarm down. In Ontario it is against the law to disable a smoke or carbon monoxide alarm. Swapping in a fresh battery is fine.",
    "A wired-in alarm runs on house power. Turn off its breaker, its switch in the electrical panel, before you unplug it or clean it.",
    "Put old and new batteries out of your child's reach at once. Use a steady stepladder, not a chair."
  ],
  causes: [
    { cause: "Weak battery", likelihood: 55, check: "One chirp about every minute, often on a cold night. It stops with a fresh battery." },
    { cause: "The alarm is worn out", likelihood: 25, check: "It is past the date on the back, or 10 years old, or still chirps with a fresh battery. Some give 2 or 3 short chirps once a minute." },
    { cause: "Steam, cooking or dust", likelihood: 15, check: "The smoke alarm sounds while you cook or shower, you can see there is no fire, and it stops when the air clears." },
    { cause: "Real smoke or carbon monoxide", likelihood: 5, check: "Loud beeps in threes (smoke) or fours (carbon monoxide). Treat fours as real, even if you feel fine or they come only once a minute." }
  ],
  steps: [
    { title: "Three or four loud beeps? Get out", detail: "Take everyone outside and call 911 from there. Do not go back in until firefighters say it is safe. Not sure which sound it is? Treat it as real. The one exception is a smoke alarm when you plainly see only burnt toast or steam." },
    { title: "Only a chirp? Count, then find it", detail: "Four quick beeps, even once a minute, or a number above 0 on the screen, means carbon monoxide: get out, call 911. Otherwise stand beside each alarm for a minute to find it. Check every floor, the basement and wall outlets, because some plug in." },
    { title: "Take it down and read the date", detail: "Twist the alarm left to free it. If a cable plugs into the back, it is wired in: turn off its breaker before you unplug it. Replace smoke alarms at 10 years, carbon monoxide alarms at the maker's date, and any with no date." },
    { title: "Put in a fresh battery", detail: "Take out the old battery and put it out of reach. Hold the test button 5 seconds to clear the old warning. Fit a new battery of the type printed inside, plus and minus the right way. Sealed alarms cannot be opened: replace those." },
    { title: "Vacuum off the dust", detail: "Run a soft brush over the outside openings only. Do not take the alarm apart or wash it. Dust and small insects inside can make it chirp or sound for no reason." },
    { title: "Put it back and test it", detail: "It is very loud, so have someone take your child to another room first. Turn the breaker back on if you switched one off. Press the test button until it sounds. If it stays silent, it is not protecting you: replace it." },
    { title: "Still chirping? Replace it today", detail: "Look for a CSA, ULC or ETL mark on the new one. Battery alarm: swap it yourself. Wired-in alarm: put a new battery alarm beside it today, then have an electrician replace the wired one." },
    { title: "Quiet a cooking or steam alarm", detail: "Smoke alarms only, never carbon monoxide. Be sure there is no fire, then press the hush button and open a window. Move a battery alarm a little farther from the stove or shower, or buy a photoelectric one, which suits kitchens better." }
  ],
  tools: ["Steady stepladder", "Vacuum with a soft brush"],
  materials: [
    { item: "Battery, usually 9 volt or AA", cost: "$5 to $12" },
    { item: "Battery smoke alarm", cost: "$20 to $45" },
    { item: "Combined smoke and carbon monoxide alarm", cost: "$45 to $100" }
  ],
  call_pro_if: [
    "Loud repeating beeps, or anyone feels sick: 911, from outside.",
    "A wired-in alarm still chirps after a fresh battery, or is past its date: call a licensed electrical contractor.",
    "A carbon monoxide alarm went off: once firefighters clear the house, have a contractor registered with TSSA, Ontario's fuel safety regulator, check every fuel-burning appliance before you use it."
  ],
  who_to_call: "911",
  prevent: "Press every test button once a month, change the batteries once a year, and note the date each alarm must be replaced.",
  sources: [
    { title: "Government of Ontario: Carbon monoxide safety", url: "https://www.ontario.ca/page/carbon-monoxide-safety" },
    { title: "Government of Ontario: Smoke alarm information", url: "https://www.ontario.ca/document/fire-safety-guidebook/smoke-alarm-information" },
    { title: "Windsor Fire and Office of the Fire Marshal: Learn the sounds", url: "https://cdn.windsorfire.com/wp-content/uploads/FPW21-Learn-The-Sounds.pdf" },
    { title: "Kidde Canada: Smoke and carbon monoxide alarm manual, what the sounds mean", url: "https://canada.shopkidde.com/images/uploaded/Product_UG_30CUDR-VCA_0324_Eng.pdf" }
  ]
},
{
  id: "fridge-warm",
  name: "Fridge is not cold",
  group: "Appliances",
  words: ["fridge not cold", "fridge warm", "fridge not cooling", "refrigerator not working", "refrigerator warm", "refridgerator", "frige", "fridge stopped", "milk went bad", "milk is warm", "food spoiling", "is my food safe", "freezer cold but fridge warm", "freezer not freezing", "ice cream soft", "fridge running all the time", "fridge clicking", "fridge making noise", "frost in freezer", "garage fridge", "fridge door wont close", "door seal", "showroom mode", "demo mode"],
  title: "The fridge is not cold enough",
  summary: "Save the food first. Then check the easy causes: a bumped setting, a door open a crack, blocked air vents or dusty coils. If it is still warm 24 hours after that, a part has probably failed.",
  verdict: "diy",
  difficulty: "Easy",
  time: "30 min, then 24 hours",
  diy_cost: "$0 to $40",
  pro_cost: "$150 to $450",
  safety: [
    "Milk, meat, eggs and leftovers above 4 °C for more than 2 hours can make a small child very sick, even if they look and smell fine. Throw them out. Never taste to check.",
    "A hot or scorched plug, or a burning smell: do not touch the plug. Turn off the fridge's breaker, its switch in the electrical panel, and call an electrician.",
    "Medicine kept in the fridge, such as insulin: ask a pharmacist before anyone uses it.",
    "Unplug the fridge before you clean behind or under it. The coil fins are sharp, so wear gloves.",
    "A fridge is heavy and can tip. Move it with two adults and your child in another room. Do not stretch or crush the thin water line behind it."
  ],
  causes: [
    { cause: "Setting bumped, or door not closing", likelihood: 35, check: "The dial is low, the screen shows a demo mode, or food or a dirty seal holds the door open." },
    { cause: "A part has failed", likelihood: 25, check: "It is still warm 24 hours after you try every step here, or the freezer is cold but thick with frost." },
    { cause: "Blocked vents or a big warm load", likelihood: 20, check: "Food is packed against the slots in the back wall, or you just put in a lot of warm food." },
    { cause: "Dusty coils or no room for air", likelihood: 20, check: "It runs all the time, the sides feel hot, and there is thick dust underneath or behind it." }
  ],
  steps: [
    { title: "Save the food and shut the doors", detail: "Move milk, meat, eggs and your child's food into a cooler with ice. Throw out any that has been above 4 °C for more than 2 hours. Not sure how long? Throw it out. Do not store food outside, even in winter." },
    { title: "Check that it has power", detail: "Hot or scorched plug: do not touch it. Turn off the breaker and call an electrician. No light inside? Look for a tripped breaker, then test the outlet with a lamp. Plug the fridge straight into the wall, never into an extension cord." },
    { title: "Check the setting", detail: "Find the dial or screen, inside or on the door. Make sure cooling is switched on and it is not in demo mode, where the lights work but nothing cools. Aim for 4 °C or colder, and -18 °C in the freezer." },
    { title: "Clear the vents and the door", detail: "The vents are small slots in the back wall. Move food a few centimetres away from them. Take out whatever stops the door closing. Wipe the rubber seal around the door with warm soapy water, then dry it." },
    { title: "Check the space around it", detail: "Leave about 2.5 cm (1 inch) of space behind and above it, or what the manual says. Is it in a garage? Many fridges do not cool properly in a room colder than about 13 °C, so bring that food indoors." },
    { title: "Unplug it, then clean the coils", detail: "Many newer fridges do not need this: check the manual. Pull the plug first, using two adults to move it. Wear gloves, because the fins are sharp. Brush and vacuum the coils, the thin tubes behind the bottom grille or at the back." },
    { title: "Plug it in and listen", detail: "You should hear a low hum and feel air moving from a vent inside. Silence, or a click every few minutes with no hum, usually means a failed part. Call for service." },
    { title: "Wait 24 hours, then check", detail: "Stand a fridge thermometer in a glass of water on the middle shelf. Still above 4 °C the next day? Set it one step colder and wait another day. Keep milk and meat in the cooler until the fridge is cold." }
  ],
  tools: ["Fridge thermometer", "Cooler and ice", "Vacuum with a brush", "Work gloves"],
  materials: [
    { item: "Fridge thermometer", cost: "$8 to $12" },
    { item: "Bag of ice", cost: "$3 to $6" },
    { item: "Long brush for coils", cost: "$10 to $20" }
  ],
  call_pro_if: [
    "The plug or cord is hot, or you smell burning.",
    "The fridge and the freezer are both still warm after 24 hours.",
    "The freezer is cold but thick with frost, and the fridge stays warm.",
    "It is silent, or clicks every few minutes and never hums.",
    "You are told the compressor, the motor at the back, has failed. That can cost $600 to $1,200, so price a new fridge first."
  ],
  who_to_call: "appliance repair",
  prevent: "Keep a thermometer in the fridge, keep food clear of the vents, and brush the coils once a year if your manual says to.",
  sources: [
    { title: "Health Canada: Food and drinking water safety in an emergency", url: "https://www.canada.ca/en/health-canada/services/food-drinking-water-safe-emergency.html" },
    { title: "Region of Peel: Food safety during a power outage", url: "https://peelregion.ca/sites/default/files/2024-03/food-safety-power-outage.pdf" },
    { title: "Whirlpool: Refrigerator section not cooling", url: "https://producthelp.whirlpool.com/Refrigeration/Full-Size_Refrigerators/Bottom_Freezer_Refrigerator/Operation/Temperature_Concerns/Refrigerator/Not_Cooling_-_Refrigerator_Section_-_Refrigerator" },
    { title: "GE Appliances: Cleaning refrigerator condenser coils", url: "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16266" }
  ]
},
{
  id: "dishwasher-drain",
  name: "Dishwasher won't drain",
  group: "Appliances",
  words: ["dishwasher wont drain", "dishwasher not draining", "water in bottom of dishwasher", "standing water", "dishwasher full of water", "dirty dishes", "dishes still dirty", "dishes gritty", "greasy dishes", "cloudy glasses", "food left on plates", "dishwasher smells", "dish washer", "dishwaser", "dishwasher filter", "dishwasher stopped", "dishwasher leaking", "suds in dishwasher", "pod not dissolved", "water backing up in sink", "garburator", "garberator", "dishwasher hose", "e24"],
  title: "Dishwasher won't drain or wash well",
  summary: "Usually the filter, a round screen in the floor of the dishwasher, is clogged. That leaves dirty water in the bottom and grit on the dishes. Wash the filter first, then check the drain hose and the garburator under the sink.",
  verdict: "diy",
  difficulty: "Easy but messy",
  time: "20 to 40 min",
  diy_cost: "$0 to $20",
  pro_cost: "$150 to $450",
  safety: [
    "Water on the floor near a cord, an outlet or the dishwasher can carry a shock. Stay out of it and turn off the dishwasher's breaker from a dry spot.",
    "Never put your hand in the garburator, the food grinder in the sink drain, even when it is off.",
    "Dishwasher pods and powder can badly hurt a small child. Lock them up high, and shut the dishwasher door whenever you walk away.",
    "Never put drain cleaner in a dishwasher. It can burn you, and mixed with another cleaner it can make a harmful gas.",
    "Let hot water cool first. Then wear thick gloves, because broken glass and knife tips hide in the bottom."
  ],
  causes: [
    { cause: "Clogged filter", likelihood: 50, check: "Cloudy water, food bits or grease in the bottom, and gritty dishes. The filter is coated when you lift it out." },
    { cause: "Blocked sink drain or garburator", likelihood: 20, check: "The sink drains slowly too, or dishwasher water comes up in the sink." },
    { cause: "Bent or clogged drain hose", likelihood: 15, check: "The ridged hose under the sink is bent, squashed or sagging." },
    { cause: "Failed pump or heater", likelihood: 15, check: "The filter, hose and sink are clear, but it hums or stays silent when it should drain, or the water never gets hot." }
  ],
  steps: [
    { title: "Turn off the power", detail: "Switch off the dishwasher's breaker, its switch in the electrical panel. If there is water on the floor, stay out of it and use a dry path. Keep your child out of the kitchen, and let hot water cool before you reach in." },
    { title: "See if the water is normal", detail: "A cup or two of clean water in the bottom is normal. More, or dirty? Put on thick gloves, because broken glass hides there. Take out the bottom rack, scoop the water out with a cup and soak up the rest with towels." },
    { title: "Wash the filter", detail: "Turn the round filter a quarter turn to the left and lift it out. Slide out the flat screen under it. Older machines may have none. Clean both with a soft brush, dish soap and warm water until the water runs through freely." },
    { title: "Clear the hole under the filter", detail: "Wear thick gloves, because broken glass hides here. Lift out glass, bones, labels and seeds. Put both filters back and turn the round one to the right until it locks. Never run the dishwasher without them." },
    { title: "Clear the sink side", detail: "Never put a hand in the garburator, the food grinder in the sink. Run cold water and turn the grinder on for a minute. If the sink is slow, that drain is blocked. A new grinder may still have a plug inside: ask the installer." },
    { title: "Straighten the drain hose", detail: "Look under the sink for a ridged hose that comes from the dishwasher. Undo any bend. It should loop up high, close to the underside of the counter, before it drops to the drain. Tie it up there. Lock up any cleaners you take out." },
    { title: "Clear the spray arms", detail: "These are the long arms that spin inside. Poke food out of their small holes with a toothpick and rinse them. Load dishes so nothing stops the arms from turning, and scrape plates first." },
    { title: "Run hot water, then test", detail: "With dry hands, turn the breaker on. Run the kitchen tap until it is hot, then start a wash with dishwasher detergent only. Dish soap makes suds that stop it draining. Do not turn up the water heater: hotter water can scald your child." }
  ],
  tools: ["Cup and old towels", "Soft brush or old toothbrush", "Thick rubber gloves", "Flashlight", "Toothpick"],
  materials: [
    { item: "Dish soap, for the filter only", cost: "$3 to $5" },
    { item: "Dishwasher cleaner, if it still smells", cost: "$8 to $15" }
  ],
  call_pro_if: [
    "Dirty water is still in the bottom after you clean the filter and run a full wash.",
    "It hums, grinds or is silent when it should drain.",
    "It leaks onto the floor or trips the breaker. For a leak, also close its small tap under the sink.",
    "The sink backs up as well. That is a blocked drain, so call a plumber."
  ],
  who_to_call: "appliance repair",
  prevent: "Scrape plates before you load them, and rinse the filter once a month.",
  sources: [
    { title: "GE Appliances: Dishwasher not draining", url: "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16240" },
    { title: "Whirlpool: Water remains at the end of the cycle", url: "https://producthelp.whirlpool.com/Dishwashers/Dishwasher/Cycle_Concerns/Not_Draining%2F%2FWater_Remains/Not_Draining_-_Water_Remain_at_End_of_Cycle_-_Dishwasher" },
    { title: "Whirlpool: How to clean the dishwasher filters", url: "https://producthelp.whirlpool.com/Dishwashers/Dishwasher_Cleaning_and_Care/How_to_Clean_the_Dishwasher_Filters" },
    { title: "GE Appliances: Dishwasher not cleaning well", url: "https://products.geappliances.com/appliance/gea-support-search-content?contentId=17452" }
  ]
},
{
  id: "washer-drain",
  name: "Washer won't drain",
  group: "Appliances",
  words: ["washer wont drain", "washing machine not draining", "washing mashine", "washer full of water", "water in drum", "washer wont spin", "clothes soaking wet", "clothes dripping", "washer stuck", "washer door wont open", "door locked with water inside", "washer hums", "washer error code", "drain pump", "washer filter", "coin in washer", "sock stuck in washer", "frozen washer hose", "unbalanced load", "washer banging", "laundry room flooded", "washer leaking", "suds in washer", "washer stopped mid cycle"],
  title: "Washing machine won't drain or spin",
  summary: "Often the load is lopsided or too soapy, so the machine will not spin. If water stays in the drum, look for a bent or frozen hose, or a coin or sock stuck in the pump filter at the bottom front.",
  verdict: "diy_with_care",
  difficulty: "Medium, wet",
  time: "30 to 60 min",
  diy_cost: "$0 to $30",
  pro_cost: "$150 to $450",
  safety: [
    "Water on the floor near the washer, a cord or an outlet can carry a deadly shock. Stay out of it and turn off the washer's breaker from a dry spot.",
    "Water left from a hot wash can burn. Unplug the washer and wait at least an hour before you open the filter, with your child out of the room.",
    "A small child can drown in 2.5 cm of water. Empty trays and buckets right away, and never leave your child alone near them.",
    "Keep the washer door shut whenever you walk away. A small child can climb inside.",
    "Never force a front door open with water behind it, and never pour in boiling water or drain cleaner."
  ],
  causes: [
    { cause: "Lopsided load or too much soap", likelihood: 30, check: "Clothes are soaked but the water is gone, there is foam, or one heavy item is washing alone." },
    { cause: "Clogged pump filter", likelihood: 30, check: "A front loader with water in the drum. Coins, lint or a sock sit behind the small door at the bottom." },
    { cause: "Bent, frozen or blocked hose or drain", likelihood: 25, check: "The ridged hose at the back is squashed, the room is freezing, or water comes back up the wall pipe." },
    { cause: "Failed pump, lid switch or door lock", likelihood: 15, check: "The filter and hose are clear but the pump only hums, or the door or lid never clicks shut." }
  ],
  steps: [
    { title: "Make it safe", detail: "Water on the floor? Stay out of it. From a dry spot, turn off the washer's breaker, its switch in the electrical panel. Close the two taps behind it, or the main water valve if water blocks the way. Keep your child out." },
    { title: "Wait, shut it and try Spin", detail: "With a dry floor and the power on, wait 3 minutes, because washers pause. Push the door or lid until it clicks, choose Spin or Drain and Spin, and press Start. Never force a front door that has water behind it." },
    { title: "Even out the load", detail: "Door locked with water inside? Skip to step 4. Take some clothes out if it is packed. If one heavy item is alone, add a few towels. Spread clothes evenly. Lots of foam? Run a rinse with no soap, then spin." },
    { title: "Check the hose at the back", detail: "Look behind first. Straighten any bend in the ridged hose to the wall pipe. To reach it, unplug the washer, close both taps, and move it with two adults. Do not push the hose farther in or tape it. Plug in, then try Spin." },
    { title: "Frozen? Thaw it slowly", detail: "Only for an empty drum in a freezing room. Hot water scalds, so keep your child out. Warm the room. Pour in a few litres of hot tap water, never boiling. Shut the door, wait 1 to 2 hours, then run Spin." },
    { title: "Cut the power and let it cool", detail: "With dry hands, pull the plug or turn off the breaker. Wait at least an hour if the wash was warm or hot. Put down towels and a shallow tray. Find the small door at the bottom front. No small door? Stop here and call." },
    { title: "Drain it one tray at a time", detail: "Behind the small door, most washers have a thin hose with a plug. Hold it over the tray and pull the plug. Before the tray fills, put the plug back and empty it. Repeat until it stops. No thin hose? Follow the manual or call." },
    { title: "Clean the filter and close it tight", detail: "Wait until the water has stopped. Turn the round cap to the left, slowly, and pull it out. Pick out coins, lint and socks, and rinse it. Turn it back to the right until it stops, or the next wash will flood the floor." },
    { title: "Test it empty", detail: "With dry hands, turn its power back on and open the taps. Run a short rinse and spin with no clothes. Watch the filter for drips. If water rises out of the wall pipe, stop: the house drain is blocked, so call a plumber." }
  ],
  tools: ["Shallow baking tray", "Bucket and old towels", "Flashlight", "Rubber gloves"],
  materials: [
    { item: "Drain hose, if yours is split", cost: "$15 to $30" }
  ],
  call_pro_if: [
    "The filter is clean but the pump only hums, or does nothing.",
    "The wall pipe or a floor drain backs up. Call a plumber.",
    "It trips the breaker or smells burnt.",
    "The filter cap will not turn, or it drips after you tighten it.",
    "It has no filter door and still holds water after you check the hose."
  ],
  who_to_call: "appliance repair",
  prevent: "Empty pockets, wash small socks in a mesh bag, measure the soap, and clean the pump filter every few months.",
  sources: [
    { title: "LG Canada: Washer not draining", url: "https://www.lg.com/ca_en/support/product-support/troubleshoot/help-library/cs-doc-20155425310420-en-LGECI/" },
    { title: "Samsung Canada: Washer water not draining", url: "https://www.samsung.com/ca/support/home-appliances/samsung-washer-water-not-draining/" },
    { title: "Whirlpool: Cleaning the pump filter on a front load washer", url: "https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Cleaning_and_Care/Cleaning_the_Pump_Filter_-_Front_Load_Washer" },
    { title: "Caring for Kids (Canadian Paediatric Society): Water safety", url: "https://caringforkids.cps.ca/handouts/water_safety" }
  ]
},
{
  id: "dryer-not-drying",
  name: "Dryer not drying",
  group: "Appliances",
  words: ["dryer not drying", "clothes still wet", "clothes damp", "dryer takes forever", "dryer takes two cycles", "dryer no heat", "dryer not heating", "dryer blowing cold air", "drier not working", "dryer runs but cold", "dryer too hot", "dryer shuts off early", "burning smell from dryer", "lint", "lint trap", "dryer vent", "dryer vent blocked", "snow on dryer vent", "dryer duct", "gas dryer", "electric dryer", "laundry room humid", "dryer not getting hot", "dryer breaker"],
  title: "Dryer is slow or not heating",
  summary: "Slow drying nearly always means lint is blocking the screen, the duct or the outside vent, and that lint can catch fire. An electric dryer that turns but stays cold may have half of its double breaker switched off.",
  verdict: "diy_with_care",
  difficulty: "Medium",
  time: "30 to 90 min",
  diy_cost: "$0 to $75",
  pro_cost: "$100 to $450",
  facts: ["power"],
  safety: [
    "Smell gas (rotten eggs)? Take everyone out now. Touch no switches and use no phone inside. From somewhere safe, call 911 or Enbridge Gas at 1-866-763-5427.",
    "Smoke or flames: get everyone out and call 911. Burning smell: turn it off at the breaker. If clearing the lint does not cure it, or it smells like hot wires, call for repair.",
    "Gas dryer: never move it or touch its pipe, because a strained pipe can leak. A blocked vent can also let carbon monoxide into the house, so keep a working alarm on every floor.",
    "Electric dryer: turn off its breaker or unplug it, with dry hands, before you move it or touch the duct. It runs on 240 volts, which can kill.",
    "Shut the dryer door whenever you walk away, because a small child can climb in. Never run it while you are asleep or out."
  ],
  causes: [
    { cause: "Lint in the screen, duct or vent", likelihood: 55, check: "Clothes come out hot but damp, the room feels humid, or the outside flap hardly opens while it runs." },
    { cause: "Wrong setting, big load or soaking clothes", likelihood: 20, check: "It is set to Air Dry or low heat, the drum is packed, or clothes drip when you put them in." },
    { cause: "A heating part has failed", likelihood: 15, check: "The drum turns and the breaker is fully on, but it is still cold inside after 5 minutes on high heat." },
    { cause: "Half of the double breaker is off", likelihood: 10, check: "Electric dryers only: the drum turns but there is no heat at all." }
  ],
  steps: [
    { title: "Smell gas or burning? Stop", detail: "Gas smell: take everyone out, touch no switches or phones, and call 911 from outside. Smoke or flames: get out and call 911. Burning smell: turn it off, then its breaker in the electrical panel, and leave it off until the cause is found." },
    { title: "Find out if it is gas", detail: "Shine a flashlight behind it, without moving it. A gas dryer has a metal gas pipe with a small valve. An electric dryer has only a thick cord with a large plug, and the wide air duct. Cannot tell? Treat it as gas." },
    { title: "Clean the lint screen", detail: "Pull out the mesh screen that catches fluff and roll off the lint. Wash it in warm soapy water with a soft brush, because dryer sheets leave a film that blocks air. Dry it fully, then put it back. Never run the dryer without it." },
    { title: "Check the setting and the load", detail: "Choose a heated cycle, not Air Dry. Fill the drum about half to three-quarters full, no more. If clothes drip, spin them again in the washer first." },
    { title: "Clear the vent outside", detail: "Find the flap on the outside wall. Brush off snow and lint with a broom, not a shovel. With the dryer running, the flap should open wide. If it does not, stop the dryer. Gas: leave it off and call. Electric: go to step 7." },
    { title: "Electric, no heat? Reset its breaker once", detail: "Panel hot, buzzing or smells burnt: get out, call 911. The dryer's breaker is two joined switches. With dry hands, stand to one side, push it fully OFF, wait 10 seconds, then ON. Trips again? Leave it off and call." },
    { title: "Electric only: clean the duct", detail: "Breaker off or plug out first. Stacked on a washer? Call. With two adults, ease it out. Loosen the metal band, slip off the wide duct. Vacuum the duct and openings at both ends. Replace plastic or foil duct with 10 cm (4 inch) metal." },
    { title: "Put it back without a kink", detail: "Keep the duct short and straight, and tighten the metal band. Push the dryer back slowly so it does not crush the duct. Then turn its power back on, run it, and check outside that the flap opens." },
    { title: "Test it for heat", detail: "Run it empty on high heat for 5 minutes, then open the door and feel inside. Warm: dry a small load while you are home and awake. Still cold: stop and book a repair." }
  ],
  tools: ["Vacuum with a hose", "Soft brush", "Screwdriver", "Broom", "Flashlight", "Work gloves"],
  materials: [
    { item: "Metal duct, 10 cm (4 inch), rigid or semi-rigid", cost: "$15 to $35" },
    { item: "Two metal clamps", cost: "$5 to $10" },
    { item: "Dryer duct brush", cost: "$15 to $30" }
  ],
  call_pro_if: [
    "It is a gas dryer, and its outside flap will not open, or it is still slow or cold with a clean screen and vent. Stop using it and call a gas contractor registered with TSSA, Ontario's fuel safety regulator.",
    "It is electric and still cold after one breaker reset.",
    "The breaker trips again, or the plug or outlet is hot or scorched. Call a licensed electrical contractor.",
    "The duct is long, runs up through the roof, or you cannot reach all the lint. A vent cleaning costs about $100 to $200."
  ],
  who_to_call: "appliance repair",
  prevent: "Clean the screen every load, keep snow and lint off the outside flap, and clean the whole duct once a year.",
  sources: [
    { title: "Government of Ontario: Dryer fire safety", url: "https://www.ontario.ca/document/fire-safety-guidebook/dryer-fire-safety" },
    { title: "Enbridge Gas Ontario: Safety, what to do if you smell gas", url: "https://www.enbridgegas.com/ontario/safety" },
    { title: "Whirlpool: Dryer is not heating", url: "https://producthelp.whirlpool.com/Laundry/Dryers/Product_Info/Dryer_Product_Assistance/Dryer_is_Not_Heating" },
    { title: "Samsung Canada: Dryer smokes or smells", url: "https://www.samsung.com/ca/support/home-appliances/samsung-dryer-smokes-or-smells/" }
  ]
},
{
  id: "stove-burner",
  name: "Stove burner not working",
  group: "Appliances",
  words: ["stove burner not working", "burner wont light", "burner wont heat", "stove element", "element not working", "coil burner", "glass top stove", "cooktop", "stovetop", "gas burner clicking", "clicking but no flame", "burner keeps clicking", "oven not heating", "oven wont turn on", "oven stopped working", "bake element", "broiler", "ignitor", "igniter", "yellow flame", "smell gas at stove", "stove wont turn on", "control lock", "cracked glass stove"],
  title: "Stove burner or oven won't work",
  summary: "On an electric stove, the coil (the spiral that glows) is often loose or burnt out. On a gas stove, the burner cap is often wet, dirty or crooked. A locked panel or tripped breaker stops both. Check for a gas smell first.",
  verdict: "diy_with_care",
  difficulty: "Easy to medium",
  time: "15 to 45 min",
  diy_cost: "$0 to $60",
  pro_cost: "$150 to $400",
  facts: ["power", "electrician"],
  safety: [
    "Rotten egg smell with the knobs off: get everyone out. Touch no switches and use no phone inside. From somewhere safe, call 911 or Enbridge Gas at 1-866-763-5427.",
    "Never use a gas stove or oven whose lighter is broken, and do not light it with a match instead. Leave it off until it is repaired.",
    "Yellow gas flames can mean carbon monoxide. Turn the stove off and call a gas contractor registered with TSSA, Ontario's fuel safety regulator. If an alarm sounds, get out and call 911.",
    "Turn off the stove's breaker and let it cool before you touch a coil or clean a gas burner. An electric stove runs on 240 volts, which can kill.",
    "Cracked glass top: turn off the breaker and use none of the burners. A spill can soak through and give a shock."
  ],
  causes: [
    { cause: "Electric coil loose or burnt out", likelihood: 30, check: "One coil stays cold or heats in patches. It is still cold when you plug it into another spot of the same size." },
    { cause: "Gas burner cap wet, dirty or crooked", likelihood: 30, check: "It clicks but does not light, or lights on one side only, often after a spill or a cleaning." },
    { cause: "Lock, setting or power", likelihood: 20, check: "Nothing works, the screen is blank, it shows a lock or a delayed start, or the knob was not pushed in." },
    { cause: "Failed switch, lighter or oven element", likelihood: 20, check: "A good coil stays cold in that spot, a gas burner never clicks, or the oven element has a crack or blister." }
  ],
  steps: [
    { title: "Smell gas? Leave first", detail: "Gas smells like rotten eggs. If you smell it with the knobs off, take everyone outside. Do not touch light switches or use a phone inside. Call 911 from outside. No gas smell: go on." },
    { title: "Check the lock and the power", detail: "Screen shows a lock? Hold that button 3 seconds. Cancel any delayed start. Screen blank? Check the electrical panel. Hot, buzzing or smells burnt: get out, call 911. Otherwise turn the stove's breaker off for one minute, then on, once." },
    { title: "Turn it off and let it cool", detail: "Keep your child at least 1 metre back the whole time. Turn every knob off and wait until the top is fully cool. Then turn off the stove's breaker, gas stoves too, because the spark uses house power. Do not pull the stove out." },
    { title: "Electric coil: reseat it, then swap", detail: "Breaker off: lift the coil's edge, pull it straight out, and push it back in firmly. Breaker on: test. Still cold? Breaker off, and try it in another spot of the same size. Cold there too: buy a new coil. Hot there: book a repair." },
    { title: "Glass top: do not open it", detail: "The heaters sit under the glass, so a dead burner needs a repair person. Is the glass cracked? Turn off the breaker and use none of the burners, even the good ones. Do not wipe it with a wet cloth." },
    { title: "Gas burner: clean the parts", detail: "Knobs off, breaker off, everything cool. Lift off the grate, the round cap and the ring under it, and wash off the grease. Clear each small hole in the ring with a pin or paper clip. Do not poke the gas opening in the stovetop." },
    { title: "Dry it and set it flat", detail: "Water stops a burner from lighting, so dry every part fully. Wipe the small spark tip beside the burner with a dry paper towel. Put the ring and the cap back so they sit flat and do not rock. Turn the breaker on." },
    { title: "Light it and check the flame", detail: "With the fan on, turn the knob to Light. No flame in 4 seconds? Turn it off, open a window and wait 5 minutes before one more try. Gas smell lingers? Get out, then call 911. A good flame is blue all the way around." },
    { title: "Oven not heating? Look, then call", detail: "Electric: breaker off, oven cold, look at the lower element, the thick metal loop. A crack, blister or burnt spot means it needs replacing. Gas oven that will not light: turn it off and call. Never use a match." }
  ],
  tools: ["Dish soap and a soft brush", "Pin or paper clip", "Dry paper towels", "Flashlight"],
  materials: [
    { item: "Coil burner made for your stove model", cost: "$20 to $60" }
  ],
  call_pro_if: [
    "You smell gas. Leave first, then call 911 or the gas company.",
    "A clean, dry gas burner or a gas oven will not light, or the flame is yellow. Call a TSSA-registered gas contractor.",
    "The breaker trips, the plug is hot, or you see sparks or smell burning. Leave the breaker off and call a licensed electrical contractor.",
    "The glass top is cracked, or a burner under glass is dead.",
    "A good coil stays cold in that spot, or the oven element is cracked or blistered."
  ],
  who_to_call: "appliance repair",
  prevent: "Wipe up spills once the stove is cool, and dry gas burner parts fully before you set them back flat.",
  sources: [
    { title: "Enbridge Gas Ontario: Safety, what to do if you smell gas", url: "https://www.enbridgegas.com/ontario/safety" },
    { title: "Enbridge Gas Ontario: Appliance safety", url: "https://www.enbridgegas.com/ontario/safety/appliance-safety" },
    { title: "GE Appliances: Coil element not heating", url: "https://products.geappliances.com/appliance/gea-support-search-content?contentId=19175" },
    { title: "GE Appliances: Gas burners slow to light or clicking", url: "https://products.geappliances.com/appliance/gea-support-search-content?contentId=17827" }
  ]
},
{
  id: "wifi-drops",
  name: "Wi-Fi keeps dropping",
  group: "Appliances",
  words: ["wifi slow", "wifi keeps dropping", "wifi not working", "wi fi", "wifi cuts out", "wifi wont connect", "internet slow", "internet down", "no internet", "internet keeps cutting out", "router", "rooter", "modem", "modum", "reset wifi", "buffering", "shows keep loading", "video calls freeze", "weak signal", "dead zone", "wifi upstairs", "wifi in basement", "mesh", "red light on modem"],
  title: "Wi-Fi is slow or keeps dropping",
  summary: "Most trouble clears when you restart the modem and router, the boxes that bring the internet into the house. If only far rooms are slow, the box is too far away. If it is slow right beside the box, call your internet company.",
  verdict: "diy",
  difficulty: "Easy",
  time: "10 to 30 min",
  diy_cost: "$0 to $250",
  pro_cost: "$0 to $100",
  safety: [
    "A home phone that runs through the modem cannot call 911 while the modem is off, or in a power outage with no battery backup. Keep a charged cell phone beside you.",
    "Wi-Fi baby monitors, cameras and alarms go quiet during a restart. Check on your child in person until they are back.",
    "A power adapter that is very hot, buzzing or melted: unplug it, stop using it and ask your internet company for a new one.",
    "A thin fibre (glass) cable carries invisible laser light that can damage eyes. Never unplug it or look into its end, and keep it away from your child.",
    "Keep cords and power adapters out of your child's reach, and never run a cord under a rug."
  ],
  causes: [
    { cause: "Modem or router needs a restart", likelihood: 35, check: "Every device is slow or cut off at once, and it works again after a restart." },
    { cause: "Too far away, or something in the way", likelihood: 35, check: "It works well beside the box and poorly in certain rooms." },
    { cause: "Trouble at the internet company", likelihood: 15, check: "The modem's internet light is off, red or blinking, or the company's website shows an outage." },
    { cause: "An old box, or one bad device", likelihood: 15, check: "One phone or TV has trouble while the rest are fine, or the box is more than about 5 years old." }
  ],
  steps: [
    { title: "See if it is one device", detail: "Try a second phone or tablet in the same room. If only one is slow, turn that one off and on again. If they are all slow, go on." },
    { title: "Check for an outage", detail: "Turn off Wi-Fi on your phone so it uses its own data. Open your internet company's outage page. If there is an outage, there is nothing to fix at home. Wait for them." },
    { title: "Get a cell phone, then unplug", detail: "If your home phone runs through the modem, it cannot call 911 while the modem is off. Keep a charged cell phone with you. Unplug the modem's power, then the router's. Many homes have one box that does both jobs." },
    { title: "Wait 30 seconds, then restart", detail: "Push each cable in, but never bend or unplug a thin fibre (glass) one. Plug in the modem and wait until its lights are steady. Then plug in the router. Do not press the tiny pinhole reset button: it can wipe your settings." },
    { title: "Test right beside the box", detail: "Stand about 2 metres away and play a video. Good here but poor in other rooms: the signal is not reaching, so go to step 6. Poor here too: go to step 8." },
    { title: "Move the box", detail: "Put it near the middle of the house, out in the open and off the floor. Keep it away from thick walls, metal, glass, the microwave and other electronics. Keep its cord out of your child's reach." },
    { title: "Fill in the dead spots", detail: "If you see two Wi-Fi names, try both. The one marked 5G is faster but fades sooner with distance. Still weak? Add a plug-in extender, or a mesh kit, which is two or three small boxes that share the signal." },
    { title: "Still bad beside the box? Call", detail: "Tell your internet company you restarted it and tested beside the box. Ask them to check the line, and to swap a modem more than about 5 years old. Ask if a visit costs anything before you book." }
  ],
  tools: ["Cell phone with its own data"],
  materials: [
    { item: "Network cable, if yours is damaged", cost: "$10 to $20" },
    { item: "Plug-in Wi-Fi extender", cost: "$40 to $100" },
    { item: "Mesh kit", cost: "$120 to $250" }
  ],
  call_pro_if: [
    "It still drops or is slow right beside the box after a restart.",
    "The modem's internet light stays off, red or blinking.",
    "The cable or its wall plate is damaged, loose or wet.",
    "Your company has had a fair chance and it still fails. The CCTS, a free complaints service, is at 1-888-221-1687."
  ],
  who_to_call: "internet company",
  prevent: "Restart the modem and router once a month, and keep them out in the open and off the floor.",
  sources: [
    { title: "Bell: Trouble with my internet connection", url: "https://support.bell.ca/internet/connection-help/i-m-having-trouble-with-my-internet-connection" },
    { title: "Cogeco: How do I check connections for a fibre optic modem?", url: "https://help.cogeco.ca/article/1573" },
    { title: "Bell: Home phone, power outages and 911", url: "https://support.bell.ca/home_phone/phone_line/battery-information" },
    { title: "CCTS: Solving problems with your provider", url: "https://ccts-cprst.ca/solving-problems-with-your-provider" }
  ]
},
{
  id: "small-flies",
  name: "Tiny flies everywhere",
  group: "Pests and smells",
  words: ["fruit flies", "fruit fly", "drain flies", "drain fly", "gnats", "nats", "fungus gnats", "tiny flies", "small flies", "little black flies", "little flies in kitchen", "flies in bathroom", "flies in the sink", "flies coming out of drain", "flies around bananas", "flies around plants", "moth flies", "sewer flies", "fuzzy flies", "bugs in drain", "bugs in green bin", "compost flies", "flies at window in winter", "how to get rid of flies"],
  title: "Small flies in kitchen or bathroom",
  summary: "Small flies keep coming until you remove what they breed in. Fruit flies breed in ripe food and sticky bottles, drain flies in slime inside a drain, and fungus gnats in wet plant soil. Spraying the ones you see does not fix it.",
  verdict: "diy",
  difficulty: "Easy but slow",
  time: "30 min, then 4 weeks",
  diy_cost: "$0 to $50",
  pro_cost: "$150 to $450",
  safety: [
    "Never mix drain cleaners with each other or with bleach. Bleach with ammonia or vinegar makes a harmful gas.",
    "If your child swallows a product or gets it in the eyes, call the poison centre at 1-844-764-7669. Unconscious, not breathing or having a seizure: call 911.",
    "Skip bleach and boiling water, which do not remove the slime the flies breed in, and skip strong drain cleaner. All three can burn you or your child.",
    "Never walk away from an open drain. A small hand, foot or toy fits inside, so put the cover back first. Never put your own hand in a garburator, the sink's food grinder.",
    "You do not need bug spray or a fogger. Keep traps, sticky cards and cleaners up high where your child cannot reach."
  ],
  causes: [
    { cause: "Fruit flies on food, bottles or bins", likelihood: 45, check: "Small and tan, often with red eyes. They hover around fruit, empties, the green bin or a wet mop." },
    { cause: "Drain flies in a slimy drain", likelihood: 25, check: "Dark, fuzzy and moth-shaped, about 3 mm long. They rest on the wall near a sink, tub or floor drain." },
    { cause: "Fungus gnats in wet plant soil", likelihood: 25, check: "Thin, dark and like tiny mosquitoes. They run over the soil of house plants or gather at windows." },
    { cause: "Hidden leak or broken drain pipe", likelihood: 5, check: "They keep coming after 4 weeks of cleaning, or there is a sewer smell or a damp spot." }
  ],
  steps: [
    { title: "Work out which fly it is", detail: "Around fruit, bottles or the green bin: fruit flies, steps 2 and 3. Fuzzy ones on the wall near a drain: drain flies, steps 4 to 6. Around plants or windows: fungus gnats, step 7. You can have more than one kind." },
    { title: "Take away their food", detail: "Put fruit in the fridge. Rinse bottles and cans. Empty and wash the green bin. Hunt for a forgotten potato or onion, a spill under the fridge, and a wet mop or sponge. Keep this up for two weeks." },
    { title: "Set a fruit fly trap up high", detail: "Keep it where your child cannot reach. Put 2 cm of cider vinegar and a drop of dish soap in a jar. Cover it with plastic wrap and poke a tiny hole. It will not catch fungus gnats." },
    { title: "Test each drain for 24 hours", detail: "Wipe cooking oil inside a clear plastic cup. Set it upside down over the dry drain, and shut the room so your child cannot get at it. Flies stuck inside the next day mean they come from that drain." },
    { title: "Scrub the slime out", detail: "If anyone has poured in strong drain cleaner, do not brush: it splashes and burns. Otherwise put on gloves and lift off the drain cover. Push a stiff drain brush down, twist it and pull out the slime. Rinse with warm water. Cover back on." },
    { title: "Use an enzyme drain cleaner", detail: "This kind breaks down leftover slime. Use it on its own, follow the label, and do it at bedtime. Keep the bathroom door shut and lock the bottle away. Pour a pitcher of water down any drain you never use." },
    { title: "Let plant soil dry out", detail: "Water only when the top 2 to 3 cm of soil is dry, and empty the saucer. Stand yellow sticky cards by the pots, out of your child's reach. Expect it to take 3 to 4 weeks." },
    { title: "Keep going for a month", detail: "Eggs already laid will still hatch, so a few flies are normal for a week or more. If there are just as many after 4 weeks, look for a damp spot or a smelly drain and call for help." }
  ],
  tools: ["Stiff drain brush", "Clear plastic cup", "Jar and plastic wrap", "Rubber gloves"],
  materials: [
    { item: "Stiff drain brush", cost: "$5 to $12" },
    { item: "Enzyme drain cleaner", cost: "$12 to $25" },
    { item: "Yellow sticky cards", cost: "$6 to $12" }
  ],
  call_pro_if: [
    "You smell sewage or a drain backs up. Call a plumber right away.",
    "Flies still come from one drain after 4 weeks of scrubbing. The pipe may be cracked, so call a plumber.",
    "There is a damp, soft or mouldy spot where they gather.",
    "You cannot find where they come from."
  ],
  who_to_call: "pest control",
  prevent: "Rinse empties, empty the green bin often, brush drains monthly, and let plant soil dry between waterings.",
  sources: [
    { title: "University of California: Moth or drain flies", url: "https://ipm.ucanr.edu/home-and-landscape/moth-or-drain-flies/" },
    { title: "University of Maryland Extension: Fruit flies", url: "https://extension.umd.edu/resource/fruit-flies" },
    { title: "University of Wisconsin: Fungus gnats on houseplants", url: "https://hort.extension.wisc.edu/articles/fungus-gnats-on-houseplants/" },
    { title: "Health Canada: Household chemical safety", url: "https://www.canada.ca/en/health-canada/services/home-safety/household-chemical-safety.html" }
  ]
},
{
  id: "door-latch",
  name: "Door sticks or won't latch",
  group: "Walls, doors and floors",
  words: ["door won't latch", "door won't close", "door hard to close", "door won't stay shut", "door sticks", "door is stuck", "door jams", "door rubs", "door scrapes", "door drags on floor", "door pops open", "door swings open by itself", "door won't click shut", "latch doesn't line up", "latch not catching", "loose hinge", "sagging door", "crooked door", "strike plate", "bedroom door", "bathroom door", "door handle won't catch", "swollen door", "warped door"],
  title: "Get an inside door closing again",
  summary: "Loose hinge screws let the door sag, so the latch misses its hole or the door rubs the frame. Tightening the hinges often fixes it. If not, one longer screw or a small change to the metal plate on the frame usually does.",
  verdict: "diy_with_care",
  difficulty: "Easy",
  time: "15 to 60 min",
  diy_cost: "$0 to $30",
  pro_cost: "$120 to $250",
  safety: [
    "The door to an attached garage helps keep out fire and car fumes. Do not sand, cut or drill it. If the hinges are tight and it still will not latch, call a handyperson.",
    "A long screw can go through a hidden wire, and then the hinge can give you a shock. Never use one beside a light switch or an outlet.",
    "If your house was built before 1991, the paint may contain lead. Do not sand, scrape or plane the door until the paint has been tested. Lead dust is most dangerous for small children.",
    "Keep your toddler away while you work. A swinging door can crush small fingers, and a sticking door can shut a child in a room.",
    "Count the screws and keep them up high. A small child can choke on one."
  ],
  causes: [
    { cause: "Loose hinge screws, so the door sags", likelihood: 50, check: "Open the door halfway and lift it by the handle. If it moves up and down, or a hinge screw turns easily, this is it." },
    { cause: "The metal plate on the frame is out of line", likelihood: 20, check: "The hinges are tight, but the latch leaves its mark beside the hole in the plate, not in it." },
    { cause: "The door has swollen or warped", likelihood: 20, check: "It is worse in damp summer weather, or you can see a scraped strip along one edge." },
    { cause: "The frame or the house has shifted", likelihood: 10, check: "Several doors stick at once, or there are fresh cracks in the wall above the door corners." }
  ],
  steps: [
    { title: "Keep small fingers clear", detail: "Keep your toddler out of the doorway. Take off any hooks that hang over the door, and clear rugs and toys out of its way. Then wedge the door open so it cannot swing while your hands are at the hinges." },
    { title: "Tighten every hinge screw", detail: "Use a hand screwdriver, not a drill, so you do not strip the holes. Turn each screw to the right, on the door and on the frame. Start with the top hinge. Take the wedge out and try the door." },
    { title: "Fix a screw that keeps spinning", detail: "Take out one screw at a time, so the door stays up. Dip a few wooden toothpicks in wood glue, push them into the hole and snap them off flat. Let the glue dry fully, then put the screw back." },
    { title: "See where the latch hits", detail: "The latch is the springy metal tongue on the edge of the door. The strike plate is the metal plate with a hole on the frame. Rub lipstick on the latch, close the door, and look for the mark on the plate." },
    { title: "Check for wires first", detail: "The next step uses a long screw, which can hit a hidden wire. If a light switch or an outlet is beside that hinge, skip it and call a handyperson. If you see a spark, turn off that breaker and call an electrician." },
    { title: "Pull the door back in line", detail: "If the mark is below the hole, swap a middle screw on the frame side of the top hinge for a 75 mm (3 inch) wood screw. Turn it in slowly until it sits flat. If the mark is above, do the bottom hinge instead." },
    { title: "Adjust the plate on the frame", detail: "If the mark misses the hole by 3 mm (1/8 inch) or less, widen that edge of the hole with a metal file and wipe up the metal dust. If it misses by more, the plate has to move. Call a handyperson for that." },
    { title: "Find where a sticking door rubs", detail: "Close the door on a sheet of paper and slide the paper along the gap. Where it jams, the door is rubbing. Mark that spot on the door with a pencil." },
    { title: "Sand the rubbing spot last", detail: "Stop if this is the door to the garage, or if the house was built before 1991 and the paint is not tested for lead. Otherwise, wear a mask, sand the marked edge a little at a time, and paint the bare wood." }
  ],
  tools: ["Hand screwdriver", "Something to wedge the door open", "Lipstick", "Metal file", "Sandpaper, medium grit", "Dust mask", "Pencil and a sheet of paper"],
  materials: [
    { item: "Wood screws, 75 mm (3 inch), with the same size head as the old ones", cost: "$4 to $8" },
    { item: "Wood glue and wooden toothpicks", cost: "$5 to $9" },
    { item: "Small can of matching paint", cost: "$5 to $12" }
  ],
  call_pro_if: [
    "A small child is stuck alone behind the door and you cannot open it within a few minutes. Call 911.",
    "It is an outside door or the door to the garage, and it still will not close and latch with the hinges tight.",
    "You see a spark, or a breaker trips, while you drive a screw. Leave that breaker off and call an electrician.",
    "The door frame is split, soft or rotten.",
    "Several doors stick at once, or cracks above the doors are growing. The house may be moving."
  ],
  who_to_call: "handyperson",
  prevent: "Tighten the hinge screws once a year, and do not let children swing on the door.",
  sources: [
    { title: "Door Won't Latch? How to Fix It (Bob Vila)", url: "https://www.bobvila.com/articles/door-wont-latch/" },
    { title: "How to Fix Sagging or Sticking Doors (Family Handyman)", url: "https://www.familyhandyman.com/project/fix-sagging-or-sticking-doors/" },
    { title: "Toolbox Talk, April 2026: a door plate screw that hit a hidden wire (Electrical Safety Authority)", url: "https://esasafe.com/assets/files/esasafe/pdf/Contractor/Toolbox-Talks-Apr-2026.pdf" },
    { title: "Chemicals and home projects: lead paint and asbestos (Health Canada)", url: "https://www.canada.ca/en/health-canada/services/home-safety/chemical-diy-projects.html" }
  ]
},
{
  id: "hole-drywall",
  name: "Hole in the wall",
  group: "Walls, doors and floors",
  words: ["hole in wall", "hole in drywall", "hole in the ceiling", "dent in wall", "ding in wall", "door knob hole", "door handle went through wall", "nail holes", "screw holes", "crack in wall", "cracked drywall", "plaster hole", "patch a wall", "drywall patch", "dry wall", "drywal", "gyprock", "spackle", "polyfilla", "drywall mud", "broken wall", "chunk out of wall", "toddler made a hole", "fix wall"],
  title: "Patch a hole or dent in drywall",
  summary: "Something hit the wall, often a door handle. Drywall is chalky board with paper on both sides, so it dents easily. Small dents get wall filler. Holes up to about 15 cm (6 inches) get a stick-on patch and thin coats of filler.",
  verdict: "diy_with_care",
  difficulty: "Easy, but slow",
  time: "1 to 2 hours over 2 days",
  diy_cost: "$10 to $50",
  pro_cost: "$150 to $450",
  safety: [
    "Wires, water pipes and gas pipes run inside walls. Look in with a flashlight first. Never push a knife, saw or screw into a space you cannot see.",
    "If your house was built before 1991, do not cut, sand or scrape the wall until it has been tested. Old drywall and plaster can contain asbestos, and old paint can contain lead.",
    "Keep your toddler out of the room until all the dust is wiped up. Shut the door and wear an N95 mask to sand.",
    "Never leave the knife where a child can reach it, even for a second. Close the blade and put it up high each time."
  ],
  causes: [
    { cause: "A door handle, a toy or furniture hit it", likelihood: 60, check: "The hole or dent is at door handle height, or right where something bumps the wall." },
    { cause: "A screw or wall anchor tore out", likelihood: 20, check: "The hole is small with torn paper around it, where something used to hang." },
    { cause: "Normal shrinking and settling", likelihood: 12, check: "You see a small round bump or a thin crack, and the wall is dry and hard." },
    { cause: "Water has softened the wall", likelihood: 8, check: "The wall is stained, soft, bubbly or damp. Find and stop the leak before you patch." }
  ],
  steps: [
    { title: "Look in, then cover it", detail: "Shine a flashlight in. If you see a cut or bare wire, do not touch it. Turn off that room's breaker in the electrical panel and call an electrician. Then tape cardboard over the hole to keep small fingers out until you fix it." },
    { title: "Check for pipes and damp", detail: "If you can see a wire or a pipe, do not cut or screw near it. If the wall is damp, soft or stained, find and stop the leak before you patch." },
    { title: "Stop if the house is older", detail: "If it was built before 1991, or you do not know, leave the cardboard on. Have the wall tested for asbestos and lead before you make any dust." },
    { title: "Tidy the edges", detail: "Keep your toddler out of the room. Trim off loose paper and crumbs with a utility knife, the kind with a slide-out blade. Press down any raised edge. Then close the knife and put it up high." },
    { title: "Fill dents and small holes", detail: "For a dent, or a hole under 13 mm (1/2 inch) wide, press in spackling, a light wall filler, with a putty knife, a flat scraper. Scrape it level and let it dry. Then skip ahead to sanding." },
    { title: "Put a patch over bigger holes", detail: "Stick on a metal mesh patch that is wider than the hole on every side. A 100 mm (4 inch) square fits a hole up to 75 mm (3 inches). For a bigger hole, use 200 mm (8 inches). Press the edges down firmly." },
    { title: "Cover the patch in thin coats", detail: "Spread a thin coat of joint compound, a smooth wall paste, over the patch and 10 to 15 cm past it. Let it dry fully, often overnight. Add a second thin coat, a little wider, and let that dry too." },
    { title: "Sand lightly, then wipe", detail: "Put your mask on and shut the door first. Rub gently with a fine sanding sponge until you cannot feel an edge. Wipe up all the dust with a damp cloth. Do not sweep it dry." },
    { title: "Prime, then paint", detail: "Brush on primer, a sealing first coat, or the patch will show through. Let it dry, then paint. Stick a bumper on the wall where the handle hits." }
  ],
  tools: ["Flashlight", "Utility knife", "Putty knife, about 15 cm (6 inch)", "Fine sanding sponge", "N95 mask", "Damp cloth", "Small paint brush"],
  materials: [
    { item: "Metal mesh wall patch, 100 mm (4 inch) square, or 200 mm (8 inch) for a bigger hole", cost: "$5 to $15" },
    { item: "Spackling or joint compound, small tub", cost: "$6 to $12" },
    { item: "Primer, small can", cost: "$10 to $18" },
    { item: "Matching paint, sample size", cost: "$8 to $12" }
  ],
  call_pro_if: [
    "The hole is wider than about 15 cm (6 inches), or it is in a ceiling.",
    "The hole is in the wall between the garage and the house. That wall helps keep out car fumes and fire, so it must be closed up properly.",
    "There is a damaged wire or pipe in the hole. Call an electrician or a plumber first.",
    "The wall is wet, soft or mouldy, or cracks keep growing or come back after you patch them.",
    "The house was built before 1991 and the wall has not been tested. Ask for an asbestos testing company."
  ],
  who_to_call: "handyperson",
  prevent: "Put a door stop or a wall bumper behind every door that can hit a wall.",
  sources: [
    { title: "How to Patch Holes in Drywall (This Old House)", url: "https://www.thisoldhouse.com/walls/21016704/how-to-patch-holes-in-drywall" },
    { title: "Health risks of asbestos (Health Canada)", url: "https://www.canada.ca/en/health-canada/services/air-quality/indoor-air-contaminants/health-risks-asbestos.html" },
    { title: "Chemicals and home projects: lead paint and asbestos (Health Canada)", url: "https://www.canada.ca/en/health-canada/services/home-safety/chemical-diy-projects.html" },
    { title: "How to Find a Wall Stud, with a warning about wires and pipes (Bob Vila)", url: "https://www.bobvila.com/articles/how-to-find-a-wall-stud" }
  ]
},
{
  id: "pulled-from-wall",
  name: "Towel bar or shelf fell",
  group: "Walls, doors and floors",
  words: ["towel bar fell", "towel rack came off", "towel bar pulled out", "curtain rod fell", "curtain rod pulled out of wall", "shelf fell", "shelf came off wall", "toilet paper holder loose", "hook fell out", "coat rack fell", "anchor pulled out", "wall plug fell out", "screws came out of wall", "loose screw in wall", "ripped out of drywall", "torn out of wall", "holes in wall", "stud finder", "drywall anchor", "toggle bolt", "toddler pulled it down", "blind fell down", "curtan rod", "towl bar"],
  title: "Rehang a towel bar, rod or shelf",
  summary: "Most likely it was held by small plastic anchors in drywall, and drywall crumbles when something tugs on it. Screw it into a stud, the wood post inside the wall. If there is no stud, use metal toggle anchors in a fresh spot.",
  verdict: "diy_with_care",
  difficulty: "Easy to medium",
  time: "30 to 90 min",
  diy_cost: "$5 to $35",
  pro_cost: "$120 to $250",
  safety: [
    "Wires, water pipes and gas pipes run inside walls. Do not drill directly above, below or beside an outlet, a switch, a tap, a toilet or a stove.",
    "Do not put back a blind or curtain with a cord your child can reach. A cord can strangle a small child quickly and quietly. Choose one without long cords.",
    "If your house was built before 1991, have the wall tested before you drill, cut or sand it. Old drywall and plaster can contain asbestos, and old paint can contain lead.",
    "Never hold a towel bar to get out of the tub. It can break off. Only a real grab bar, screwed into solid wood, is made for that.",
    "Pick up every screw and plastic plug right away. A toddler can choke on them."
  ],
  causes: [
    { cause: "Held only by plastic anchors or bare drywall", likelihood: 65, check: "A plastic plug came out with the screw, or the hole shows white crumbs and no wood." },
    { cause: "Too much weight or tugging", likelihood: 20, check: "It held fine until heavy curtains, wet towels or a child hung on it." },
    { cause: "It was loose for a while", likelihood: 10, check: "It wiggled for weeks, and the hole is now wider than the screw." },
    { cause: "Damp has softened the wall", likelihood: 5, check: "The wall around the hole is soft, stained or bubbly. Find the leak first." }
  ],
  steps: [
    { title: "Take it down and clear up", detail: "Take down anything still hanging by one end. Keep your toddler back while you pick up every screw and plastic plug." },
    { title: "Look into the old holes", detail: "White crumbs mean drywall only. Wood means there is a stud, the wood post inside the wall. If the wall is soft or damp, stop and find the leak. Do not reuse a crumbled hole or the plastic plugs. Move over to solid wall." },
    { title: "Pick a safe spot", detail: "Do not drill directly above, below or beside an outlet, a switch, a tap, a toilet or a stove. If the house was built before 1991, have the wall tested for asbestos first. Never hang a shelf over a crib or a bed." },
    { title: "Find the studs", detail: "Studs are usually 40 cm (16 inches) apart, with one on each side of a window. Slide a stud finder or a strong magnet along the wall and mark each one with a pencil. Some stud finders also warn of live wires." },
    { title: "Best choice: screw into a stud", detail: "Put on safety glasses. Use a 40 mm (1 1/2 inch) wood screw, because a longer one can reach a wire inside the stud. Drill a thin starter hole no deeper than that, then drive the screw in. If it hits empty space, move over." },
    { title: "No stud? Use metal toggles", detail: "A metal toggle is a bar that opens flat behind the wall. Drill the hole size printed on the pack, often 13 mm (1/2 inch), and stop the moment the drill breaks through. Push the toggle in, pull it snug and add the bolt." },
    { title: "Level it and tighten", detail: "Lay a level, or your phone's level, along the top. Tighten the screws until snug, then stop. Too tight crushes the drywall." },
    { title: "Test it before you trust it", detail: "Pull down hard with your hand, harder than a toddler would. If it moves at all, take it down and start again in a new spot." },
    { title: "Patch the old holes", detail: "Press spackling, a light wall filler, into the old holes and let it dry. Sand it lightly and paint. For a bigger hole, follow the steps for a hole in the wall." }
  ],
  tools: ["Drill and bits", "Screwdriver", "Stud finder or strong magnet", "Level, or a phone level", "Pencil", "Safety glasses"],
  materials: [
    { item: "Wood screws, 40 mm (1 1/2 inch)", cost: "$4 to $8" },
    { item: "Metal toggle anchors, small pack", cost: "$6 to $15" },
    { item: "Spackling, small tub", cost: "$6 to $10" }
  ],
  call_pro_if: [
    "You smell gas, like rotten eggs, or hear hissing after drilling. Touch no switches, get everyone out, then call 911 from outside.",
    "You see a spark, or the lights or a breaker go off while you drill. Stop, turn that breaker off, leave it off and call an electrician.",
    "Water comes out of the hole. Shut off the main water valve and call a plumber.",
    "You want a grab bar, a stair rail or anything a person will lean on, or the wall is tile, brick or concrete.",
    "The house was built before 1991 and the wall has not been tested for asbestos. Use an over-the-door hook until it has."
  ],
  who_to_call: "handyperson",
  prevent: "Give your toddler a low hook for towels, and tug-test every bar, rod and shelf twice a year.",
  sources: [
    { title: "How to Find a Wall Stud, with a warning about wires and pipes (Bob Vila)", url: "https://www.bobvila.com/articles/how-to-find-a-wall-stud" },
    { title: "Bulletin 12-19-17: wires kept 32 mm back from the edge of a stud (Electrical Safety Authority)", url: "https://esasafe.com/assets/files/esasafe/pdf/Electrical_Safety_Products/Bulletins/12-19-17.pdf" },
    { title: "Window covering safety (Health Canada)", url: "https://www.canada.ca/en/health-canada/services/home-safety/blind-cord-safety.html" },
    { title: "Health risks of asbestos (Health Canada)", url: "https://www.canada.ca/en/health-canada/services/air-quality/indoor-air-contaminants/health-risks-asbestos.html" }
  ]
},
{
  id: "squeaky-floor",
  name: "Squeaky floor or stair",
  group: "Walls, doors and floors",
  words: ["squeaky floor", "creaky floor", "floor squeaks", "floor creaks", "squeaky stairs", "creaky stairs", "stair squeaks", "noisy step", "noisy floor", "popping floor", "floor cracks when i walk", "loose floorboard", "loose stair", "hardwood squeak", "carpet squeak", "laminate clicking", "squeeky floor", "creeky floor", "squeking", "floor wakes the baby", "subfloor", "joist", "bouncy floor", "step creaks"],
  title: "Quiet a squeaky floor or stair",
  summary: "Wood is rubbing on wood or sliding on a loose nail, and it gets worse as the wood dries out. It is usually annoying, not dangerous. Powder in the joint, or a glued wood wedge from below, often stops it.",
  verdict: "diy_with_care",
  difficulty: "Easy to medium",
  time: "30 min to 2 hours",
  diy_cost: "$5 to $50",
  pro_cost: "$150 to $600",
  safety: [
    "Water pipes, gas pipes, wires and heating tubes can run under a floor. Never drive a screw or a nail down unless you have looked below and know that spot is clear.",
    "A step that tips, cracks or shifts is not just a squeak. Keep everyone off it until it is fixed. A fall on stairs with a child in your arms can be very serious.",
    "If your house was built before 1990, old floor tiles, even under a carpet, can contain asbestos. Do not drill, sand or lift them.",
    "Never put powder, wax or oil on stairs. It makes them slippery.",
    "Use talc-free powder, and keep your toddler out until it is wiped up. Breathing in loose powder can harm the lungs."
  ],
  causes: [
    { cause: "The floor has lifted off a joist, the beam below", likelihood: 45, check: "From the basement, watch while someone walks above. You see a small gap open and close." },
    { cause: "Floor boards rubbing together", likelihood: 25, check: "The noise is right at the joint between two boards." },
    { cause: "A loose tread, the part of a stair you step on", likelihood: 20, check: "One step squeaks at its front or back edge when you shift your weight." },
    { cause: "Damp, rot or a weak beam", likelihood: 10, check: "The floor feels soft, bouncy or sloped, or you see stains underneath." }
  ],
  steps: [
    { title: "Find the exact spot", detail: "Have someone walk slowly while you listen. If there is a basement below, listen and look from there. Mark the spot with tape." },
    { title: "Stop if it feels weak", detail: "If the floor is soft, sagging or stained, or a step moves, keep everyone off it and call a handyperson. If it only squeaks, carry on." },
    { title: "Try powder between bare boards", detail: "Do not do this on stairs. Keep your toddler out and do not breathe the dust. Work a little cornstarch or talc-free baby powder into the joint with a soft brush. Walk on it, then wipe the top completely clean." },
    { title: "From below, close the gap", detail: "Joists are the long beams under the floor. Wear safety glasses. Put wood glue on a shim, a thin wood wedge, and tap it in between the joist and the floor until snug. Do not force it, or you will lift the floor." },
    { title: "Keep off while the glue dries", detail: "Put a chair over the spot upstairs and leave it for 24 hours." },
    { title: "Fix a stair from underneath", detail: "Do this when nobody needs the stairs, and block off both ends. Tap glued shims into the gap between the step and the upright board behind it. Keep everyone off the stairs, not just that step, for as long as the glue bottle says." },
    { title: "Carpet? Use a squeak kit", detail: "Not over a heated floor, old tiles, or where you cannot tell what is below. Wear safety glasses. The kit drives a screw through the carpet into a joist and snaps the top off under the carpet. Pick up every snapped piece." }
  ],
  tools: ["Painter's tape", "Flashlight", "Hammer", "Safety glasses", "Soft brush and cloth", "Drill, for the carpet kit"],
  materials: [
    { item: "Wood shims, small pack", cost: "$3 to $6" },
    { item: "Wood glue", cost: "$5 to $9" },
    { item: "Cornstarch or talc-free baby powder", cost: "$3 to $8" },
    { item: "Squeak repair kit for carpet", cost: "$25 to $45" }
  ],
  call_pro_if: [
    "The floor sags, bounces or feels soft.",
    "You see water stains, rot or insect damage underneath.",
    "A step or a railing is loose or cracked.",
    "The floor is heated, or you cannot tell what runs under it.",
    "The squeak comes back after two tries."
  ],
  who_to_call: "handyperson",
  prevent: "Keep winter humidity steady, near 30 percent, because very dry air shrinks wood and damp air wets the windows.",
  sources: [
    { title: "How to Fix Squeaky Floors (This Old House)", url: "https://www.thisoldhouse.com/flooring/how-to-fix-squeaky-floors" },
    { title: "How to stop wooden floors creaking, with pipe and cable warnings (Homebuilding)", url: "https://www.homebuilding.co.uk/advice/how-to-stop-wooden-floors-creaking" },
    { title: "Health risks of asbestos (Health Canada)", url: "https://www.canada.ca/en/health-canada/services/air-quality/indoor-air-contaminants/health-risks-asbestos.html" },
    { title: "Talc (Health Canada)", url: "https://www.canada.ca/en/health-canada/services/chemicals-product-safety/talc.html" }
  ]
},
{
  id: "drafty-window",
  name: "Cold draft coming in",
  group: "Heating and air",
  words: ["draft", "drafty window", "drafty door", "draught", "cold air coming in", "cold by the window", "wind coming through", "front door draft", "gap under door", "can see daylight around door", "weather stripping", "weatherstripping", "door sweep", "caulking", "window leaks air", "curtain moves in wind", "cold room", "baby's room is cold", "whistling window", "patio door cold", "air leak", "plastic on window", "drafy", "drafts"],
  title: "Stop a cold window or door draft",
  summary: "Cold air is slipping under the door, around the trim, or past worn weatherstripping, the soft strip a door or window presses on. New strips, a door sweep and a little caulk fix most drafts in an afternoon.",
  verdict: "diy",
  difficulty: "Easy",
  time: "30 min to 2 hours",
  diy_cost: "$10 to $80",
  pro_cost: "$100 to $600",
  safety: [
    "Never cover or seal a furnace, water heater or dryer vent, or a fresh air pipe, to stop a draft. A blocked vent can fill the house with deadly carbon monoxide.",
    "Every bedroom needs one window you can open from inside and climb out of in a fire. Never caulk, screw or film that one shut.",
    "The door from the house to an attached garage must shut and latch by itself, to keep out car fumes and fire. Use only stick-on strips on it, and test it after.",
    "If your house was built before 1991, do not sand or scrape old paint, putty or caulk. It may contain lead or asbestos, and the dust is most dangerous for small children.",
    "Put plastic window film only where your toddler cannot reach it, because loose plastic can suffocate a small child. Keep burning incense away from curtains and your child."
  ],
  causes: [
    { cause: "Worn or missing weatherstripping", likelihood: 45, check: "The soft strip is flat, torn or gone, or a sheet of paper slides out easily with the door or window shut on it." },
    { cause: "A gap under the door", likelihood: 25, check: "You see daylight or feel cold air along the bottom of the door." },
    { cause: "Cracks around the trim", likelihood: 20, check: "The cold comes from where the trim, the wood border, meets the wall or the frame." },
    { cause: "The window or door itself is worn out", likelihood: 10, check: "It will not lock tight, the wood is soft, or the glass itself is what feels cold." }
  ],
  steps: [
    { title: "Shut it and lock it", detail: "Close the window fully and lock it. The lock pulls it tight against the strip. If it has a second, outside window that slides, shut that too. This alone can stop a draft." },
    { title: "Stay warm tonight", detail: "Lay a rolled towel against the gap, away from heaters. Move the crib or bed away from the window. Keep a space heater 1 metre from beds, curtains and your toddler. Plug it into the wall, not a power bar. Unplug it before you sleep." },
    { title: "Find the leak", detail: "On a cold, windy day, feel all around the edges with your hand. Or hold two smoking incense sticks there, away from curtains and your child. Where the smoke blows sideways, mark the spot with tape. Put the sticks out in water." },
    { title: "Leave vents alone", detail: "If the cold air comes from a pipe, a grille or a vent, do not block it. The furnace or water heater may need it to work safely. Seal only windows, doors and trim." },
    { title: "Replace the worn strip", detail: "Pull off the old strip and buy one to match. Clean and dry the spot. Warm it with a hair dryer if it is cold, so the glue holds. Press the new strip where the old one was. It must still shut, lock and open." },
    { title: "Add a door sweep", detail: "A sweep is a rubber or brush strip for the bottom of the door. On the door to the garage, use a stick-on one. Otherwise, cut it to width and screw it on so it just touches the floor. The door must swing and latch." },
    { title: "Caulk cracks that never move", detail: "Never caulk a part that opens. Caulk is a soft paste that seals cracks. Run a thin line of paintable indoor caulk where the trim meets the wall. For gaps over 6 mm (1/4 inch), first push in foam backer rod, a soft foam rope." },
    { title: "Add film if it is still cold", detail: "Do not cover any window you may need in a fire, or any your toddler can reach. Tape clear plastic film to the trim and shrink it tight with a hair dryer." }
  ],
  tools: ["Tape measure", "Scissors", "Hacksaw, to cut the sweep", "Screwdriver", "Caulking gun", "Hair dryer"],
  materials: [
    { item: "Weatherstripping, enough for one door", cost: "$8 to $20" },
    { item: "Door sweep, 91 cm (36 inch)", cost: "$10 to $25" },
    { item: "Paintable indoor caulk", cost: "$5 to $12" },
    { item: "Foam backer rod, only for wide gaps", cost: "$5 to $8" },
    { item: "Window film kit", cost: "$12 to $25" }
  ],
  call_pro_if: [
    "A carbon monoxide alarm sounds, or anyone feels sick or dizzy, after you seal things up. Get everyone outside and call 911.",
    "You see soot, or smoke blows back from a gas appliance or a fireplace, after you seal things up. Turn it off and call a heating company.",
    "The window or door frame is soft, rotten or wet. Call a window or siding contractor.",
    "The door or window will not close or lock, even after you adjust it.",
    "Cold air comes from outlets, the attic hatch or whole walls. Ask for a home energy check."
  ],
  who_to_call: "handyperson",
  prevent: "Each fall, check the strips on a windy day and replace any that are flat, hard or torn.",
  sources: [
    { title: "Keeping the Heat In (Government of Canada)", url: "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/keeping-heat.html" },
    { title: "Weatherstripping (Save on Energy, Ontario)", url: "https://saveonenergy.ca/For-Your-Home/Advice-and-Tips/Weatherstripping" },
    { title: "Carbon monoxide safety (Enbridge Gas, Ontario)", url: "https://www.enbridgegas.com/ontario/safety/carbon-monoxide" },
    { title: "Chemicals and home projects: lead paint and asbestos (Health Canada)", url: "https://www.canada.ca/en/health-canada/services/home-safety/chemical-diy-projects.html" }
  ]
},
{
  id: "window-condensation",
  name: "Windows wet or icy inside",
  group: "Heating and air",
  words: ["condensation", "window condensation", "condesation", "water on windows", "wet windows", "ice on inside of window", "frost inside window", "foggy windows", "windows sweating", "sweaty windows", "water on window sill", "wet window sill", "window dripping", "mould on window", "mold on window sill", "black stuff on window", "house too humid", "humidity too high", "humidifier", "fog between glass", "window frozen shut", "moisture on glass", "damp bedroom", "wet curtains"],
  title: "Dry up wet or icy windows",
  summary: "Warm, damp indoor air turns to water, or ice, on cold glass. The windows are usually fine. The air in the house is too damp for the cold outside. Turn the humidifier down, run the fans and let warm air reach the glass.",
  verdict: "diy",
  difficulty: "Easy",
  time: "20 to 40 min",
  diy_cost: "$0 to $40",
  pro_cost: "$150 to $600",
  safety: [
    "If a carbon monoxide alarm sounds, or people have headaches, dizziness or nausea, get everyone outside and call 911. A furnace or water heater leaking fumes also adds damp to the air.",
    "Water dripping onto a baseboard heater or an outlet can give you a shock. Do not touch it. Turn off that breaker if the floor and the panel are dry.",
    "A window frozen shut is no use in a fire. Let warm air thaw it, and make sure every bedroom has one window that opens.",
    "Keep a humidity meter up high. Some run on a button battery, and a swallowed one can badly burn a child inside within 2 hours.",
    "Keep your toddler away from mould while you clean it. Wear gloves and an N95 mask. Use soap and water, not bleach."
  ],
  causes: [
    { cause: "Too much moisture in the air", likelihood: 60, check: "A humidity meter reads over 40 percent on a freezing day, or a humidifier is running." },
    { cause: "Warm air cannot reach the glass", likelihood: 20, check: "It is worst behind closed blinds, curtains or furniture, or in a room with the door shut." },
    { cause: "A fan or air exchanger is not working", likelihood: 12, check: "The bathroom stays foggy long after a shower, or a square of toilet paper will not stick to the running fan." },
    { cause: "The window's own seal has failed", likelihood: 8, check: "The fog is between two panes of glass, and you cannot wipe it off from either side." }
  ],
  steps: [
    { title: "Rule out furnace fumes first", detail: "If a carbon monoxide alarm is sounding, or anyone has a headache, dizziness or nausea, get everyone outside and call 911. If everyone feels fine, carry on." },
    { title: "Wipe up the water", detail: "If water has reached an outlet or an electric heater, do not touch it. Turn off its breaker in the electrical panel. Dry the glass and sill with a towel every day. Let ice melt onto the towel. Chipping it can crack the glass." },
    { title: "Turn the humidifier down", detail: "Look for a dial on or near the furnace, and for small humidifiers in bedrooms. Turn them down, or off for now. In very cold weather, air at 30 percent humidity or less may be needed to keep the glass dry." },
    { title: "Let warm air reach the glass", detail: "Open blinds and curtains, even overnight. Move furniture and toys off the heating vents. Leave inside doors open." },
    { title: "Push the damp air out", detail: "Run the bathroom fan during every bath or shower and for 30 minutes after. Use the range hood when you cook, and put lids on pots. Do not hang wet laundry inside." },
    { title: "Measure the humidity", detail: "Buy a humidity meter. Some run on a button battery, which can badly burn a child who swallows it, so keep it up high. In winter, keep the house under 45 percent. Aim for about 30 percent when it is very cold." },
    { title: "Check the air exchanger", detail: "Some houses have an HRV or ERV, a box with ducts that swaps stale air for fresh. Make sure it is on. Unplug it before you clean its filters. Standing on the ground, clear snow and frost off its hoods outside." },
    { title: "Clean small mould spots", detail: "Keep your toddler out. Wear gloves, safety glasses and an N95 mask. Wipe with dish soap and water, not bleach, then dry it fast. Stop if the mould covers more than about 1 square metre." }
  ],
  tools: ["Old towels", "Rubber gloves", "Safety glasses", "Dish soap"],
  materials: [
    { item: "Humidity meter", cost: "$10 to $25" },
    { item: "N95 masks, small pack", cost: "$5 to $15" }
  ],
  call_pro_if: [
    "Mould covers more than about 1 square metre, or there are more than three patches. Call a mould clean-up company.",
    "Windows stay wet with the humidifier off, the fans on and the meter near 30 percent.",
    "You see soot or scorch marks near the furnace or water heater. Turn it off and call a heating company registered with TSSA, Ontario's fuel safety regulator, today.",
    "The fog is between the two panes. Call a window company, and check your warranty first.",
    "Water has soaked into the wall, or the wood is soft."
  ],
  who_to_call: "heating company",
  prevent: "Turn the humidifier down before each cold snap, and leave the blinds open when you can.",
  sources: [
    { title: "Moisture and Air: fixing moisture problems in housing (CMHC)", url: "https://assets.cmhc-schl.gc.ca/sf/project/archive/publications/61033_w_05_08_2015.pdf" },
    { title: "Addressing moisture and mould in your home (Health Canada)", url: "https://www.canada.ca/en/health-canada/services/publications/healthy-living/addressing-moisture-mould-your-home.html" },
    { title: "Keeping the Heat In: humidity, soot signs and escape windows (Government of Canada)", url: "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/keeping-heat.html" },
    { title: "Carbon monoxide alarms, with wet windows as a warning sign (Calgary Fire Department)", url: "https://www.calgary.ca/csps/fire/safety-tips/fire-safety-equipment/carbon-monoxide-alarms.html" }
  ]
},
{
  id: "ice-dam",
  name: "Roof ice, water coming in",
  group: "Outside and roof",
  words: ["ice dam", "ice damn", "ice damming", "ice on roof", "ice on gutters", "icicles", "huge icicles", "iceicles", "ice in eavestrough", "ice on eaves", "water coming in by window", "water stain on ceiling", "ceiling leaking", "ceiling dripping", "roof leaking in winter", "roof leak", "wet wall", "paint bubbling", "ceiling bulging", "snow on roof", "melting snow leak", "water coming out of light", "ice falling off roof", "leak near outside wall"],
  title: "Ice dam on the roof edge",
  summary: "Heat leaking into the attic melts the snow, and it freezes again at the cold roof edge. Water then backs up under the shingles and leaks inside. Stay off the roof and call a roofer. Look at the wet ceiling from the doorway first: if it sags, or water is near a light, stay out of the room.",
  verdict: "call_pro",
  difficulty: "Pro job",
  time: "15 to 30 min to make safe",
  diy_cost: "$0 to $30",
  pro_cost: "$300 to $2,500",
  facts: ["insurance"],
  safety: [
    "Water and electricity together can kill. Do not touch a wet light, switch, outlet or panel. Stay out of the room if water is running through a light.",
    "Ice falling off a roof can kill. Keep your family out from under the roof edge, and never stand below to knock icicles down.",
    "Do not go on the roof or up a ladder. Do not use an axe, a hammer, salt or a torch on the ice. You can fall, and you will damage the shingles.",
    "A ceiling that sags or bulges can drop without warning. Keep everyone out from under it.",
    "Keep roof rakes and poles at least 3 metres from overhead power lines."
  ],
  causes: [
    { cause: "Warm house air leaking into the attic", likelihood: 50, check: "Snow melts first above the attic hatch, a bathroom fan or pot lights, while the roof edge stays frozen." },
    { cause: "Too little attic insulation", likelihood: 30, check: "Your roof melts bare while the roof of an unheated garage or shed keeps its snow." },
    { cause: "Deep snow, then a thaw and a freeze", likelihood: 12, check: "It started right after a heavy snowfall and a mild day or two." },
    { cause: "A different leak", likelihood: 8, check: "There is no ice above the wet spot, or there is a bathroom above it. Call a plumber instead." }
  ],
  steps: [
    { title: "Keep everyone away from it", detail: "Shut your toddler out of the wet room. Outside, keep everyone out from under the ice and icicles. If they hang over a door, use another door." },
    { title: "Stay clear of wet electrics", detail: "Do not touch a wet light, switch or outlet. If water is near one, turn off that room's breaker in the electrical panel, but only if the panel and the floor around it are dry. If not, stay away and call your electricity company." },
    { title: "Look up before you go in", detail: "If the ceiling sags or bulges, it can fall all at once. Stay out of the room, shut the door and tell the roofer when you call." },
    { title: "Catch the water", detail: "If the ceiling is flat and no light, switch or outlet is wet, put a bucket under the drip and towels around it. Move the crib and the bed. A toddler can drown in very little water, so empty the bucket often and keep the door shut." },
    { title: "Take photos", detail: "Photograph the wet spots, the ceiling and anything damaged. To photograph the roof edge, stay on the ground, well back from the ice." },
    { title: "Call a roofer to remove ice", detail: "Do not chop the ice or knock icicles down. Say if water is coming in now. Ask for steam removal, the price, and proof of insurance and working at heights training. Ontario does not license roofers. No leak? Call before the next thaw." },
    { title: "Call your home insurer today", detail: "Ask what is covered before you throw anything out or start repairs. Keep your receipts." },
    { title: "Start drying once it is safe", detail: "Do not plug anything in where the floor or an outlet is wet. Otherwise mop up, lift wet rugs and run a fan. Mould can start within 48 hours." },
    { title: "Fix the cause after the thaw", detail: "The lasting cure is sealing the air leaks into the attic and adding insulation. Book an insulation contractor. Stay out of the attic if you see loose, pebbly grey-brown or gold insulation. It may contain asbestos." }
  ],
  tools: ["Buckets", "Old towels", "Flashlight", "Phone, for photos"],
  materials: [
    { item: "Plastic sheet to cover furniture", cost: "$5 to $15" }
  ],
  call_pro_if: [
    "Water is coming in, or a stain on the ceiling or wall is growing.",
    "There is a thick ridge of ice along the roof edge, even if nothing leaks yet.",
    "Water is near any light, outlet or the panel. Call a licensed electrician as well.",
    "The ceiling sags or bulges.",
    "Ice or snow blocks a furnace, water heater or dryer vent, and you cannot clear it safely from the ground. Call a heating company as well. If a carbon monoxide alarm sounds, get everyone out and call 911."
  ],
  who_to_call: "roofer",
  prevent: "After a big snowfall, stand well back on the ground and use a long roof rake on the lower roof, and have attic air leaks sealed.",
  sources: [
    { title: "Prevent dangerous ice dams on your roof (Co-operators)", url: "https://www.cooperators.ca/en/resource-centre/stay-safe/ice-dam-prevention" },
    { title: "Attic venting, attic moisture, and ice dams (CMHC, archived)", url: "https://bac-lac.wayback.archive-it.org/web/20061211031559/http://dsp-psd.pwgsc.gc.ca/Collection/NH18-24-13E.pdf" },
    { title: "Electrical hazards posed by flooding (Electrical Safety Authority)", url: "https://esasafe.com/newsroom-2025/electrical-safety-authority-warns-of-electrical-hazards-posed-by-expected-flooding/" },
    { title: "Hiring a roofer (Government of Ontario)", url: "https://www.ontario.ca/page/hiring-roofer" }
  ]
},
{
  id: "garage-door",
  name: "Garage door is stuck",
  group: "Outside and roof",
  words: ["garage door won't open", "garage door won't close", "garage door only opens a bit", "garage door stuck", "garage door frozen", "garage door frozen to ground", "garage door opener not working", "garage remote not working", "garage door goes back up", "garage door light blinking", "opener light flashing", "garage door heavy", "garage door loud bang", "broken garage spring", "garage door crooked", "garage door off track", "garage door half open", "garage door cable", "garage sensor", "garage button not working", "garage dor", "car stuck in garage", "garage door hums", "garage door won't move"],
  title: "Get a stuck garage door moving",
  summary: "In winter the door often freezes to the ground. A weak remote battery or blocked safety sensors, the small boxes near the floor, are also common. Those are easy. If a spring or a cable is broken, stop and call a technician.",
  verdict: "diy_with_care",
  difficulty: "Easy checks only",
  time: "10 to 40 min",
  diy_cost: "$0 to $25",
  pro_cost: "$120 to $600",
  safety: [
    "Never touch or loosen the springs, the cables or the brackets at the bottom corners. They are under huge tension and can injure you badly. Only a trained technician should.",
    "Never pull the red release handle while the door is up, and never go under a door that is moving or stuck partway. If a spring is broken, the door can crash down.",
    "Never run the car in the garage, even with the door open. Deadly carbon monoxide can get into the house.",
    "Keep a hair dryer and its cord out of meltwater, or you can get a deadly shock. Put remote batteries up high at once. A swallowed button battery can badly burn a child inside.",
    "Keep children out of the garage until the door works. Keep everyone's fingers out of the joints between the door panels. They close like scissors."
  ],
  causes: [
    { cause: "Blocked or crooked sensors", likelihood: 30, check: "The door starts down and goes back up, or the opener light flashes. One of the small sensor lights is off or blinking." },
    { cause: "Frozen to the ground", likelihood: 25, check: "It is below zero, the opener strains, and the bottom of the door stays stuck." },
    { cause: "Dead remote, lock button or no power", likelihood: 25, check: "The wall button works but the remote does not, or the opener has no lights at all." },
    { cause: "Broken spring or cable", likelihood: 20, check: "You heard a loud bang, a long metal coil has a gap in it, or the door is crooked or very heavy." }
  ],
  steps: [
    { title: "Look for a broken spring", detail: "Keep children out and touch nothing. The spring is a long coil above the door, or one beside each ceiling track. A gap in a coil, a loose cable or a crooked door means stop. Do not press the button. Call a garage door company." },
    { title: "Try the easy things", detail: "Try the wall button. If only the remote fails, turn off Lock on the wall control and change the battery. Keep both batteries from your child. No lights on the opener? Check the plug, the outlet's reset button and the breaker. Reset once only." },
    { title: "Will not close? Check the sensors", detail: "Make sure nobody presses the button. The sensors are two small boxes facing each other across the doorway, about 15 cm (6 inches) off the floor. Move anything between them. Wipe the lenses with a soft cloth. Turn them until both lights stay on." },
    { title: "Stuck open? Leave the handle alone", detail: "Do not pull the red handle that hangs from the opener while the door is up. The door can crash down. Keep everyone away, lock the door into the house and call a garage door company today." },
    { title: "Frozen shut? Stop the opener", detail: "Do not keep pressing the button. It can wreck the motor and tear the rubber strip along the bottom. Look for ice along the floor, inside and out. Do not put ice melter on a metal door." },
    { title: "Loosen the ice gently", detail: "Stand on a dry spot. Use an outlet with TEST and RESET buttons, which guard against shock. Keep the hair dryer and its cord out of water, and move it along the bottom edge. Or tap gently with a hammer and a block of wood." },
    { title: "Lift it by hand once", detail: "Only do this with the door fully down and nothing broken. Open any side lock. Pull the red handle straight down, then lift the door with two hands. If it is stuck, very heavy or will not stay up, lower it gently and stop." },
    { title: "Hook it up and test it", detail: "Reconnect the opener the way its manual shows, then run it. Lay a 2x4 board flat under the open door and press close. The door must touch the board and go back up. If it does not, unplug the opener and call a technician." },
    { title: "Dry the floor and rubber strip", detail: "Mop up meltwater so it cannot freeze again. Wipe silicone lubricant on the rubber strip along the bottom of the door." }
  ],
  tools: ["Flashlight", "Soft dry cloth", "Hair dryer", "Hammer and a block of wood", "A short 2x4 board, for the test"],
  materials: [
    { item: "Remote battery", cost: "$4 to $8" },
    { item: "Silicone spray lubricant", cost: "$8 to $15" }
  ],
  call_pro_if: [
    "A spring has a gap, or a cable is loose or frayed.",
    "The door is crooked, off its track, or stuck open or partway.",
    "The door feels very heavy, or will not stay up when you lift it.",
    "The opener runs but the door does not move, and it is not frozen or unhooked from the opener.",
    "The door does not go back up when it touches the test board."
  ],
  who_to_call: "garage door company",
  prevent: "Keep snow off the bottom of the door, put silicone on the rubber strip each fall, and test the safety stop every month.",
  sources: [
    { title: "How to Manually Open or Close a Garage Door (Chamberlain)", url: "https://support.chamberlaingroup.com/s/article/How-to-Manually-Open-or-Close-a-Garage-Door" },
    { title: "Why the opener lights flash and the door will not close (Chamberlain)", url: "https://support.chamberlaingroup.com/s/article/Why-do-the-lights-on-my-garage-door-opener-flash-and-my-door-will-not-close-1484145609322" },
    { title: "What to do if a garage door is frozen (Garaga)", url: "https://www.garaga.com/information/faq/garage-door-frozen" },
    { title: "Garage door safety tips (Door and Access Systems Manufacturers Association)", url: "https://www.dasma.com/safety-tips/" }
  ]
},
{
  id: "mice",
  name: "Mice in the house",
  group: "Pests and smells",
  words: ["mice", "mouse", "mouse poop", "mouse droppings", "mouse dropings", "mice droppings", "little black poop", "black rice", "scratching in walls", "scratching at night", "noise in ceiling", "noise in attic", "squeaking in wall", "chewed food bag", "gnaw marks", "rodent", "rats", "saw a mouse", "mouse smell", "mouse nest", "mouse trap", "exterminator", "something in the wall", "tiny black pellets"],
  title: "Get mice out and keep them out",
  summary: "Mice come in for warmth and food, often through gaps as narrow as a pencil. Clean up without raising dust, set covered snap traps along the walls, then block the gaps. Traps alone will not end it if the holes stay open.",
  verdict: "diy_with_care",
  difficulty: "Easy, takes patience",
  time: "1 to 2 hours, then daily checks",
  diy_cost: "$20 to $75",
  pro_cost: "$250 to $650",
  safety: [
    "Do not put out mouse poison with a toddler at home. If a child may have eaten some, call the poison centre at 1-844-764-7669, any hour. Call 911 for collapse, seizure or trouble breathing.",
    "Never sweep or vacuum dry droppings. The dust can carry hantavirus, a rare lung infection that can be deadly. Soak them first.",
    "Never mix bleach with any other cleaner. It can make toxic gas. Keep your toddler out of the room and away from the bottle.",
    "A snap trap can break small fingers. Use covered traps, and put them where your child cannot reach."
  ],
  causes: [
    { cause: "Gaps in the outside of the house", likelihood: 55, check: "Look for gaps wider than 6 mm, about a pencil, around pipes, wires and doors." },
    { cause: "Easy food", likelihood: 25, check: "There are crumbs under the stove, pet food left out overnight, or food bags with chewed corners." },
    { cause: "Good hiding places", likelihood: 12, check: "You find shredded paper or cloth in a quiet corner, or firewood piled against the house." },
    { cause: "It is not mice", likelihood: 8, check: "You hear thumping in the daytime and find no droppings. It may be a squirrel or a raccoon." }
  ],
  steps: [
    { title: "Keep your toddler away from droppings", detail: "Shut the room or block it off. Check the floor, low cupboards and toy bins. Throw out food with chew marks, and put the rest up high." },
    { title: "Get ready to clean safely", detail: "Open the windows and stay out for 30 minutes. Put on rubber gloves and an N95 mask. Mix 1 part bleach with 9 parts water in a spray bottle, and add no other cleaner. Keep it from your toddler, and empty it when you finish." },
    { title: "Soak, then wipe up", detail: "Do not sweep or vacuum. Spray the droppings until wet and wait 10 minutes. Wipe up with paper towels, double-bag them and put them in the outdoor garbage. Wash your gloves, then your hands." },
    { title: "Set covered snap traps", detail: "A trap can break small fingers, so use covered ones where your child cannot reach, such as behind the stove. Put a dab of peanut butter inside. Set them tight along the wall, about one every metre." },
    { title: "Check the traps every day", detail: "Wear gloves. Double-bag a dead mouse and put it in an outdoor bin with a lid. If the bait is not touched, move the trap." },
    { title: "Close the gaps", detail: "Never block a furnace, dryer, gas or fresh air vent. Wear gloves. Push steel wool into gaps wider than a pencil (6 mm) around pipes, and seal over it with caulk. Around wires and cables, use caulk only. Fit a door sweep on outside doors." },
    { title: "Take away their food", detail: "Keep dry food and pet food in metal or glass containers. Clean under the stove and toaster. Lift pet bowls at night." },
    { title: "Watch your health", detail: "If anyone gets a fever, headache and muscle aches in the next 6 weeks, see a doctor right away and say you cleaned up mouse droppings. If someone has trouble breathing, call 911." }
  ],
  tools: ["Rubber gloves", "N95 mask", "Spray bottle", "Paper towels and garbage bags", "Flashlight", "Caulking gun"],
  materials: [
    { item: "Covered snap traps, 4 or more", cost: "$12 to $30" },
    { item: "Bleach, small jug", cost: "$4 to $7" },
    { item: "Steel wool", cost: "$4 to $8" },
    { item: "Caulk", cost: "$5 to $10" },
    { item: "Door sweep, 91 cm (36 inch)", cost: "$10 to $25" }
  ],
  call_pro_if: [
    "Fresh droppings keep showing up after you have sealed the gaps.",
    "You want to use poison. With a toddler at home, leave that to a licensed pest control company.",
    "There are heavy droppings or nests, such as in the attic. Do not clean that up yourself.",
    "You hear thumping or scratching in the daytime. It may be a squirrel or a raccoon, so ask for wildlife removal.",
    "A wire has been chewed. Do not touch it. Turn off that breaker and call an electrician."
  ],
  who_to_call: "pest control",
  prevent: "Each fall, walk around the outside of the house and close every gap wider than a pencil, but never a vent.",
  sources: [
    { title: "Rats and mice (Health Canada)", url: "https://www.canada.ca/en/health-canada/services/pest-control-tips/rats-mice.html" },
    { title: "Prevention of a hantavirus infection (Government of Canada)", url: "https://www.canada.ca/en/public-health/services/diseases/hantaviruses/prevention-hantavirus-infection.html" },
    { title: "Symptoms of a hantavirus infection (Government of Canada)", url: "https://www.canada.ca/en/public-health/services/diseases/hantaviruses/symptoms-hantavirus-infection.html" },
    { title: "Canada's poison centres", url: "https://infopoison.ca/" }
  ]
},
{
  id: "ants",
  name: "Ants in the house",
  group: "Pests and smells",
  words: ["ants", "ant", "tiny ants", "little ants", "small black ants", "big black ants", "large ants", "carpenter ants", "carpentar ants", "flying ants", "ants with wings", "ants in kitchen", "ants on counter", "ants in bathroom", "ants in winter", "sawdust pile", "sawdust by window", "ant trail", "sugar ants", "ant bait", "ant traps", "ant nest", "bugs in kitchen", "exterminator"],
  title: "Get rid of small or large ants",
  summary: "Small ants are after food, and bait stations usually end them. Large black ants may be carpenter ants, which nest in damp wood. If you see big ones indoors in winter, the nest is probably inside your house, so call pest control.",
  verdict: "diy_with_care",
  difficulty: "Easy, but slow",
  time: "30 min, then 2 weeks",
  diy_cost: "$10 to $25",
  pro_cost: "$150 to $800",
  safety: [
    "Ant bait is poison. Use only sealed bait stations, where no child or pet can reach. If a child eats some, call the poison centre at 1-844-764-7669, any hour.",
    "Do not make your own bait from borax or boric acid. Health Canada warns against it, and small children are most at risk.",
    "Buy only products with a PCP number on the label. It means Health Canada has approved them. Follow the label exactly.",
    "Do not drill or cut into a wall to look for a nest. Wires and pipes run inside."
  ],
  causes: [
    { cause: "Small ants that have found food", likelihood: 50, check: "The ants are smaller than a grain of rice and walk in a line to crumbs, sweets or pet food." },
    { cause: "Carpenter ants nesting in damp wood", likelihood: 30, check: "The ants are black or dark brown and at least 6 mm (1/4 inch) long, or you find little piles of sawdust." },
    { cause: "Ants carried in with firewood", likelihood: 15, check: "You see only a few, close to where the firewood is stacked." },
    { cause: "Termites, not ants", likelihood: 5, check: "They have a thick waist and straight feelers. Ants have a tiny waist and bent feelers. Termites need pest control." }
  ],
  steps: [
    { title: "Look at how big they are", detail: "Smaller than a grain of rice? Clean up and set bait. Black or dark brown and 6 mm (1/4 inch) or longer? They may be carpenter ants, so do the last two steps as well." },
    { title: "Follow their trail", detail: "Watch where the line comes from, best after dark with a flashlight. Look near sinks, windows, doors and baseboards. Do not wipe the trail away yet." },
    { title: "Take away their food", detail: "Put sweet food in tight containers. Wipe the counters and the floor under the high chair. Lift pet bowls at night." },
    { title: "Put bait on the trail", detail: "Bait is poison, so use sealed stations only, where your toddler cannot reach, such as behind the fridge. Set several along the trail. Do not use ant spray as well. It stops the bait from working." },
    { title: "Leave the bait two weeks", detail: "It works slowly, because the ants carry it home to the nest. Replace stations that are empty. Expect to see some ants for a while." },
    { title: "Seal the way in", detail: "When the ants are gone, wash the trail with soapy water and fill the crack with caulk." },
    { title: "Big ants: look for damp wood", detail: "Check around sinks, tubs, windows and the basement. Look for damp or soft wood and little piles of sawdust. Do not open the wall. Take photos, and save one ant in a jar." },
    { title: "Big ants: call pest control", detail: "The nest itself has to be found and treated. Seeing them indoors in winter usually means it is inside the house. Then fix the leak and replace the damp wood, or they will come back." }
  ],
  tools: ["Flashlight", "Cloth and soapy water", "Caulking gun", "Small jar with a lid"],
  materials: [
    { item: "Sealed ant bait stations with a PCP number", cost: "$8 to $15" },
    { item: "Caulk", cost: "$5 to $10" }
  ],
  call_pro_if: [
    "You see big black ants indoors in winter, even a few.",
    "You find piles of sawdust, hear rustling in a wall, or see winged ants inside.",
    "Small ants are still coming after two rounds of bait, about a month.",
    "Wood near a window, a tub or the roof is soft, damp or rotten."
  ],
  who_to_call: "pest control",
  prevent: "Fix leaks fast, keep firewood outside until you burn it, and wipe up sweet spills the same day.",
  sources: [
    { title: "Ants (Health Canada)", url: "https://www.canada.ca/en/health-canada/services/pest-control-tips/ants.html" },
    { title: "Carpenter ants (Health Canada)", url: "https://www.canada.ca/en/health-canada/services/pest-control-tips/carpenter-ants.html" },
    { title: "Boric acid and your health (Health Canada)", url: "https://www.canada.ca/en/health-canada/services/chemicals-product-safety/boric-acid.html" },
    { title: "Carpenter Ants in Homes (Iowa State University Extension)", url: "https://yardandgarden.extension.iastate.edu/encyclopedia/carpenter-ants-homes" }
  ]
},
{
  id: "crayon-wall",
  name: "Crayon on the wall",
  group: "Little ones",
  words: ["crayon on wall", "marker on wall", "pen on wall", "drawing on wall", "toddler drew on wall", "coloured on wall", "colored on wall", "scribbles on wall", "permanent marker", "sharpie", "ballpoint pen", "ink on wall", "pencil on wall", "pencil crayon", "felt pen", "washable marker", "magic eraser", "stain on wall", "clean painted wall", "crayon on paint", "crayon on wallpaper", "crayon on door", "crayons", "marker stain"],
  title: "Get crayon or marker off paint",
  summary: "Most crayon, pencil and washable marker comes off with warm water, dish soap and a soft cloth. Start gently, because hard rubbing takes off paint or shine. Pen and permanent marker may need rubbing alcohol, or a coat of stain-blocking primer and new paint.",
  verdict: "diy",
  difficulty: "Easy",
  time: "10 to 30 min",
  diy_cost: "$0 to $40",
  pro_cost: "$150 to $500",
  safety: [
    "Rubbing alcohol is poison if swallowed, and it catches fire easily. Open a window and keep it from flames. If a child drinks some, call the poison centre at 1-844-764-7669, any hour.",
    "Never mix cleaners. Bleach with rubbing alcohol, vinegar or another cleaner can make toxic gas.",
    "Keep white foam cleaning sponges away from your toddler. A child can swallow bits, and the foam scrapes skin. Never use one on a child.",
    "Keep water away from outlets and switches. Use a damp cloth, not a wet one.",
    "If the house was built before 1991 and the paint is chipping, do not scrub or sand it. It may contain lead."
  ],
  causes: [
    { cause: "Crayon or pencil", likelihood: 50, check: "The mark looks waxy or grey and sits on top of the paint." },
    { cause: "Washable marker", likelihood: 25, check: "The colour comes off on a damp cloth right away." },
    { cause: "Ballpoint pen", likelihood: 15, check: "It is a thin, dark line, and water does nothing." },
    { cause: "Permanent marker", likelihood: 10, check: "The colour is strong, and soap and water do nothing." }
  ],
  steps: [
    { title: "Find out what made the mark", detail: "Put the crayons and pens up high, then check what was used. Crayon, pencil and washable marker usually wash off. Pen and permanent marker are harder." },
    { title: "Test a hidden spot", detail: "Rubbing can lift paint or leave a dull patch, so try each cleaner behind a door or a couch first. Stop if paint comes off on the cloth. Be extra gentle on flat paint, and on paint less than two weeks old." },
    { title: "Wash with dish soap", detail: "Keep water away from outlets and switches. Put a few drops of dish soap in warm water, wring out a soft cloth and rub in small circles. Wipe with clean water and pat dry." },
    { title: "Still there? Use baking soda", detail: "Put a little baking soda on the damp cloth and rub gently in small circles. Plain white toothpaste works too. Rinse and dry." },
    { title: "Try a white foam sponge", detail: "This is a melamine cleaning sponge. It works like very fine sandpaper and can dull satin, shiny or dark paint, so test it first. Use it with water only. Squeeze it out and wipe lightly. Keep it and its crumbs away from your toddler." },
    { title: "Use rubbing alcohol on ink", detail: "It burns easily and is poison, so open a window, keep it away from flames and put your child in another room. Put a little on a cotton ball, dab the ink, blot, then rinse with water. Put the bottle up high." },
    { title: "Block what will not come off", detail: "Paint alone will not hide it. Choose a water-based stain-blocking primer, because some others give off fumes that catch fire. Open a window, keep your child out and brush it on. Let it dry, add a second coat if the mark still shows, then paint." }
  ],
  tools: ["Soft white cloths", "Bowl of warm water", "Dish soap", "Baking soda", "Cotton balls"],
  materials: [
    { item: "White foam (melamine) cleaning sponges", cost: "$4 to $8" },
    { item: "Rubbing alcohol", cost: "$4 to $7" },
    { item: "Water-based stain-blocking primer, small can", cost: "$12 to $25" }
  ],
  call_pro_if: [
    "You want the whole wall repainted and matched.",
    "The wall has wallpaper, fabric or a special finish.",
    "The paint is chipping and the house was built before 1991. Have it tested for lead first."
  ],
  who_to_call: "handyperson",
  prevent: "Buy only washable crayons and markers, keep pens up high, and tape big paper low on a wall your child may draw on.",
  sources: [
    { title: "Crayons on painted walls, stain tip (Crayola)", url: "https://www.crayola.com/stain-tips/ultra-clean-and-washable-crayons-on-painted-walls-stain-tip" },
    { title: "Rubbing alcohol: dangers and safe use (Poison Control)", url: "https://www.poison.org/articles/rubbing-alcohol-only-looks-like-water" },
    { title: "Removing marker with a melamine sponge (Mr. Clean)", url: "https://mrclean.com/en-us/how-to/walls/remove-markers-like-magic" },
    { title: "How to clean painted walls (Benjamin Moore)", url: "https://www.benjaminmoore.com/en-us/interior-exterior-paints-stains/how-to-advice/painting-101/cleaning-painted-walls" }
  ]
},
{
  id: "accident-carpet",
  name: "Pee or puke on carpet",
  group: "Little ones",
  words: ["pee on carpet", "pee on couch", "pee on sofa", "pee on mattress", "wet the bed", "bedwetting", "vomit on carpet", "vomit on couch", "vommit", "puke", "threw up", "barf", "spit up", "poop on carpet", "diaper leak", "potty training accident", "urine smell", "pee smell", "carpet stain", "couch stain", "mattress stain", "sour smell", "stomach bug", "sick child"],
  title: "Clean pee or vomit from soft things",
  summary: "Speed matters more than products. Soak up as much as you can, use a little dish soap, then vinegar and water, and dry it fast. A smell that stays means some soaked in deeper, and an enzyme cleaner often helps.",
  verdict: "diy",
  difficulty: "Easy",
  time: "20 to 40 min, then drying",
  diy_cost: "$0 to $25",
  pro_cost: "$100 to $350",
  safety: [
    "Never use bleach on pee, or on a carpet, sofa or mattress. Pee contains ammonia, and bleach mixed with ammonia, vinegar or another cleaner makes toxic gas.",
    "A child who keeps throwing up can dry out fast. Go to emergency for green or bloody vomit, a limp or very sleepy child, or no pee in 12 hours (6 for a baby).",
    "Vomit can spread a stomach bug. Wear gloves, keep other children away and wash your hands with soap. Hand sanitizer may not work on it.",
    "Do not put a garbage bag or loose plastic on a bed as a quick cover. Plastic can suffocate a small child.",
    "Keep every cleaner out of reach. If a child swallows some, call the poison centre at 1-844-764-7669, any hour."
  ],
  causes: [
    { cause: "Fresh pee", likelihood: 45, check: "The spot is wet and pale, and it just happened." },
    { cause: "Vomit", likelihood: 30, check: "There are bits in it or a sour smell. Treat it as catching." },
    { cause: "Old, dried pee", likelihood: 20, check: "There is a yellow ring, or the smell comes back on damp days." },
    { cause: "A leak, not your child", likelihood: 5, check: "The spot has no smell, is near a wall or a pipe, and keeps coming back." }
  ],
  steps: [
    { title: "Look after your child first", detail: "Get them clean, warm and out of the room. For health advice at any hour, call 811. Then put on rubber gloves and open a window." },
    { title: "Lift off any solids", detail: "Do not vacuum. It spreads germs. Scoop with paper towels or cardboard, put it in a bag and tie it." },
    { title: "Press, do not rub", detail: "Rubbing pushes it deeper. Lay thick white paper towels or an old white towel on top and lean on them. Swap for dry ones until nothing more comes up." },
    { title: "Check the tag on a sofa", detail: "W or WS means water is fine. S means no water, so call a cleaner. X means vacuum only. For a mattress, strip the bed and use as little liquid as you can." },
    { title: "Dab on soapy water", detail: "Test a hidden spot first. Mix 1 mL (1/4 teaspoon) of dish soap into 250 mL (1 cup) of lukewarm water. Dab it on, blot it up, dab with plain water and blot again. Do not soak it." },
    { title: "Dab on vinegar and water", detail: "Do not do this if bleach has been used there. Mix 1 part white vinegar with 2 parts water. Dab it on and blot it dry. This helps with the smell." },
    { title: "Dry it all the way", detail: "Cover the spot with a thick layer of paper towels and something flat and heavy. Change the towels until they stay dry, or run a fan. Do not make the bed until the mattress is fully dry." },
    { title: "Deal with any smell left", detail: "Baking soda is for pee only, because a vacuum spreads germs from vomit. Keep your child away, sprinkle it on the dry spot, leave it 8 hours and vacuum. Smell still there? Use an enzyme cleaner, sold for pet messes, and follow the label." },
    { title: "After vomit or diarrhea, clean the rest", detail: "Wash bedding on hot. Keep children out. Wash hard floors, handles and toys with soap and rinse. Never use bleach near pee, vinegar or carpet. Then wipe hard things, but not wood, with 1 part bleach in 9 parts water. Wait 10 minutes, then rinse." }
  ],
  tools: ["Rubber gloves", "White paper towels or old white towels", "Bowl and measuring spoon", "Fan", "Vacuum, for dried pee spots only"],
  materials: [
    { item: "Dish soap, white vinegar and baking soda", cost: "$0 to $8" },
    { item: "Enzyme cleaner", cost: "$10 to $18" }
  ],
  call_pro_if: [
    "The sofa tag says S or X. Call an upholstery cleaner.",
    "It was a stomach bug, and you want the germs in a carpet or sofa killed. Ask a carpet cleaning company for steam hot enough to kill norovirus, the common stomach bug.",
    "The smell comes back after two tries with enzyme cleaner. Call a carpet cleaning company.",
    "A big area was soaked, or it has stayed damp for two days. Mould can start, so call a carpet cleaning company.",
    "The rug is wool, silk or antique."
  ],
  who_to_call: "nobody",
  prevent: "Use a washable waterproof mattress cover, and keep gloves, old towels, dish soap and enzyme cleaner together in one high spot.",
  sources: [
    { title: "Pet Urine and Carpet (Carpet and Rug Institute)", url: "https://carpet-rug.org/downloads/pet-urine-and-carpet" },
    { title: "Cleaning up vomit, with bleach strength and waiting time (Halton Region Public Health)", url: "https://www.halton.ca/getmedia/c4cab617-a873-4df9-b3a1-1e805c3a789d/HE-procedure-for-cleaning-a-biologoical-spill-vomit-faeces-sept-2025.pdf" },
    { title: "Bleach mixing dangers: ammonia, urine and vinegar (Washington State Department of Health)", url: "https://doh.wa.gov/community-and-environment/contaminants/bleach-mixing-dangers" },
    { title: "Dehydration (AboutKidsHealth, SickKids)", url: "https://www.aboutkidshealth.ca/dehydration" }
  ]
}
];
if(typeof module!=='undefined')module.exports={KINDS,FACTS,FIXES};
