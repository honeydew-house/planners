/* Keeps a copy of the pages on the phone, so they also open where there is no signal. With signal the newest pages always win.
   build.js fills in the version and the list of files; a new version throws the old copy away. The family's lists are not kept here. */
const VERSION='a704052e',FILES=["./","./family-db.js?v=930913d6","./fixes/","./fixes/app.css?v=d8ad5c81","./fixes/app.js?v=7d8789c3","./fixes/fixes.js?v=e77c2a72","./fixes/header.jpg?v=9aa4bbc6","./fixes/match.js?v=d1faf319","./fixes/tools.webp?v=a357074a","./home/","./home/header.jpg?v=0e4e76c8","./home/jobs.js?v=a2035975","./home/plan.js?v=2931d054","./icon-180.png?v=69a7153b","./icon-192.png?v=86ac004d","./meals/","./meals/header.jpg?v=2a693099","./melons/","./melons/app.css?v=db5d3d3c","./melons/app.js?v=7d8789c3","./melons/header.jpg?v=7ddabfe2","./melons/melons.webp?v=01469ae1","./qr.js?v=2c3174f0"],LIBS=['https://www.gstatic.com/firebasejs/13.5.1/firebase-app-compat.js','https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore-compat.js'];
const OURS=new URL('./',location).pathname,NOW='planners-'+VERSION,KEEP='planners-shared'; // KEEP: the fonts and the database script, which are the same for every version
self.addEventListener('install',e=>e.waitUntil((async()=>{
  await(await caches.open(NOW)).addAll(FILES.map(f=>new Request(f,{cache:'reload'})));
  const k=await caches.open(KEEP);for(const f of LIBS)if(!await k.match(f))await k.add(new Request(f,{mode:'cors',credentials:'omit'})).catch(()=>{});
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const n of await caches.keys())if(n.startsWith('planners-')&&n!==NOW&&n!==KEEP)await caches.delete(n);
  await self.clients.claim();
})()));
/* a page: from the web if it answers within three seconds, otherwise the copy */
async function page(r){
  const web=fetch(r).catch(()=>null),kept=await(await caches.open(NOW)).match(r,{ignoreSearch:true});
  if(!kept)return await web||Response.error();
  const x=await Promise.race([web,new Promise(ok=>setTimeout(ok,3000))]);
  return x&&(x.ok||x.type==='opaqueredirect')?x:kept;
}
/* everything else has its version in its address, so a copy is as good as the original */
async function part(r,name){
  const c=await caches.open(name),kept=await c.match(r);if(kept)return kept;
  // Google's files are asked for in the open way, because only then can it be seen whether the answer is the file or an error page, which must not be kept
  const x=await(name===KEEP?fetch(new Request(r.url,{mode:'cors',credentials:'omit'})).catch(()=>fetch(r)):fetch(r));if(x.ok)c.put(r,x.clone()).catch(()=>{});return x;
}
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  if(u.origin===location.origin){if(u.pathname.startsWith(OURS)&&u.pathname!==OURS+'sw.js')e.respondWith(r.mode==='navigate'?page(r):part(r,NOW))}
  else if(/^https:\/\/(www\.gstatic\.com\/firebasejs|fonts\.googleapis\.com|fonts\.gstatic\.com)\//.test(r.url))e.respondWith(part(r,KEEP));
});
