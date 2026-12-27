'use strict';
/* Lets the family pages work outside Claude. It is the first script of every page on the family site.
   The pages ask for their shared lists with claude.use('db'). Inside Claude, Claude answers. Here this file answers instead, with a
   free Google Firestore database that belongs to the family. The pages themselves are the same in both places.

   THE FAMILY LINK. The front page's address ends in #k= and a long secret. That secret is the only way in: the database refuses
   everyone else (firestore.rules). Browsers never send the part after # to a web server, so GitHub does not see it. It is kept on the phone,
   and left in the front page's address so that an icon on the home screen carries it too. (Not in Edge on a computer: that browser tells
   Microsoft every address it opens, also the part after #.)

   NO SIGNAL. The database keeps a copy on the phone. Changes made without signal are kept there and go out by themselves later. */
(()=>{
if(window.claude)return; // inside Claude there is nothing to do
const ME=document.currentScript,ROOT=new URL('.',ME.src).pathname,front='front'in ME.dataset,stay=front||'stay'in ME.dataset;
const PROJECT='planners-e2720',SDK='https://www.gstatic.com/firebasejs/13.5.1/firebase-';
const mem={get:k=>{try{return localStorage.getItem('family-'+k)||''}catch{return''}},set:(k,v)=>{try{v?localStorage.setItem('family-'+k,v):localStorage.removeItem('family-'+k)}catch{}}};
/* finds the secret in a whole link, in the part after #, or on its own, also with a full stop or a bracket behind it. Not in a link that was cut short
   (three dots behind it), and also when the link was pasted twice in a row */
const keyIn=t=>{const m=/(?:^|[#&?]k=)([a-z0-9]{20,40})(?![a-z0-9…]|:\/|\.[.\w])/.exec(String(t||'').trim());return m?m[1]:''};
let inAddress=keyIn(location.hash);
/* the front page keeps the secret in its address; on the other pages the part after # says which page is open, so there it is taken off */
const edge=/ Edg\//.test(navigator.userAgent),showKey=k=>{try{history.replaceState(history.state,'',front&&!edge?'#k='+k:location.pathname+location.search)}catch{}};
if(inAddress&&!front)showKey();
/* the family link opened in a tab where the front page already is: only the part after # changes, so the browser does not load the page again by itself */
if(front)addEventListener('hashchange',()=>{const k=keyIn(location.hash);if(k&&k!==inAddress)location.reload()});

/* ---------- a line at the bottom of the page ---------- */
const strip=document.createElement('p');strip.id='family-strip';strip.hidden=true;strip.setAttribute('role','status');
const css=document.createElement('style');
css.textContent='#family-strip{position:fixed;inset:auto 0 0 0;z-index:8;max-height:45dvh;overflow-y:auto;margin:0;background:#ffe3a8;color:#1b2447;text-align:center;padding:8px 14px calc(8px + env(safe-area-inset-bottom));font:500 15px/1.4 Fredoka,system-ui,sans-serif}#family-strip[hidden]{display:none}#family-strip a{color:inherit}#family-strip button{font:inherit;color:inherit;background:#fff8;border:1.5px solid #1b244766;border-radius:10px;min-height:44px;padding:4px 16px;margin:6px 0 0 8px;cursor:pointer}body:has(#family-strip:not([hidden])) #toast{bottom:calc(var(--strip,58px) + 14px)}';
document.head.append(css);
const whenBody=f=>document.body?f():addEventListener('DOMContentLoaded',f);
whenBody(()=>document.body.append(strip));
new ResizeObserver(()=>document.documentElement.style.setProperty('--strip',strip.offsetHeight+'px')).observe(strip); // the message bar of the page stays above it
/* it says the most important thing: the link does not work, a change was lost, a change has not gone out, or what is on the screen may be old */
const why={dead:'',lost:'',unsent:'',old:''};let said='';
function say(what,html){why[what]=html;const t=why.dead?why.dead+' '+why.lost:why.lost||why.unsent||why.old;if(said!==t)strip.innerHTML=said=t;strip.hidden=!t}
/* A change that the page had counted as saved was refused later, when it reached the database. The words in it are shown, so nobody has to
   remember them. A change without words (something was unchecked, say) is told by the name of what it was about (was: that entry, as this phone
   knew it). The same words are shown once. (gone: the other phone had deleted it) */
let lost=[];
const called=x=>x?.text||x?.name||x?.title||x?.t?.title;
function wasLost(v,gone,was){
  const w=v?.text||v?.notes||v?.note||v?.worked||[called(v),...Array.isArray(v?.steps)?v.steps:[]].filter(Boolean).join(', ')||called(was);lost.push(typeof w==='string'?'“'+w.replace(/[&<]/g,x=>x==='&'?'&amp;':'&lt;')+'”':'');const n=lost.length,words=[...new Set(lost.filter(Boolean))];
  say('lost',(n===1?'A change made on this phone was':n+' changes made on this phone were')+' not saved'+(gone?', because the other phone had deleted that entry':'')+(words.length?': '+words.join(', '):'.')+' <button>Close</button>');
}
strip.addEventListener('click',e=>{if(e.target.closest('button')){lost=[];say('lost','')}});

/* ---------- opening the database ---------- */
const load=f=>new Promise((yes,no)=>{const s=document.createElement('script');s.src=SDK+f+'-compat.js';s.onload=yes;s.onerror=()=>{s.remove();no({code:'unavailable'})};document.head.append(s)});
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const late=(p,ms)=>Promise.race([p,wait(ms).then(()=>{throw{code:'unavailable'}})]);
const apple=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
let fs=null,kept=false,opening=null;
/* Can this browser keep things for later? Some private windows cannot, and a phone that is full opens the place but refuses to write in it.
   This little place lies where the copy of the lists lies too. If it has to be made anew, the phone threw that copy away, or never had one:
   then no list counts as known any more (see had), or an empty copy would be believed. */
const canKeep=()=>new Promise(r=>{
  try{
    const q=indexedDB.open('family-try',1);q.onerror=q.onblocked=()=>r(false);
    q.onupgradeneeded=()=>{mem.set('had','');q.result.createObjectStore('a')};
    q.onsuccess=()=>{const d=q.result,t=d.transaction('a','readwrite'),end=ok=>()=>{d.close();r(ok)};t.objectStore('a').put('x'.repeat(1e5),1);t.oncomplete=end(true);t.onabort=end(false)};
  }catch{r(false)}
  setTimeout(()=>r(false),3000);
});
const sdk=()=>opening||=(async()=>{
  await load('app');await load('firestore');
  firebase.initializeApp({projectId:PROJECT});const f=firebase.firestore();
  // since Safari 26.4 news can be held back for up to half a minute on iPhones; asking in this older way avoids it
  if(apple)f.settings({experimentalForceLongPolling:true,experimentalAutoDetectLongPolling:false,merge:true});
  kept=await canKeep();
  if(kept)await f.enablePersistence({synchronizeTabs:true}).catch(()=>{kept=false});
  return fs=f;
})().catch(e=>{opening=null;throw e});
const home=k=>fs.collection('families').doc(k);
/* yes: the database lets this secret in. no: it does not. maybe: no answer (no signal) */
async function test(k){
  if(navigator.onLine===false)return'maybe';
  try{await sdk();await late(home(k).collection('family').doc('hello').get({source:'server'}),9000);return'yes'}
  catch(e){if(e?.code!=='permission-denied')return'maybe';mem.set('bad',k);return'no'}
}
/* Which secret to use. The one in the address wins, unless the database refuses it and the one kept on the phone works: an icon
   on the home screen keeps its old address for ever. A secret that has worked before is trusted without asking again, and one that
   was refused before is not tried again while there is a good one. */
async function choose(){
  const good=mem.get('ok'),bad=mem.get('bad'),all=[...new Set([inAddress,mem.get('key')])].filter(k=>k&&!(good&&k===bad&&k!==good));let maybe='';
  for(const k of all){
    const a=k===good?'yes':await test(k);
    if(a==='yes'){mem.set('key',k);mem.set('ok',k);if(bad===k)mem.set('bad','');if(front&&!maybe)showKey(k);return{state:'open',key:k}}
    if(a==='maybe')maybe||=k;
  }
  if(maybe){mem.set('key',maybe);return{state:'unsure',key:maybe}} // no signal the first time: believe it for now, and ask again next time
  return{state:all.length?'refused':'none',key:''};
}
let chosen=choose();
/* the secret does not work any more (it was changed): forget that it was good, and say what to do */
function refused(){mem.set('ok','');say('dead','This family link does not work any more. Ask for the new one and <a href="'+ROOT+'">put it in here</a>.')}

/* ---------- what has not gone out yet ---------- */
let round=0,behind=false; // behind: changes are waiting on the phone because there is no connection
const noSignal=()=>behind||navigator.onLine===false;
function watchOut(){
  const n=++round;let done=false;
  fs.waitForPendingWrites().then(()=>{done=true;if(n===round){behind=false;say('unsent','');if(kept)mem.set('waits','')}},()=>{});
  setTimeout(()=>{if(done||n!==round)return;if(kept)mem.set('waits','1');say('unsent',kept?'Not sent yet. It is kept on this phone and goes out when there is signal and the planners are open.':'Not sent yet. Keep this page open until there is signal.')},noSignal()?300:3500);
}

/* ---------- the database as the pages know it ---------- */
/* the pages know Claude's own code for "refused" and for "there is nothing there to change": it is the same one */
const code=e=>({code:e?.code==='permission-denied'||e?.code==='not-found'?'invalid_argument':e?.code||'unavailable',message:String(e?.message||'')});
const plain=v=>JSON.parse(JSON.stringify(v));
const oneDoc=(d,m=d.metadata)=>({id:d.id,exists:d.exists,data:()=>d.data(),metadata:{fromCache:m.fromCache,hasPendingWrites:m.hasPendingWrites}});
const many=(s,known=false)=>{const docs=s.docs.map(d=>oneDoc(d));return{docs,size:docs.length,empty:!docs.length,forEach:f=>docs.forEach(f),metadata:{fromCache:s.metadata.fromCache,known,hasPendingWrites:s.metadata.hasPendingWrites}}};
/* The whole lists that this phone has had from the database itself. Only for those does an empty copy on the phone mean that there was
   nothing in them (metadata.known); otherwise it means that the phone never had them. A new family link starts afresh (tag). */
let had=new Set,tag='';
const hadNow=()=>{const h=mem.get('had').split(' ');return h[0]===tag?h.slice(1):[]}; // (another planner that is open on this phone writes here too)
const remember=c=>{if(c&&!had.has(c)){had=new Set([...hadNow(),...had,c]);mem.set('had',[tag,...had].join(' '))}};
/* A change is finished when the database has it. With no signal that can take hours, so after a moment it also counts as finished
   when it is safely kept on the phone, and the line at the bottom says it has not gone out yet. */
async function out(p,v,was){
  watchOut();let done=false,told=false; // told: the page has been told that it is saved
  const sent=p.then(()=>{done=true},e=>{
    done=true;const gone=e?.code==='not-found';if(e?.code==='permission-denied')refused();
    // (what was only checked off or moved here, and deleted there, needs no words. Nor does a row that gets less (q) because a dinner has left the week,
    // nor the servings of a dinner that is gone)
    if(told&&!(gone&&(v?.done===true||v&&'q'in v||Object.keys(v||{}).every(k=>['pos','listed','sent','again','serves'].includes(k)))))Promise.resolve(was).then(w=>wasLost(v,gone,w));
    throw code(e)});
  if(!kept)return sent;
  sent.catch(()=>{});
  return Promise.race([sent,wait(noSignal()?60:1300).then(()=>{told=true;if(!done)behind=true})]);
}
/* an answer from the database itself if it comes soon, otherwise from the copy on the phone */
const read=async(q,none)=>{
  try{return await late(q.get({source:'server'}),noSignal()?400:4000)}catch(e){if(e?.code==='permission-denied'){refused();throw code(e)}}
  try{return await q.get({source:'cache'})}catch{return none}
};
/* News about a list (c: its name, when it is a whole list). The copy on the phone comes first and may be old, or empty because this
   phone never had one. So it is held back for a few seconds while the database itself answers, and shown only if that takes long. An
   empty one is held back longest, but it comes along as soon as another list is shown from its old copy. fromCache tells the page
   which it was. */
const old=new Set,held=new Set;let oldTimer=0,some=false; // old: the lists on the screen that have no connection now. held: those still held back. some: an old copy with something in it is on the screen
/* a page that opens with an old copy says so at once; one that loses its connection for a moment does not */
function oldNews(id,yes,first){
  yes?old.add(id):old.delete(id);
  if(!old.size){clearTimeout(oldTimer);oldTimer=0;some=false;return say('old','')}
  const none=()=>say('old','No connection just now. You see what this phone last knew.');
  if(first&&!why.old)noSignal()?none():say('old','Still connecting. You see what this phone last knew.');
  oldTimer||=setTimeout(none,3500);
}
function listen(q,next,fail,c){
  let told=false,cached=null,shown,timer=0;const id={};
  const tell=s=>{
    clearTimeout(timer);timer=0;held.delete(go);const first=!told;told=true;shown=s.metadata.fromCache;if(!shown&&kept)remember(c);
    oldNews(id,shown,first);next(many(s,!!c&&kept&&had.has(c)));
    if(shown&&s.docs.length&&!some){some=true;[...held].forEach(f=>f())}
  };
  const go=()=>{clearTimeout(timer);timer=0;held.delete(go);if(!told||!shown)tell(cached)};
  let stop;
  const start=()=>{stop=q.onSnapshot({includeMetadataChanges:true},s=>{
    if(!s.metadata.fromCache){if(!told||shown||s.docChanges().length)tell(s);else{clearTimeout(timer);timer=0}return}
    if(told&&s.docChanges().length){tell(s);return} // a change made here
    cached=s;if(!timer){timer=setTimeout(go,told?6000:noSignal()||some?300:s.docs.length?2500:8000);if(!told)held.add(go)}
  },e=>{
    clearTimeout(timer);timer=0;held.delete(go);
    if(e?.code==='permission-denied'){oldNews(id,false);refused();return fail?.(code(e))}
    // refused only for now (the free limit of the day, say): the copy on the phone stays on the screen, and it asks again every minute
    if(cached&&!told)tell(cached);else if(told&&!shown){shown=true;oldNews(id,true)}
    timer=setTimeout(()=>{timer=0;start()},60000);
  })};
  start();return()=>{clearTimeout(timer);held.delete(go);oldNews(id,false);stop()};
}
const query=(q,c)=>({get:()=>read(q).then(s=>{if(!s)throw{code:'unavailable'};return many(s)}),onSnapshot:(next,fail)=>listen(q,next,fail,c)});
function database(k){
  tag=k.slice(0,4);had=new Set(hadNow());
  const at=p=>{const[c,id]=p.split('/');return home(k).collection(c).doc(id)};
  const doc=p=>{const r=at(p);return{
    id:r.id,path:p,
    get:()=>read(r).then(d=>d?oneDoc(d):{id:r.id,exists:false,data:()=>undefined,metadata:{fromCache:true,hasPendingWrites:false}}),
    set:async v=>out(r.set(plain(v)),v),update:async v=>{const was=r.get({source:'cache'}).then(d=>d.data(),()=>null);return out(r.update(plain(v)),v,was)},delete:async()=>out(r.delete()),
    /* for a page that keeps whole documents: it sends only the fields that are different, so an old copy on this phone never wipes out what the
       other phone wrote meanwhile. lists: the fields that hold separate things under their names; those are compared one by one. must: only when it is
       still there, or half of something that the other phone deleted would come back (not together with lists). tied: {path, up}, another entry that has
       to be there still, or this change is refused as well (that entry's own change went before, and tells what was lost) */
    change:async(was,v,lists=[],must=false,tied=null)=>{
      const F=firebase.firestore,d={},parts=[];
      const differ=(a,b,into,at)=>{for(const f of new Set([...Object.keys(a),...Object.keys(b)]))if(JSON.stringify(a[f])!==JSON.stringify(b[f])){
        if(!at.length&&lists.includes(f)&&a[f]&&b[f])differ(a[f],b[f],into[f]={},[f]);
        else{into[f]=f in b?b[f]:F.FieldValue.delete();parts.push(new F.FieldPath(...at,f))}}};
      differ(plain(was),plain(v),d,[]);
      if(parts.length&&tied){const both=fs.batch();both.update(at(tied.path),plain(tied.up));both.set(r,d,{mergeFields:parts});return out(both.commit(),{},was)}
      if(parts.length)return out(must?r.update(d):r.set(d,{mergeFields:parts}),d,was)}}};
  return{doc,collection:c=>{const q=home(k).collection(c);return{...query(q,c),doc:id=>doc(c+'/'+id),where:(f,op,v)=>query(q.where(f,op,v))}}};
}
let base=null;
async function open(){
  if(!PROJECT||PROJECT.startsWith('__'))return null;
  const c=await chosen;if(!c.key)return null;
  // without signal the script that talks to the database may not be here yet: keep trying, and at once when the signal is back
  for(let n=1;;n++)try{await sdk();break}catch{await Promise.race([wait(Math.min(15,2*n)*1000),new Promise(r=>addEventListener('online',r,{once:true}))])}
  watchOut();
  // (a phone that is full opens the lists without its own copy, so what still waits in there cannot be seen or sent)
  if(!kept&&mem.get('waits'))say('lost','Something written on this phone earlier has not gone out yet, and it cannot be reached now. The phone may be full: make some room on it, then open this page again. <button>Close</button>');
  return database(c.key);
}
window.claude={use:n=>n==='db'?base||=open():Promise.resolve(null)};
/* what still waits on this phone also goes out while only the front page is open, and the line at the bottom shows there too */
if(front)chosen.then(c=>{if(c.key)window.claude.use('db').catch(()=>{})});

/* ---------- coming back ----------
   A phone puts a page to sleep, and the connection may be dead without anyone being told. After a while away it is made afresh. */
let left=0,again=0,copyist=null,newer=false,typed=false; // copyist: sw.js, which keeps the copy of the pages. newer: it has fetched a newer version of them. typed: something was typed on this page, and it may not be saved yet
addEventListener('input',()=>{typed=true},true);
/* the phone can also take away the place where the copy is kept, and then nothing works until the page is loaded again */
function fresh(){try{if(Date.now()-(sessionStorage.getItem('family-fresh')||0)<60000)return;sessionStorage.setItem('family-fresh',Date.now())}catch{return}location.reload()}
function back(){
  if(document.visibilityState==='hidden'){left||=Date.now();return}
  const away=left?Date.now()-left:0;left=0;if(away<15000)return;
  if(newer&&!typed&&(kept||!why.unsent)&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName))return location.reload();
  copyist?.update().catch(()=>{});
  anew();
}
function anew(){
  if(!fs||again)return;
  again=setTimeout(async()=>{ // (a request made in the very first moment can hang)
    try{await fs.disableNetwork();await fs.enableNetwork()}catch{fresh()}
    again=0},400);
}
/* The connection can also die without a word while the page is in view (in a big store, say), and Google's script takes minutes to notice. So
   it gets a small question now and then. Without an answer the connection is made afresh, and if that fails the line at the bottom appears. */
setInterval(async()=>{
  if(!fs||document.visibilityState==='hidden'||why.old||navigator.onLine===false)return;
  try{const c=await chosen;await late(home(c.key).collection('family').doc('hello').get({source:'server'}),8000)}catch(e){if(e?.code==='unavailable')anew()}
},45000);
document.addEventListener('visibilitychange',back);addEventListener('pageshow',e=>{
  // the Back button can bring a page back from the phone's memory. On an iPhone the database script has shut itself down for good by then, without a word
  if(e.persisted&&apple&&opening)location.reload();else back();
});

/* ---------- for the pages ---------- */
const NAMES=['recipes','plan','checks','lists','items','home','state','log','own','facts','orders','todo'];
window.Family={
  root:ROOT,
  words:{shut:'Check your connection, then close this page and open it again. If that does not help, open your family link again.',none:'Open your family link first, then it can be saved.',access:'Your family link does not work any more. Ask for the new one.',lost:'Check your connection and try again.'},
  /* for the front page: {state: 'open', 'unsure', 'refused' or 'none', key} */
  opened:()=>chosen,
  /* someone pastes a link. Gives the new state; the old secret is kept unless the new one works */
  async enter(t){const k=keyIn(t);if(!k)return{state:'unreadable',key:''};inAddress=k;say('dead','');mem.set('ok',mem.get('ok')===k?k:'');return chosen=choose()},
  link:k=>location.origin+ROOT+'#k='+k,
  /* everything the family has stored, as one plain object */
  async copy(){
    const c=await chosen;if(!c.key)throw{code:'unavailable'};await sdk();const all={};
    for(const n of NAMES){const s=await late(home(c.key).collection(n).get({source:'server'}),20000);all[n]=Object.fromEntries(s.docs.map(d=>[d.id,d.data()]))}
    return{made:new Date().toISOString(),all};
  }};
/* a page opened without a secret goes to the front page, which asks for the family link. The problem solver stays open: help comes first */
if(!stay)chosen.then(c=>{if(c.state==='none'||c.state==='refused')location.replace(ROOT)});
if('serviceWorker'in navigator&&isSecureContext){
  if(navigator.serviceWorker.controller)navigator.serviceWorker.addEventListener('controllerchange',()=>{newer=true});
  addEventListener('load',()=>navigator.serviceWorker.register(ROOT+'sw.js').then(r=>{copyist=r},()=>{}));
}
/* the way back to the front page carries the secret, so an icon made there has it from the first moment */
chosen.then(c=>whenBody(()=>{const a=document.getElementById('allp');if(a&&c.key&&!edge)a.href=ROOT+'#k='+c.key}));
try{navigator.storage?.persist?.()}catch{}
})();
