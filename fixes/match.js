'use strict';
/* Finds ready-made fixes from what a tired person types: "tap wont stop dripping", "lights went out in the bathroom".
   Match.find(text, FIXES)     the fixes that fit, best first, at most 5
   Match.urgent(text, FIXES)   the urgent fixes the words are really about. Stricter on purpose: "smell gas" is, "gas stove burner" is not
   A plain script: it runs in the page, and in Node for its test. */
const Match=(()=>{
const list=s=>s.split(' ');
/* words that change more than their ending, and words that mean the same */
const SAME=new Map(Object.entries({broke:'break',broken:'break',froze:'freeze',frozen:'freeze',stuck:'stick',ran:'run',fell:'fall',fallen:'fall',burnt:'burn',blew:'blow',blown:'blow',tore:'tear',torn:'tear',bent:'bend',leaves:'leaf',mice:'mouse',
  went:'go',goes:'go',gone:'go',going:'go',came:'come',kept:'keep',every:'all',mould:'mold',mouldy:'mold',stink:'smell',stinks:'smell',stinky:'smell',stank:'smell',odour:'smell',odor:'smell',smelt:'smell',
  child:'kid',children:'kid',kiddo:'kid',toddler:'kid',baby:'kid',son:'kid',daughter:'kid',nephew:'kid',niece:'kid',grandson:'kid',granddaughter:'kid',boy:'kid',girl:'kid',poo:'poop',feces:'poop',shit:'poop',bathtub:'tub',
  faucet:'tap',faucets:'tap',detector:'alarm',detectors:'alarm',refrigerator:'fridge',washroom:'bathroom',sleepy:'drowsy',gaz:'gas',co2:'co',carbon:'co',
  gass:'gas',leek:'leak',leeky:'leak',leeking:'leak',detecter:'alarm',alram:'alarm',allarm:'alarm',basment:'basement',cieling:'ceiling',celing:'ceiling',toliet:'toilet',outlit:'outlet',receptacle:'outlet',socket:'outlet',sockets:'outlet',recepticle:'outlet',watter:'water',furnice:'furnace',dor:'door',sewige:'sewage',egs:'egg',c02:'co'}));
const single=s=>s.replace(/([bdgmnprt])\1$/,'$1');
/* drip, drips, dripping, dripped, drippy: all one word. What is left need not be a real word, only the same each time */
function stem(w){
  w=(SAME.get(w)||w).replace(/(ies|ied)$/,'y').replace(/(x|ch|sh|ss|zz)es$/,'$1');
  if(w.length>3)w=w.replace(/([^su])s$/,'$1');
  const m=!w.endsWith('eed')&&w.match(/^(.*[aeiouy].*)(ing|ed)$/);
  if(m)w=/^[^aeiou][aeiou][^aeiouwxy]$/.test(m[1])?m[1]+'e':single(m[1]); // wiring is wire, but dripping is drip
  return w.length>4?single(w.replace(/e$|([^aeiou])y$/,'$1')):w;
}
const stems=s=>new Set(list(s).map(stem));
/* words that say nothing about what is wrong */
const NOISE=new Set(list('the an my our your his her their its it this that these those there here is are was were be been being am im ive id we weve hes shes theres us me you he she they them one of in at to from for with by and or but so as if when while then than after before since because cuz into onto will would can could should may might must do does did has have had having let get gets getting got any some very really just still too also always again now today sometimes suddenly lot lots bit how what why where which who whats please help fix fixing repair replace need needs want wants think looks look like seems problem issue trouble time times thing things stuff something someone somewhere bad weird strange funny hi hello ok eh'));
/* words that only mean something beside another one: "went out", "not working". Every way of saying no becomes "no" */
const NO=/^(no|not|never|cannot|without|(is|are|was|were|do|does|did|has|have|had|wo|ca|could|would|should|ai)nt)$/;
const LITTLE=stems('no all on off out up down over through thru under behind around above below near inside back away itself go come keep stop start work');
/* where it is and who is there: good to know, but never what is wrong */
const PLACE=stems('house home room kitchen bathroom bedroom basement garage attic closet laundry hall hallway upstairs downstairs kid child children baby toddler son daughter husband wife');
/* ordinary words that are one letter away from a word in the fixes, and are not a slip */
const ORDINARY=new Set(list('floor floors house small stair stairs black flash flashing bees night right point paper later shower train'));
/* one of these is enough to call it urgent, when an urgent fix knows the word */
const LOUD=stems('flood burst rupture gush spark shock zap electrocute fire flame smoke explode explosion monoxide sewage');
/* and these say that it is not happening this minute, whichever fix they are in */
const CALM=stems('stain chirp');
/* More phrases for some fixes: what people type when they are frightened, so that the red card comes whatever is changed in the words in fixes.js. (hot|melted: one or
   the other.) Only a whole phrase counts here, and one of a single word only when nothing else is said (the loud ones above always). Those of an ordinary fix say that
   it is not an emergency */
const MORE={
  'co-alarm':'carbon monoxide/co alarm|beeping|screaming/co alarm going off/co alarm wont stop/fumes|exhaust dizzy/alarm crazy|nuts|screaming|loud|headache|sick|dizzy|drowsy|fainted|woke|feel/alarm going off/smoke alarm going off/alarm wont stop/smoke alarm wont stop/alarm wont shut|turn off/alarm blaring|ringing|sounding|shrieking|screeching|wailing/alarm|co|reads ppm/co level|levels|reading high/co reading/alarm shut no/fourbeeps/alarm fourbeeps/beeps|fourbeeps silence|pause/headache/headache|dizzy sick|nauseous|throwing/feel dizzy|sick/headache|dizzy|sick outside/fainted/fumes|exhaust in house/furnace|car fumes|headache/furnace|heater|fireplace|generator dizzy|headache|nauseous/move to fresh air',
  'alarm-chirps':'freezer|fridge|pump|phone|clock alarm ringing|sounding|blaring/smoke alarm goes off when cooking|toast|oven|steam|shower|reason/co alarm needs battery/alarm chirps loud|woke|crazy',
  'gas-smell':'gas/gas smell|leak|hissing|alarm|fumes|everywhere/gas line|pipe|meter dug|dig|backed|crashed|drove|bumped|damaged|punctured|nicked|hit|drilled|nailed|screwed/propane|bbq|barbecue hissing/hit yellow pipe/digging hit pipe|line/gas pipe|line broken|hit|cut/propane smell|leak/rotten eggs/rotten egg smell/sulphur|sulfur smell/left the gas on/kid turned gas on/burner on no flame/stove smells',
  'burst-pipe':'burst pipe/pipe snapped|exploded|broke|spraying|gushing|squirting/drilled|nailed pipe/flood/ruptured/water gushing|pouring|spraying|shooting|squirting|rushing|spewing|everywhere/ceiling pouring/ceiling water collapse|falling/shut off water/turn off main water/stop the water/cant turn off water|tap|shower/tap|handle|hose came off water/water main broke/water wont stop/water wont stop running/water on the floor/water all over the floor/overflowing floor|ceiling|everywhere/massive|huge|big leak/leak worse fast/river|lake|pool basement/water flowing stairs|ceiling|wall|light|floor/floor covered|soaked water/under water/water up to ankles/inches of water in the basement/basement full|filling|under water/water coming from ceiling|wall|light/water leaking through ceiling/water dripping from light/water in the electrical panel/water running wall/hose popped off/washer hose came off/toilet overflowing wont stop',
  'sparks-burning':'sparks/smoke/flames/on fire/burning|burnt|hot smell/something is burning/burning plastic/burning in the wall/light sizzling|crackling/electrical smell/light fixture burning|sizzling/electric shock/got zapped/electrocuted/outlet|plug|cord|charger|wire|panel|box|bar hot|burning|melted|scorched|buzzing|humming|sizzling|crackling|popping|exploded/switch melted|buzzing|crackling|popping|sizzling/left oven|stove|burner alarm|smokealarm/light switch hot/switch hot touch/wall buzzing/black|brown|burn marks outlet/bang|flash outlet black/fork outlet/kid stuck|poked|finger|fingers|key|pin|nail|knife|scissors|paperclip outlet',
  'sewage-backup':'sewage/sewer water/sewer backup/sewer coming up/sewer overflowing/sewer backed up/both|all toilets backing up/poop everywhere|floor toilet|drain|basement/sewer backing up/sewer backing up drain|tub|toilet/poop water|tub|shower|drain/poop coming up/toilet water all over/dirty|brown|black|smelly water|sludge coming up/floor drain coming up/main drain backed up/dirty|brown|black water in tub|shower/dirty|brown|black water drain/dirty|brown|black water coming out of floor/water coming up floor|shower drain/water coming up in tub|shower/toilet water in shower/toilet paper coming up/toilet backing up all/toilet backing up into tub|shower/toilet bubbling overflowing/flush comes up tub|shower|drain/flush tub|shower fills/drain overflowing/drains all backing up/basement drain backing up smell/all drains backing up toilet/everything coming up the drain/everything coming back up the drain',
  'child-locked-in':'kid locked in/kid locked|shut himself|herself|themselves/kid locked car|van|truck|door/kid trapped|stuck/key broke kid locked/kid cant unlock|open door/kid behind locked door/stuck kid cant open/car keys inside|locked kid/little kid|one locked|stuck/locked door cant open'
};
/* hot|melted plug: two phrases */
const each=p=>p.split(' ').reduce((L,w)=>L.flatMap(a=>w.split('|').map(b=>a+' '+b)),['']);

/* small letters without accents and apostrophes; a/c is ac; a smoke alarm has nothing to do with smoke; a 2 year old is a child;
   a door that sticks only rubs, one that is stuck may have somebody behind it; four beeps are the sound of carbon monoxide, whichever way they are said */
const plain=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'\u2018\u2019\u00b4`]/g,'').replace(/\b([a-z])[./]([a-z])\b/g,'$1$2').replace(/[^a-z0-9]+/g,' ').replace(/\b(smoke|fire) (?=alarm|alram|allarm|detect)/g,'smokealarm ').replace(/\bdoor (is )?stick(s|ing)\b/g,'door rubs').replace(/\b(4|four) (loud |short )?beeps?\b|\bbeep(s|ing)? (4|four) times\b/g,'fourbeeps').replace(/\b(\d+|one|two|three|four|five) ?((years?|yrs?|months?|mos?|weeks?) old|yo)\b/g,'kid').trim();
/* Somebody is in there, whatever else is said: "my son is stuck in his room, the door wont budge". But not "my son stuck a toy in the toilet".
   Names cannot be known. So anybody counts who is "locked in the bathroom" or "inside", but none of these things and animals */
const THING=String.raw`(?!(keys?|phone|wallet|purse|bag|medicine|tools|stroller|belt|window|bikes?|car|van|truck|\w*mower|\w*blower|shovels?|ladders?|bbq|cans?|lights?|seat|skates?|laptop|tablet|ipad|clothes|laundry|dishes|groceries|food|turkey|socks?|toys?|balls?|stains?|gum|wax|ink|marker|screws?|nails?|bulbs?|plugs?|batter(y|ies)|cats?|kittens?|dogs?|pupp(y|ies)|mouse|mice|rats?|birds?|bats?|squirrels?|raccoons?|chipmunks?|skunks?|water|moisture|humidity|steam|heat|air|smells?|no|nobody|nothing|something|everything|stuff|things?|it|that|them|out|is|are|was|got|gets|has|been|just|still)\b)\w+`,
  IS='( (is|are|was|got|gets|has|been|just|still))*',THERE=String.raw`(is |are |still |stuck |alone |all alone )*(inside|in there|in it)\b`;
const SHUT_IN=new RegExp([
  String.raw`\bkid${IS}( (stuck|trapped|locked) (in|inside|behind)| (cant|cannot|wont) (get |come )?out| inside| in (it|there))\b`,
  String.raw`^(?=.*\bkid\b).*\bdoor (is )?(stuck|jammed)\b`,
  String.raw`\bin (\w+ ){0,3}(seat|stroller)${IS} (and )?(locked|trapped) in(side)?\b`,
  String.raw`\b(alone|crying|scared|screaming|panicking|freaking out)\b.*\b(locked|trapped|stuck) in(side)?\b|\bwith (h(is|er)|their) (\w+ ){1,2}(locked|trapped|stuck) in(side)?\b`,
  String.raw`\b${THING} and (the |a |my |our |his |her )?(dogs?|pupp(y|ies)|cats?|kittens?|keys?)${IS} (locked|trapped) in(side)?\b`,
  String.raw`\b(${THING}|them|out)${IS} ((locked|trapped) in(side)? (the |a |my |our |h(is|er) |their )?|stuck in h(is|er) |(cant|cannot) get out of (the |h(is|er) )?)(upstairs |downstairs |main |guest |spare )?(bath|wash|bed|laundry |play|powder )?(room|closet|car|van|truck|trunk|basement|garage|pantry|shed|loo)\b`,
  String.raw`\b(door|car|van|truck) (is |got )?locked (and|with) (my |our |the )?(${THING}|them) ${THERE}`,
  String.raw`\blocked\b.*\bwith ${THING} ${THERE}`,
  String.raw`\blocked (me |us )?out\b.*\b${THING} ${THERE}`,
  String.raw`\blocked ${THING} in(side)? (the |a |my |our )?(car|van|truck|trunk)\b`,
  String.raw`\b${THING}${IS} in(side)? (the |a |my |our )?(locked|hot) (car|van|truck)\b`,
  String.raw`\b${THING} is (inside|in there|in the \w+) and (the doors?|its?|everything) (is |are |got )?locked\b`,
  String.raw`\bkid${IS} in(side)? (the |a |my |our )?(car|van|truck)\b.*\b(keys?|locked)\b|\b${THING} is in(side)? (the |a |my |our )?(car|van|truck)\b.*\blocked\b`,
  String.raw`\b${THING} climbed in(to|side)?\b.*\b(locked|stuck|shut|closed)\b`,
  String.raw`\b${THING}${IS} ((locked|trapped) in(side)?|trapped)$`,
  String.raw`\b(?!(i|we|you|which)\b)${THING} (cant|cannot) get out$`,
  String.raw`^(?!.*\b(car|van|truck|snow|mud|stain)\b).* and (s?he )?(cant|cannot) get out$`
].join('|'));
/* gas that is coming out, that somebody else turned on, or that exploded. "Gas fireplace wont turn on" has the same words */
const GAS=/\bgas (is |was |just |still )*(coming|pouring|leaking|blowing|hissing) (out|from)\b|\bgas (knob )?(is |was )?(left |still )?on and (it )?(wont|cant)|\bgas (knob (is |was )?|(is |was )?left |(is |was )?still )on\b|\b(cant|cannot|wont) (turn|shut) (off (the )?gas|(the )?gas off)\b|\b(?!(i|we|you|to|and)\b)\w+ (has |just )*turned (on the gas|the gas on)\b(?! (fire|stove|grill|bbq|dryer|furnace|oven|line|valve|log))|\b(gas|propane|bbq|barbecue|barbeque) (\w+ ){0,2}(exploded|explosion|blew up)\b/;
/* "the alarm goes off whenever i open the oven" is a habit. "It is going off and i left the oven on" is now */
const HABIT=/\bgoes off (when|whenever|every|each|any)/;
/* the phone alarm rings, the freezer alarm sounds. But "the alarm is blaring and my phone is dead" is the alarm on the ceiling */
const OWN=/\b(freezer|fridge|pump|phone|clock)( door)? alarm\b|\balarm clock\b/;
/* An alarm that goes off this minute, whatever else is said: with somebody who will not wake up it is the most dangerous thing in a house. Not the alarm of a car
   or a fridge. And with talk of cooking, of the battery or of beeping the ordinary answers are the right ones */
const RINGS=/(^|\b(?!(gas|car|truck|van|clock|phone|watch|ipad|fridge|freezer|door|garage|security|burglar|sump|pump|oven|stove|microwave|dishwasher|washer|dryer|timer|tank|septic|water|leak|flood|motion|school|neighbou?rs?)\b)\w+ )(smokealarm )?alarms? ((is|are|was|were|has|have|been|still|just|keeps?|kept|started|suddenly) )*((going|went|goes) off|(wont|will not|doesnt|cant|cannot) (stop|quit|turn off|shut (up|off)))\b/,
  QUIET=/\b(cook\w*|toast\w*|bacon|fry\w*|burnt|steam\w*|shower\w*|batter\w*|chirp\w*|beep\w*|reason|mistake|(fridge|freezer)( door)? (is |was )?open|left the (fridge|freezer))\b/,
  NOBODY=/\b(not|nobody|no one|isnt|arent|wasnt|werent|without|nothing) ((is|are|was|were|even|been|anything|on) )*(cook\w*|toast\w*|burnt|steam\w*)\b/g;
const who=s=>list(plain(s)).map(w=>{const x=SAME.get(w);return x==='kid'||/^(kids|s?hes?|grand(ma|pa)|mom|mum|dad|wife|husband|someone|somebody)$/.test(w)?'kid':/^(door|basement|gas|alarm)$/.test(x)?x:/^lo(ckd|cekd|ked|kced)$/.test(w)?'locked':w}).join(' ');
const read=s=>list(plain(s)).map((raw,at)=>({raw,at,stem:NO.test(raw)?'no':stem(raw)})).filter(w=>w.raw.length>1&&!NOISE.has(w.raw)&&!/^\d+$/.test(w.raw));
const big=w=>!LITTLE.has(w.stem);

/* one letter wrong, missing or too many, or two swapped */
function slip(a,b){
  let i=0,j=0;while(i<a.length&&a[i]===b[i])i++;
  while(j<Math.min(a.length,b.length)-i&&a[a.length-1-j]===b[b.length-1-j])j++;
  const x=a.slice(i,a.length-j),y=b.slice(i,b.length-j);
  return x.length<2&&y.length<2||x.length===2&&y.length===2&&x===y[1]+y[0];
}

/* The fixes, taken apart once: the phrases of each (its name and its words), how many of them have a word, and how many fixes use it */
let made=null;
function index(F){
  if(made?.F===F&&made.n===F.length)return made;
  const raw=new Map,uses=new Map,seen=new Set,written=new Map,set=L=>new Set(L.map(w=>w.stem)),add=(m,k)=>m.set(k,(m.get(k)||0)+1);
  for(const f of F)for(const p of [f.name,f.title,...f.words])list(plain(p)).forEach((w,i,L)=>{add(written,w);if(i)add(written,L[i-1]+' '+w)});
  /* dish washer, hotwater, lightbulb: together or apart, whichever way the fixes mostly write it */
  const n=k=>written.get(k)||0,spell=t=>plain(t)
    .replace(/\b([a-z]{2,}) (?=([a-z]{2,}))/g,(m,a,b)=>n(a+b)&&n(a+b)>=n(a+' '+b)?a:m)
    .replace(/[a-z]{6,}/g,w=>{
      if(!PLACE.has(stem(w)))for(let i=2;i<w.length-1;i++){const a=w.slice(0,i),b=w.slice(i);if(n(a+' '+b)>n(w)||!n(w)&&i>3&&b.length>3&&n(a)&&n(b))return a+' '+b}
      return w;
    });
  const rows=F.map(f=>{
    const parts=[f.name,...f.words].map(p=>read(spell(p))),more=(MORE[f.id]||'').split('/').flatMap(each).map(p=>read(spell(p))),title=read(spell(f.title)).filter(big),times=new Map;
    const r={f,times,title:set(title),summary:set(read(spell(f.summary)).filter(big)),
      phrases:[...parts,...more].map((p,i)=>({need:[...set(p.filter(big))],extra:[...set(p.filter(w=>!big(w)))],more:i>=parts.length})).filter(p=>p.need.length)};
    for(const p of parts)for(const s of set(p.filter(big)))add(times,s);
    for(const w of [...parts.flat(),...more.flat(),...title].filter(big)){raw.set(w.raw,w.stem);seen.add(w.stem)}
    for(const s of new Set([...times.keys(),...r.title]))add(uses,s);
    for(const s of r.summary)seen.add(s);
    return r;
  });
  /* a word that few fixes use says more than one that many use */
  const weight=s=>Math.log(1+F.length/(uses.get(s)||1))*(PLACE.has(s)?.4:1);
  return made={F,n:F.length,rows,raw,seen,weight,spell};
}

/* What was typed: each word with its places in the text, the words of the fixes it can stand for (is), and how sure that is.
   half: the last word may be only half typed */
function typed(text,ix,half){
  const like=f=>[...ix.raw].filter(([r,s])=>f(r,s)).map(x=>x[1]),near=(a,b)=>a.length+b.length>8&&slip(a,b);
  const all=read(ix.spell(text)),last=half&&/[a-z0-9]$/i.test(text)&&all.at(-1)?.raw,words=new Map;
  for(const w of all.filter(big)){
    if(words.has(w.stem)){words.get(w.stem).at.push(w.at);continue}
    let is=[w.stem],sure=1;
    if(!ix.seen.has(w.stem)){
      sure=.6;is=ORDINARY.has(w.raw)?[]:like((r,s)=>r[0]===w.raw[0]&&(near(r,w.raw)||near(s,w.stem)));
      if(!is.length&&w.raw===last&&last.length>2){sure=.4;is=like(r=>r.startsWith(last))}
      if(!is.length)sure=0;
    }
    words.set(w.stem,{stem:w.stem,at:[w.at],is,sure});
  }
  const L=[...words.values()];
  return{words:L,little:new Set(all.filter(w=>!big(w)).map(w=>w.stem)),find:s=>L.find(w=>w.is.includes(s))};
}

/* A phrase that is wholly in the text counts most, then words of the name and of the words list (more when many of its phrases have
   the word: that is what the fix is about), then the title; the summary barely */
const knows=(r,s)=>{const n=r.times.get(s);return n?1.6*n/(n+.6):r.title.has(s)?.5:r.summary.has(s)?.1:0};
function score(r,T,ix){
  let n=0,best=0;
  for(const w of T.words)n+=w.sure*Math.max(0,...w.is.map(s=>ix.weight(s)*knows(r,s)));
  for(const p of r.phrases)if((p.need.length>1||!p.more||T.words.length<2)&&p.need.every(T.find))best=Math.max(best,p.need.reduce((a,s)=>a+ix.weight(s)*T.find(s).sure,0)*(p.extra.every(x=>T.little.has(x))?1:.6));
  return{f:r.f,n:n+1.7*best,best};
}
function find(text,F){
  const ix=index(F),T=typed(text,ix,true),what=T.words.filter(w=>!PLACE.has(w.stem));
  const all=T.words.reduce((a,w)=>a+(w.is.length?w.sure*Math.max(...w.is.map(ix.weight)):ix.weight(w.stem)),0);
  // knowing only the room is not enough when more was said
  const fits=ix.rows.filter(r=>!what.length||what.some(w=>w.is.some(s=>knows(r,s))));
  // and without a whole phrase, a fix has to account for a fifth of what was typed
  const L=fits.map(r=>score(r,T,ix)).filter(x=>x.best||x.n>.2*all).sort((a,b)=>b.n-a.n);
  return L.filter(x=>x.n>L[0].n*.36).slice(0,5).map(x=>x.f);
}

/* Urgent when a loud word is there, or a whole phrase of the fix: its words close together, at most one of them with a slip.
   One everyday word such as "gas" is enough only when nothing else is said. A calm phrase never counts, nor does a part
   of one: "smoke alarm" in "smoke alarm chirps". But "co alarm needs battery" does not take "co alarm going off" away. When in doubt it says urgent: a warning too many does no harm, one too few does. */
function urgent(text,F){
  const ix=index(F),T=typed(text,ix);
  const whole=(p,near=14)=>{
    const W=p.need.map(T.find);
    return W.every(Boolean)&&p.extra.every(x=>T.little.has(x))&&W.filter(w=>w.sure<1).length<(W.length>1?2:1)&&W[0].at.some(i=>W.every(w=>w.at.some(j=>Math.abs(i-j)<near)));
  };
  const near=HABIT.test(plain(text))?14:8,own=OWN.test(plain(text)),calm=ix.rows.flatMap(r=>r.phrases.filter(p=>(own||!/^(freezer|fridg|pump|phon|clock)$/.test(p.need[0]))&&(p.more&&!r.f.urgent||p.need.some(s=>CALM.has(s)))&&whole(p,near)));
  const only=(p,q)=>p.need.every(s=>q.need.includes(s))&&(p.extra.every(x=>q.extra.includes(x))||q.need.some(s=>CALM.has(s)));
  const p=who(text),rings=RINGS.test(p)&&!HABIT.test(p)&&!QUIET.test(p.replace(NOBODY,'')),co=/\b(co2?|carbon)\b/.test(p),
    burns=/\b(smoke|smoking|fire|flames?|burning|burnt|sparks?|sparking)\b/.test(p.replace(/\bno (flames?|fire|smoke|sparks?)\b/g,''));
  // Only two red cards are shown, so one of them goes last. The card about sparks sends people to the electrical panel: not when gas or carbon monoxide is
  // spoken of, or an alarm, and nothing burns. And an alarm that only "goes off" gives way to smoke, water or a child behind a door
  const last=!burns&&(co||/\b(gas|propane|rotten|no flame)\b/.test(p)||rings&&/\bno (fire|smoke)\b/.test(p))?'sparks-burning':rings&&!co?'co-alarm':'';
  return ix.rows.filter(r=>r.f.urgent).filter(r=>{
    if(r.f.id==='child-locked-in'&&SHUT_IN.test(p)||r.f.id==='gas-smell'&&GAS.test(p)||r.f.id==='co-alarm'&&rings)return true;
    if(T.words.some(w=>w.sure===1&&LOUD.has(w.stem)&&r.phrases.some(p=>p.need.includes(w.stem))))return true;
    const said=r.phrases.filter(p=>whole(p)&&!calm.some(q=>only(p,q))),about=new Set(said.flatMap(p=>p.need)),nothingElse=T.words.every(w=>PLACE.has(w.stem)||w.is.some(s=>about.has(s)));
    return said.some(p=>nothingElse||p.need.filter(s=>!PLACE.has(s)).length>1);
  }).map(r=>score(r,T,ix)).sort((a,b)=>(a.f.id===last)-(b.f.id===last)||b.n-a.n).map(x=>x.f);
}
return{find,urgent};
})();
if(typeof module!=='undefined')module.exports=Match;
