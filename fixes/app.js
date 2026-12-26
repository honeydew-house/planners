'use strict';
/* What the newer family pages share: small helpers, the message bar with Undo, careful redrawing, and saving.
   The page itself needs <main id="main">, <dialog id="dlg"> and <div id="toast" role="status" hidden>. */
const App=(()=>{
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const clone=v=>JSON.parse(JSON.stringify(v));
const two=n=>String(n).padStart(2,'0');
const day=(d=new Date)=>d.getFullYear()+'-'+two(d.getMonth()+1)+'-'+two(d.getDate());
const MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
/* 2026-12-22 becomes "Dec 22", with the year when it is another year */
const nice=s=>{const[y,m,d]=String(s||'').split('-').map(Number);return MONTHS[m-1]&&d?MONTHS[m-1]+' '+d+(y===new Date().getFullYear()?'':', '+y):''};
const issued=new Set;
/* a new id: a letter, the time, then four random characters */
function newId(p){let id;do id=p+Date.now().toString(36)+Math.random().toString(36).slice(2,6).padEnd(4,'0');while(issued.has(id));issued.add(id);return id}
/* things remembered on this phone or computer only; the page works the same if that memory is missing */
const memory=name=>({get(k){try{return JSON.parse(localStorage.getItem(name+'-'+k))}catch{return null}},set(k,v){try{v==null?localStorage.removeItem(name+'-'+k):localStorage.setItem(name+'-'+k,JSON.stringify(v))}catch{}}});

/* ---------- the message bar ---------- */
let undo=null,timer=0;
/* An open keyboard lies over the bottom of the page on a phone, and the bar with it. While it is open the bar stands at the top of what can be seen */
{const v=window.visualViewport,f=()=>{$('#toast').style.cssText=document.documentElement.clientHeight-v.height>120?'bottom:auto;top:'+(v.offsetTop+8)+'px':''};if(v)for(const e of['resize','scroll'])v.addEventListener(e,f)}
function toast(t,back,ms=back?10000:5000){
  const e=$('#toast');e.innerHTML='<span>'+esc(t)+'</span>'+(back?'<button id="undo">Undo</button>':'');undo=back||null;e.hidden=false;clearTimeout(timer);
  const end=()=>{if(e.contains(document.activeElement))timer=setTimeout(end,1000);else hush()}; // it stays while someone is on it
  timer=setTimeout(end,ms);
}
function hush(){clearTimeout(timer);undo=null;$('#toast').hidden=true}
/* An Undo that gives false could not be saved, and why is already in the bar. It stays on offer there for a minute, or what it
   would bring back is lost for good. */
document.addEventListener('click',async ev=>{
  if(!ev.target.closest('#undo'))return;
  const f=undo,a=document.activeElement;hush();shift(); // the bar goes away, and what was under it comes under the finger
  if(!a?.matches('input,textarea')){const m=$('#main h2')||$('#main');m.tabIndex=-1;m.focus({preventScroll:true})} // the keyboard and a screen reader need a new place
  if(await f?.()===false)toast($('#toast span').textContent,f,60000);
});

/* ---------- taps ----------
   When rows move or another page comes up, the second half of a double tap must not land on what is now under the finger. */
let moved=-1e4;
const shift=()=>{moved=performance.now()};
// (detail is 0 when a click comes from the keyboard, such as Enter in the add box: those are never a double tap)
document.addEventListener('click',ev=>{if(ev.detail&&performance.now()-moved<400){ev.preventDefault();ev.stopImmediatePropagation()}},true);

// Enter held down a little too long presses a button once: not over and over, and not also the button that has the keyboard next
document.addEventListener('keydown',ev=>{if(ev.repeat&&ev.key==='Enter'&&ev.target.closest('button,a,summary'))ev.preventDefault()});

/* ---------- the one dialog ---------- */
let typed=false; // something was typed or chosen in it
document.addEventListener('input',ev=>{if(ev.target.closest('#dlg'))typed=true});
function show(label,html){const d=$('#dlg');typed=false;d.setAttribute('aria-label',label);d.innerHTML=html;if(!d.open)d.showModal();d.scrollTop=0;shift()}
function close(){const d=$('#dlg');if(d.open){d.close();shift()}}
/* A Close button closes it, and so does a press on the dark part around it. Two such presses do not, or what was typed would be lost: one that
   began inside (someone chooses words with the mouse and lets go outside), and any once something was typed. (The edge of the box counts as
   the dialog too, so look where it was.) */
let from=null;
document.addEventListener('pointerdown',ev=>{from=ev.target},true);
document.addEventListener('click',ev=>{
  const d=$('#dlg'),r=d.getBoundingClientRect(),dark=ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom;
  if(ev.target.closest('[data-close]')||ev.target===d&&dark&&!typed&&(!from||from===d))close();
  from=null;
});

/* ---------- careful redrawing ----------
   A part of the page is made as text, then only what is different is changed on the screen, so the box someone is typing in, the
   button under a finger, opened sections and the scroll position stay as they are. Things with an id are matched by it.
   Whatever a person types must be kept by the page and drawn from there, or the next redraw takes it away. */
function morph(a,b){
  if(a.nodeType!==1){if(a.data!==b.data)a.data=b.data;return}
  for(const x of [...a.attributes])if(!b.hasAttribute(x.name)&&!(a.tagName==='DETAILS'&&x.name==='open'))a.removeAttribute(x.name);
  for(const x of b.attributes)if(a.getAttribute(x.name)!==x.value)a.setAttribute(x.name,x.value);
  if(a.tagName==='TEXTAREA'){if(a.value!==b.value)a.value=b.value;return}
  const byId=new Map([...a.children].filter(e=>e.id).map(e=>[e.id,e])),wanted=new Set([...b.children].map(e=>e.id).filter(Boolean));let at=a.firstChild;
  for(const n of [...b.childNodes]){
    while(at&&at.id&&!wanted.has(at.id)){const x=at;at=at.nextSibling;x.remove()}
    const m=n.id?byId.get(n.id):at&&!at.id&&at.nodeName===n.nodeName?at:null;
    if(!m||m.nodeName!==n.nodeName)a.insertBefore(n,at);
    else{if(m===at)at=at.nextSibling;else a.insertBefore(m,at);morph(m,n)}
  }
  while(at){const x=at;at=at.nextSibling;x.remove()}
  if(a.tagName==='INPUT'&&/checkbox|radio/.test(a.type)){const c=b.hasAttribute('checked');if(a.checked!==c)a.checked=c}
  else if((a.tagName==='INPUT'||a.tagName==='SELECT')&&a.value!==b.value)a.value=b.value;
}
function paint(box,html){
  if(box._h===html)return;box._h=html;
  const t=document.createElement(box.tagName);t.innerHTML=html;for(const x of [...box.attributes])t.setAttribute(x.name,x.value);
  const a=document.activeElement;morph(box,t);
  if(a!==document.activeElement&&box.contains(a))a.focus({preventScroll:true}); // moving a row takes the keyboard off it
}

/* ---------- saving ----------
   srv is the last thing the database told us, pend holds the changes made here that are still on their way, and what the page shows
   is always srv with pend laid over it. So a change shows at once, news from the other phone never wipes it out, and a change that
   is refused simply drops away.
   One change is {c: collection, id, and one of  set: the whole document,  up: only the fields to change,  del: true}. */
/* A line at the bottom while a change is taking long to save, so nobody closes the page with it still on its way. One tap is one
   change, however much it writes, and the connection is only blamed when nothing at all has been saved for a while. When nothing is
   on its way, it says that the page shows an old copy. (The family site has its own line for that.) */
const strip=document.createElement('p');strip.id='wait';strip.hidden=true;strip.setAttribute('role','status');document.body.append(strip);
let taps=0,since=0,saved=0,aged=0,clock=0; // since: when the oldest change was made. saved: when something was last saved. aged: since when an old copy is on the screen
function line(){
  const now=Date.now();let t='';
  if(taps&&now-since>=1500)t='Not saved yet: '+taps+(taps===1?' change':' changes')+'. '+(now-saved<8000?'Keep this page open.':'Check your connection, and keep this page open.');
  else if(!taps&&aged&&now-aged>=2500)t=(now-aged<12000?'Still connecting.':'No connection just now.')+' You see what this phone last knew.';
  if(strip.textContent!==t)strip.textContent=t;strip.hidden=!t;
  if(!taps&&!aged){clearInterval(clock);clock=0}else clock||=setInterval(line,500);
}
const waiting=n=>{if(n>0&&!taps)since=saved=Date.now();taps+=n;line()};
const old=yes=>{aged=yes&&!window.Family?aged||Date.now():0;line()};
const flat=v=>v&&typeof v==='object'?Array.isArray(v)?'['+v.map(flat)+']':'{'+Object.keys(v).sort().map(k=>k+':'+flat(v[k]))+'}':JSON.stringify(v)+''; // the same text whatever order the fields are in
const WORDS={shut:'Sign in to Claude, check your connection, then close this page and open it again.',none:'Not saved: sign in to Claude to make changes.',access:'You need edit access to this page.',lost:'Check your connection and try again.',gone:'It was just deleted on the other phone.',...window.Family?.words};
function store(names,show){
  const draw=()=>{try{show()}catch(e){setTimeout(()=>{throw e})}}; // a mistake while drawing must not stop a save
  const srv={},got={},stale={};names.forEach(c=>srv[c]={});
  let db=null,data=clone(srv),pend=[],chain=Promise.resolve(),busy=null;
  /* state: opening, ready, failed (cannot be reached), or none (this view has nowhere to save).
     lost: it was open and has stopped hearing news, so what is on the screen may be old */
  const S={state:'opening',error:'',lost:false,all:c=>data[c],get:(c,id)=>Object.hasOwn(data[c],id)?data[c][id]:undefined};
  const lay=(t,o)=>{const m=t[o.c];if(o.del)delete m[o.id];else if(o.set)m[o.id]=clone(o.set);else if(m[o.id])m[o.id]={...m[o.id],...clone(o.up)}};
  const rebuild=()=>{const t={};names.forEach(c=>t[c]={...srv[c]});pend.forEach(o=>lay(t,o));data=t};
  async function write(o){
    const d=db.doc(o.c+'/'+o.id);
    if(o.del)return d.delete();
    if(o.set)return d.set(clone(o.set));
    try{return await d.update(clone(o.up))}catch(e){
      // the database refuses in the same words when you may only look and when it was just deleted on the other phone, so look which it is
      if(e?.code!=='invalid_argument'||(await d.get()).exists)throw e;
      delete srv[o.c][o.id];throw{code:'gone'};
    }
  }
  /* saves the changes one after another; true when all of them are saved. When not, the reason has been shown and is in S.error */
  S.change=ops=>{
    if(!ops.length)return Promise.resolve(true);
    if(!db){toast(S.error=S.state==='opening'?'Still opening. Try again in a moment.':S.state==='none'?WORDS.none:WORDS.shut);return Promise.resolve(false)}
    pend.push(...ops);waiting(1);rebuild();draw();
    return chain=chain.then(async()=>{for(const o of ops){
      busy={c:o.c,id:o.id,o,was:flat(srv[o.c][o.id]),heard:false};await write(o);saved=Date.now();
      if(!busy.heard)lay(srv,o); // when news about it came in the meantime, that news is the newest: the other phone may have changed it again
      else if(!busy.ours)await Promise.race([new Promise(r=>busy.next=r),new Promise(r=>setTimeout(r,2000))]); // unless what we saved is not in it yet: then ours stays on the screen until the next news
    }}).then(()=>true,e=>{
      toast(S.error='That did not save. '+(e?.code==='gone'?WORDS.gone:e?.code==='invalid_argument'?WORDS.access:WORDS.lost));return false;
    }).then(ok=>{busy=null;pend=pend.filter(o=>!ops.includes(o));waiting(-1);rebuild();draw();return ok});
  };
  /* one subscription for each collection, for as long as the page is open */
  S.open=async()=>{
    const slow=setTimeout(()=>{if(S.state==='opening'){S.state='failed';draw()}},12000);
    try{db=await window.claude?.use('db')||null}catch{}
    if(!db){clearTimeout(slow);S.state='none';return draw()}
    const lost=()=>{clearTimeout(slow);if(S.state==='ready')S.lost=true;else S.state='failed';draw()};
    for(const c of names)db.collection(c).onSnapshot(s=>{
      const m=s.metadata||{};
      /* The first thing to come can be the copy this phone kept from an earlier visit (fromCache). It is shown when there is something in it.
         When there is nothing in it, or only what was just added here, it proves nothing: the list may have been filled since, or this phone
         never had it. So the page goes on saying that it is opening. (known: the family site knows for sure whether this phone has had the whole list. If not, what is in the copy is only a part: things added here) */
      if(m.fromCache&&!m.known&&!got[c]&&('known'in m||!s.docs.some(d=>!d.metadata?.hasPendingWrites)))return;
      srv[c]={};s.docs.forEach(d=>srv[c][d.id]=d.data());got[c]=1;stale[c]=!!m.fromCache;old(names.some(n=>stale[n]));
      if(busy?.c===c){
        const d=srv[c][busy.id],{o}=busy;if(flat(d)!==busy.was)busy.heard=true;
        if(o.del?!d:d&&Object.entries(o.up||o.set).every(([k,v])=>flat(d[k])===flat(v)))busy.ours=true;
        busy.next?.();
      }
      rebuild();
      if(names.every(n=>got[n])){clearTimeout(slow);S.state='ready'}
      draw();
    },lost);
  };
  return S;
}
return{$,esc,clone,day,nice,newId,memory,toast,hush,shift,show,close,paint,store,words:WORDS};
})();
