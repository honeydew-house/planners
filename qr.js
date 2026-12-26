'use strict';
/* Draws a QR code (the square a phone's camera can read) for a text of up to 106 letters. Follows ISO 18004: byte mode, error level M,
   sizes 1 to 6. QR.make(text) gives rows of true (dark) and false; QR.svg(text) gives a picture. */
const QR=(()=>{
const EC=[0,10,16,26,18,24,16],BLOCKS=[0,1,1,1,2,2,4],WORDS=[0,16,28,44,64,86,108]; // for each size: checking words in a block, blocks, data words in all
const EXP=[],LOG=[];for(let i=0,x=1;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x>255)x^=0x11d}
const times=(a,b)=>a&&b?EXP[(LOG[a]+LOG[b])%255]:0;
function check(data,n){ // the checking words for one block
  let g=[1];for(let i=0;i<n;i++){const h=[...g,0];g.forEach((c,j)=>h[j+1]^=times(c,EXP[i]));g=h}
  const r=[...data,...Array(n).fill(0)];data.forEach((_,i)=>{const f=r[i];if(f)g.forEach((c,j)=>r[i+j]^=times(c,f))});
  return r.slice(data.length);
}
function words(text){
  const b=[...new TextEncoder().encode(text)],v=WORDS.findIndex(w=>w>=b.length+2);if(v<1)throw Error('too long for a QR code');
  const bits=[0,1,0,0];const put=(x,n)=>{for(let i=n-1;i>=0;i--)bits.push(x>>i&1)};
  put(b.length,8);b.forEach(x=>put(x,8));for(let i=0;i<4&&bits.length<WORDS[v]*8;i++)bits.push(0);while(bits.length%8)bits.push(0);
  const d=[];for(let i=0;i<bits.length;i+=8)d.push(parseInt(bits.slice(i,i+8).join(''),2));for(let p=0xec;d.length<WORDS[v];p^=0xec^0x11)d.push(p);
  const size=WORDS[v]/BLOCKS[v],parts=Array.from({length:BLOCKS[v]},(_,i)=>d.slice(i*size,i*size+size)),checks=parts.map(p=>check(p,EC[v])),out=[];
  for(let i=0;i<size;i++)parts.forEach(p=>out.push(p[i]));for(let i=0;i<EC[v];i++)checks.forEach(p=>out.push(p[i]));
  return{v,out};
}
const MASKS=[(r,c)=>(r+c)%2,(r)=>r%2,(r,c)=>c%3,(r,c)=>(r+c)%3,(r,c)=>((r>>1)+(c/3|0))%2,(r,c)=>r*c%2+r*c%3,(r,c)=>(r*c%2+r*c%3)%2,(r,c)=>((r+c)%2+r*c%3)%2];
function draw({v,out},mask){
  const n=17+4*v,m=Array.from({length:n},()=>Array(n)),set=(r,c,x)=>{if(r>=0&&c>=0&&r<n&&c<n)m[r][c]=!!x};
  for(const[a,b]of[[0,0],[0,n-7],[n-7,0]])for(let r=-1;r<8;r++)for(let c=-1;c<8;c++){const d=Math.max(Math.abs(r-3),Math.abs(c-3));set(a+r,b+c,d!==2&&d<4)} // the three big corners
  if(v>1){const p=n-7;for(let r=-2;r<3;r++)for(let c=-2;c<3;c++)set(p+r,p+c,Math.max(Math.abs(r),Math.abs(c))!==1)} // the small one
  for(let i=8;i<n-8;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
  let f=mask<<10;for(let i=14;i>9;i--)if(f>>i&1)f^=0x537<<i-10;f=(mask<<10|f)^0x5412; // which mask was used (level M is 00)
  for(let i=0;i<15;i++){const x=f>>i&1;set(i<6?i:i<8?i+1:n-15+i,8,x);set(8,i<8?n-1-i:i<9?7:14-i,x)}
  set(n-8,8,1);
  let k=0,up=true;for(let c=n-1;c>0;c-=2){if(c===6)c--;for(let i=0;i<n;i++)for(const x of[c,c-1]){const r=up?n-1-i:i;if(m[r][x]!==undefined)continue;m[r][x]=!!((out[k>>3]??0)>>7-k%8&1)!==(MASKS[mask](r,x)===0);k++}up=!up}
  return m;
}
/* how hard a drawing is to read; the easiest of the eight is used */
function hard(m){
  const n=m.length;let p=0,dark=0;const lines=[...m,...m.map((_,c)=>m.map(r=>r[c]))];
  for(const l of lines){let run=1;for(let i=1;i<=n;i++){if(i<n&&l[i]===l[i-1])run++;else{if(run>4)p+=run-2;run=1}}
    const s=l.map(x=>x?1:0).join('');for(let i=s.indexOf('1011101');i>=0;i=s.indexOf('1011101',i+1))if(s.slice(Math.max(0,i-4),i).padStart(4,'0')==='0000'||s.slice(i+7,i+11).padEnd(4,'0')==='0000')p+=40}
  for(let r=0;r<n;r++)for(let c=0;c<n;c++){dark+=m[r][c];if(r&&c&&m[r][c]===m[r-1][c]&&m[r][c]===m[r][c-1]&&m[r][c]===m[r-1][c-1])p+=3}
  return p+Math.floor(Math.abs(dark*20/(n*n)-10))*10;
}
const make=(text,mask)=>{const w=words(text);return mask==null?[0,1,2,3,4,5,6,7].map(i=>draw(w,i)).sort((a,b)=>hard(a)-hard(b))[0]:draw(w,mask)};
const svg=text=>{const m=make(text),n=m.length+8;return`<svg viewBox="0 0 ${n} ${n}" role="img" aria-label="The square to point a camera at" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${n}v${n}H0z"/><path fill="#000" d="${m.map((l,r)=>l.map((x,c)=>x?`M${c+4} ${r+4}h1v1h-1z`:'').join('')).join('')}"/></svg>`};
return{make,svg};
})();
if(typeof module!=='undefined')module.exports=QR;
