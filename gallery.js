/* Other work: the galleries on the homepage, one section each, and the viewer that opens a picture large.
   To add a picture: put the file in the category's folder and add a line below:
   [file number, width, height, [halo colour], [core colour], 'alt text', 'title (optional)']
   Files are <folder>/01.jpg for the grid. With big:true there is also a larger <folder>/01-l.jpg for the viewer
   (big:[0] = only those file numbers).
   A category with `works` shows one work at a time, side by side, to swipe through. Each work has its name in `series` and
   optional `info` lines (material, size). split:true puts its installation view, file 00, on the left under
   its name and the single pictures on the right; otherwise its pictures stand together in one row.
   bare:true shows neither numbers nor picture titles.
   A category with a `book` shows it page by page, and the viewer turns through the whole book. */
{
const CATS=[
{id:'illustration',title:'Illustration',big:true,bare:true,items:[
[1,1640,2360,[.52,.67,.87],[.21,.45,.75],'A giant face looks in through an open window on a blue wall'],
[4,2360,1640,[.53,.62,.89],[.23,.32,.73],'A small house resting on a violet face like a landscape, under yellow light'],
[2,1194,1608,[.99,.46,.37],[.94,.16,.02],'A hand reaches toward a butterfly resting on the eye of a face lying back, on red'],
[11,2360,1640,[.84,.52,.55],[.63,.22,.22],'Masked figures before a red patterned wall and a blue moon'],
[5,1179,1473,[.57,.6,.79],[.43,.35,.61],'A purple figure with a crescent-shaped mask among ornamental panels'],
[6,1598,1602,[.55,.71,.81],[.29,.53,.67],'Seen through a dark car window, a mail carrier cycles past a green postbox as letters fly'],
[12,1192,1602,[.61,.55,.86],[.33,.23,.73],'A figure plays an upright piano at the end of a violet hallway'],
[16,3840,2160,[.55,.72,.81],[.26,.52,.69],'A figure on a bright path of water between gravestones and sunken boats'],
[14,1640,2360,[.38,.59,.98],[0,.3,.91],'A woman in an arched doorway with glowing blue foxes','狐妖'],
[9,3053,2295,[.71,.71,.65],[.3,.41,.5],'A person stands at a piano in a room of long light, in blue and yellow strokes'],
[10,750,1200,[.47,.68,.89],[.24,.44,.72],'A child rides a translucent whale-like drop through night clouds above city lights'],
[7,1596,1608,[.63,.73,.65],[.4,.56,.43],'A pale figure leaning over a plate, in muted green'],
[17,2598,3792,[.6,.71,.8],[.31,.49,.65],'Watercolour of a face dissolving into ribbons and flowers'],
[3,2360,1640,[.48,.58,.88],[.18,.33,.78],'A glowing carousel in deep blue, with bubbles and watching eyes','Carousel'],
[8,1640,2360,[.38,.81,.98],[.03,.62,.85],'A boat carried by clouds over a green and blue dreamscape','Hot Air Balloon'],
[15,3743,3743,[.83,.62,.53],[.57,.4,.39],'Watercolour of an eye with a long-haired figure inside the iris'],
[13,1519,1278,[.75,.73,.61],[.24,.4,.57],'Two red-haired figures on a floating rock, one in a beam of yellow light','Another Self']
]},
{id:'comics',title:'Comics',book:{dir:'comics/embers',series:'Embers of Oblivion',big:true,items:[
[1,1650,2550,[.42,.60,.92],[.14,.36,.80],'Cover of Embers of Oblivion: a long-haired woman in pale robes, a spirit cat rising behind her from a burning bowl, magnolia branches on blue'],
[2,3300,2550,[.80,.78,.82],[.42,.40,.48],'Pages 1 and 2: Lethe Village, a woman grieving, and the pagoda where painful memories are burned'],
[3,3300,2550,[.76,.79,.84],[.38,.42,.50],'Pages 3 and 4: she leaves by boat, is warned not to go, and crosses water full of eyes'],
[4,3300,2550,[.80,.79,.82],[.42,.41,.48],'Pages 5 and 6: she arrives at the incinerator holding the bowl, and hesitates'],
[5,3300,2550,[.72,.74,.80],[.34,.36,.44],'Pages 7 and 8: memories of her cat rise from the bowl, and the forgotten ones call out'],
[6,3300,2550,[.78,.79,.83],[.40,.42,.48],'Pages 9 and 10: she keeps the pain and the memory, and a cat-shaped cloud says meow']
],
// phones: the spreads cut into single pages
pages:{dir:'comics/embers/pages',big:false,items:[
[1,1100,1700,[.42,.60,.92],[.14,.36,.80],'Cover of Embers of Oblivion: a long-haired woman in pale robes, a spirit cat rising behind her from a burning bowl, magnolia branches on blue'],
[2,1100,1700,[.86,.76,.80],[.46,.38,.46],'Page 1: Lethe Village, a woman grieving over her cat'],
[3,1100,1700,[.80,.78,.82],[.42,.40,.48],'Page 2: the pagoda where painful memories are burned'],
[4,1100,1700,[.78,.80,.84],[.40,.43,.50],'Page 3: she leaves by boat and is warned not to go'],
[5,1100,1700,[.74,.77,.82],[.36,.40,.48],'Page 4: the boat crosses water full of eyes'],
[6,1100,1700,[.80,.79,.82],[.42,.41,.48],'Page 5: she arrives at the incinerator'],
[7,1100,1700,[.78,.78,.82],[.38,.38,.46],'Page 6: she holds the bowl and hesitates'],
[8,1100,1700,[.72,.74,.80],[.34,.36,.44],'Page 7: memories of her cat rise from the bowl'],
[9,1100,1700,[.72,.74,.80],[.34,.36,.44],'Page 8: the forgotten ones call out that they are the price of forgetting'],
[10,1100,1700,[.76,.77,.82],[.36,.38,.46],'Page 9: she decides she cannot discard the pain of loss'],
[11,1100,1700,[.80,.81,.85],[.42,.44,.50],'Page 10: she remembers, and a cat-shaped cloud says meow']
]}}},
{id:'sculpture',title:'Sculpture',works:[
{dir:'sculpture/praying',series:'Praying',info:['Clay, charging cables','Approx. 28 × 36 × 45 cm'],big:true,items:[
[1,1000,1086,[.84,.76,.70],[.50,.46,.44],'A clay censer with charging cables standing in the ash like incense, and two clay hands behind it']
]},
{dir:'sculpture/untitled',series:'Untitled',info:['Cardboard, tape, staples','Approx. 120 × 95 × 70 cm'],big:true,items:[
[1,3708,2780,[.86,.68,.54],[.62,.34,.18],'A figure in the courtyard under a large tree, head and shoulders hidden inside a cardboard creature'],
[2,3024,4032,[.80,.66,.58],[.50,.28,.18],'The cardboard creature half hidden behind a white staircase'],
[3,3024,4032,[.88,.66,.52],[.64,.32,.16],'The cardboard creature sitting on the steps, hands on its knees']
]},
{dir:'sculpture/traces',series:'Soft Traces',info:['Resin, fabric, aluminum foil, wool','9 × 29.7 × 21 cm'],items:[
[1,1536,1024,[.88,.80,.74],[.62,.22,.32],'Cream fabric stiffened into the shape of a curled body, with tufts of red wool']
]}
]},
{id:'photography',title:'Photography',works:[
{dir:'photography/glass',series:'Memory or Dream',split:true,big:true,items:[
[0,5406,2565,[.76,.77,.80],[.48,.50,.57],'The glass series pinned to a white wall in seven sizes'],
[1,1310,2000,[.87,.76,.75],[.72,.47,.46],'A bottle of pink lotion seen through thick glass, with small sharp squares cut into the blur'],
[2,1500,2000,[.84,.80,.75],[.66,.56,.44],'A necklace with a drop-shaped stone dissolving behind wet glass'],
[3,1500,2000,[.74,.84,.80],[.44,.63,.55],'A toothbrush seen through glass, its handle sharp in two small squares'],
[4,1500,2000,[.76,.79,.88],[.42,.48,.64],'A tube of hand cream blurred by glass, its printed code left sharp'],
[5,1500,2000,[.78,.80,.80],[.40,.43,.45],'False eyelashes at the bottom of a glass'],
[6,1257,2000,[.90,.68,.65],[.74,.30,.28],'Red lip gloss leaning inside a glass']
]},
{dir:'photography/measure',series:'Imprints of Conformity',split:true,big:true,items:[
[0,4682,3512,[.76,.76,.78],[.42,.42,.46],'Seven black and white photographs pinned in a row on a white wall'],
[1,1500,2000,[.70,.70,.72],[.28,.28,.32],'Folds of fabric under a dark clothing label, in heavy black and white grain'],
[2,1500,2000,[.70,.70,.72],[.28,.28,.32],'Soft folds under a dark embroidered shape, in black and white grain'],
[3,1500,2000,[.68,.68,.70],[.26,.26,.30],'A fold of cloth in deep shadow, in black and white grain'],
[4,1500,2000,[.76,.76,.78],[.38,.38,.42],'The end of a ruler against curved skin with small moles'],
[5,1500,2000,[.70,.70,.72],[.24,.24,.28],'A black ruler laid diagonally over blurred skin'],
[6,1500,2000,[.74,.74,.76],[.30,.30,.34],'The corner of a ruler pressed below a curve of skin'],
[7,1504,2000,[.70,.70,.72],[.24,.24,.28],'A ruler against blurred folds of skin, close up']
]},
{dir:'photography/familiarity',series:'Familiarity',split:true,big:[0],items:[
[0,3012,4016,[.74,.80,.79],[.40,.54,.52],'The six Familiarity photographs pinned in a loose cluster on a white wall'],
[1,787,525,[.70,.82,.78],[.32,.52,.46],'A jade bracelet resting on a jar of cream beside a bathroom tap'],
[2,787,525,[.62,.80,.74],[.24,.56,.44],'The green and white jade bracelet on a white ground'],
[3,787,590,[.90,.78,.73],[.66,.46,.42],'The mark of the bracelet left on a wrist'],
[4,787,525,[.66,.82,.72],[.30,.60,.44],'The bracelet very close and out of focus'],
[5,787,525,[.82,.76,.66],[.56,.50,.42],'The bracelet lying small on a stone ledge'],
[6,787,525,[.78,.80,.84],[.48,.52,.60],'The round imprint of the bracelet in white cloth']
]}
]}
];
for(const c of CATS)if(c.book){const b=matchMedia('(max-width:699px)').matches?{...c.book,...c.book.pages}:c.book;c.works=b.items.map(it=>({...b,plain:true,items:[it]}))}
const pad=n=>String(n).padStart(2,'0'),clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover: hover) and (pointer: fine)').matches;
const css=`
.gal{z-index:1;overflow:visible}
.gal .ttl{position:absolute;z-index:4;pointer-events:none;white-space:nowrap;line-height:1}
.gal .cnt{position:absolute;white-space:nowrap;font-size:15px;color:var(--ink)}
.gal .cnt{line-height:1;z-index:4;pointer-events:none}.gal .cnt b{margin-left:12px;font:300 20px/1 "Cormorant Garamond","Noto Serif SC",serif}
.gal .txt{position:absolute}.gal .txt h3{font:300 28px/1.15 "Cormorant Garamond","Noto Serif SC",serif;margin:0}.gal .txt p{font-size:13px;line-height:1.6;margin:6px 0 0;color:var(--ink)}
.gal .txt span{display:block}
.track{display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain}.track::-webkit-scrollbar{display:none}
.track.drag{scroll-snap-type:none;user-select:none;-webkit-user-select:none}
.slide{position:relative;flex:0 0 100%;height:100%;scroll-snap-align:start;scroll-snap-stop:always}
main>.gal+.gal{margin-top:clamp(90px,20vh,220px)}
.arr{position:absolute;z-index:5;display:grid;place-items:center;padding:0;border:1px solid var(--ink);border-radius:50%;background:rgba(239,236,230,.72);color:var(--ink);cursor:pointer;transition:background .3s,color .3s,opacity .3s}
.arr svg{width:42%;height:42%;fill:none;stroke:currentColor;stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round}
.arr[hidden]{display:none}@media(hover:hover){.arr:hover{background:var(--ink);color:var(--bg)}}.arr:disabled{opacity:.18;background:none;color:var(--ink);cursor:default}
.it{position:absolute;left:0;top:0;display:block;padding:0;border:0;background:none;will-change:transform;contain:layout style;cursor:pointer}
.it img{display:block;width:100%;height:100%;pointer-events:none;-webkit-user-drag:none;background:var(--h)}
.it::after{content:"";position:absolute;inset:0;box-shadow:0 24px 60px -34px rgba(40,50,110,.55);pointer-events:none}
.it .neg{position:absolute;inset:0;filter:invert(1) sepia(.25);opacity:0}
.it:focus-visible,#vw button:focus-visible,.gal a:focus-visible{outline:1px solid var(--ink);outline-offset:5px}
#veil{position:fixed;left:0;right:0;top:0;height:64px;z-index:4;pointer-events:none;background:linear-gradient(var(--bg) 60%,transparent);opacity:0;transition:opacity .4s}
main,nav,.tag,.rings{transition:opacity .45s}
.viewing main,.viewing nav,.viewing .tag,.viewing .rings,.viewing #veil{opacity:0;pointer-events:none}
#vw{position:fixed;inset:0;z-index:40;overflow:hidden;touch-action:none;cursor:zoom-out;user-select:none;-webkit-user-select:none}
#vw[hidden]{display:none}#vw .it{cursor:grab}#vw.drag,#vw.drag .it{cursor:grabbing}
#vw footer{position:absolute;left:0;right:0;bottom:0;height:64px;padding:0 22px;display:flex;justify-content:space-between;align-items:center;font-size:14px;z-index:50}
#vw .cap{display:flex;align-items:baseline;gap:14px;font-size:13px;color:var(--ink)}#vw .cap span,#vw .cap b{white-space:nowrap}#vw .cap b{font:300 22px/1 "Cormorant Garamond","Noto Serif SC",serif}
#vw .ctl{display:flex;gap:6px}#vw .ctl button{font:inherit;color:inherit;background:none;border:0;min-height:44px;min-width:36px;padding:0 10px;cursor:pointer;opacity:.75}
#vw .ctl button:hover{opacity:1}#vw .ctl button:disabled{opacity:.25}
@media(min-width:700px){#vw .ctl .arr{position:fixed;top:calc(50vh - 30px);width:52px;height:52px;min-width:0;padding:0;opacity:1;border:1px solid var(--ink)}#vw .ctl .pv{left:22px}#vw .ctl .nx{right:22px}#vw .ctl .arr:disabled{opacity:.18}}
@media(max-width:699px){#vw .cap{gap:10px}#vw .cap b{font-size:19px}#vw .ctl .arr{position:static;width:44px;height:44px;padding:0;border:1px solid var(--ink);opacity:1}#vw .ctl .arr:disabled{opacity:.18}}
#lens{position:absolute;left:0;top:0;width:210px;height:210px;border-radius:50%;z-index:45;pointer-events:none;opacity:0;transition:opacity .3s;background-repeat:no-repeat;box-shadow:0 0 0 1px rgba(255,255,255,.9),0 14px 40px -14px rgba(20,20,40,.6)}
.cur{z-index:60!important}
@media(hover:hover) and (pointer:fine){.gal .it,.arr,#vw,#vw .it,#vw button{cursor:none!important}}
@media(max-width:700px){#vw footer{padding:0 16px}}`;

const ARR=(k,l,d)=>`<button class="${k} arr" aria-label="${l}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d<0?'M20 12H4M10 6l-6 6 6 6':'M4 12h16M14 6l6 6-6 6'}"/></svg></button>`;
const slide=w=>`<div class="slide" role="group" aria-label="${w.series}">${w.plain?'':`<div class="txt"><h3>${w.series}</h3>${w.info?`<p>${w.info.map(l=>`<span>${l}</span>`).join('')}</p>`:''}</div>`}</div>`;
const html=CATS.map((c,i)=>`
<section class="gal" id="${c.id}" data-scene="${6+i}" aria-label="${c.title}"><h2 class="ttl">${c.title}</h2><div class="cnt" aria-hidden="true"></div>${c.works?`${ARR('pw','Previous',-1)}
<div class="track">${c.works.map(slide).join('')}</div>${ARR('nw','Next',1)}`:''}</section>`).join('');

const api=window.Galleries={html,links:CATS.map(c=>`<li class="go"><a href="#${c.id}">${c.title}</a></li>`).join(''),halo:[.8,.8,.9],core:[.3,.4,.7],open:false,start};

function start(){
document.head.insertAdjacentHTML('beforeend',`<style>${css}</style><link href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@300&text=%E7%8B%90%E5%A6%96&display=swap" rel="stylesheet">`);
document.body.insertAdjacentHTML('beforeend',`<div id="veil"></div><div id="vw" role="dialog" aria-modal="true" aria-label="Picture viewer" hidden><div id="lens"></div>
<footer><div class="cap" aria-live="polite"><span></span><b></b></div><div class="ctl">${ARR('pv','Previous picture',-1)}${ARR('nx','Next picture',1)}<button class="cl">Close</button></div></footer></div>`);
const main=document.querySelector('main'),veil=document.getElementById('veil'),vw=document.getElementById('vw'),lens=document.getElementById('lens'),q=s=>vw.querySelector(s);
const TOP=64,BOT=56;let sizing=false,W,H,mx=-999,my=-999,lastMove=0;

/* ---------- the grids: in the page, scrolled natively ---------- */
const C=CATS.map(c=>{const root=document.getElementById(c.id);return{...c,root,ttl:root.querySelector('.ttl'),cnt:root.querySelector('.cnt'),pw:root.querySelector('.pw'),nw:root.querySelector('.nw'),track:root.querySelector('.track'),at:0,slides:[...root.querySelectorAll('.slide')]}});
const G=C.flatMap(c=>(c.works||[c]).map((w,wi)=>{
 const sec=c.works?c.slides[wi]:c.root,g={...w,dir:w.dir||c.id,c,wi,sec,cnt:c.works?null:c.cnt,hov:-1,kbd:-1,cur:0,t0:0,unit:1};
 g.items=w.items.map(([no,w,h,halo,core,alt,title],i)=>{
  const el=document.createElement('button'),im=new Image();el.className='it';im.alt=alt;im.draggable=false;im.decoding='async';im.src=`${g.dir}/${pad(no)}.jpg`;
  el.style.setProperty('--h',`rgb(${halo.map(v=>v*255|0)})`);el.append(im);sec.append(el);
  const t={g,i,no,el,im,r:w/h,halo,core,title:title||'',hv:0};
  el.addEventListener('click',e=>{if(slid){slid=false;return}const k=e.detail>0;openView(g,k&&fine&&g.hov>=0?g.hov:i,k?e.clientX:null,e.clientY)});
  el.addEventListener('focus',()=>{if(el.matches(':focus-visible'))g.kbd=i});el.addEventListener('blur',()=>g.kbd=-1);
  return t});
 return g}));

// the heading of a category, shared by all its works
function head(){const mob=W<700,sd=Math.max(mob?16:clamp(W*.06,24,120),(W-1500)/2),fs=mob?36:clamp(W*.032,38,54),tb=TOP+(mob?14:6)+fs*.5;return{mob,sd,fs,tb,y0:tb+fs*.5+(mob?20:clamp(H*.03,16,30)),FW:W-2*sd}}
function cap(g,x,y,w){const t=g.sec.querySelector('.txt');if(!t)return 0;t.style.cssText=`left:${x}px;top:${y}px;width:${w}px`;return t.offsetHeight}
const put=(t,x,y,w,h,A)=>t.s={x:x+w/2,b:y+h/2,w,h,f:Math.max(1,Math.min(clamp(330/Math.sqrt(w*h),1.06,2.2),A*.86/h,W*.6/w))};
// a work: its pictures in one row (on phones a wide first one above the rest), the name and details under them
function layoutWork(g){
 const{mob,sd,tb,fs,y0,FW}=head(),A=H-TOP-BOT,I=g.items,gp=mob?10:clamp(W*.012,12,20),tg=mob?16:18,sum=r=>r.reduce((a,t)=>a+t.r,0);
 const rws=mob&&I.length>1?[I.slice(0,1),I.slice(1)]:[I],th=cap(g,0,0,FW),FH=mob?1e9:H-BOT-y0-(th?tg+th:0);
 const hs=rws.map(r=>Math.min(FH,(FW-gp*(r.length-1))/sum(r)));
 const full=hs.reduce((a,h)=>a+h+gp,-gp);let y=y0+(mob?0:(FH-full)/2),x0=W;
 rws.forEach((r,k)=>{const h=hs[k];let x=(W-h*sum(r)-gp*(r.length-1))/2;x0=Math.min(x0,x);r.forEach(t=>{put(t,x,y,h*t.r,h,A);t.s.f=Math.min(t.s.f,1.12);x+=h*t.r+gp});y+=h+gp});
 g.unit=hs[0]*Math.sqrt(I[0].r);g.top=tb+fs*.5+8;
 const ch=cap(g,x0,y-gp+tg,W-x0-sd);g.end=y-gp+(ch?tg+ch:0);
}
// a photography series: the installation view with its name above it on the left, the single pictures on the right in rows with flush edges
function layoutSeries(g){
 const{mob,sd,fs,tb,y0,FW}=head(),A=H-TOP-BOT,gp=mob?10:clamp(W*.012,12,20),gap=mob?gp:clamp(W*.04,30,64),FH=H-BOT-y0,[I,...S]=g.items;
 const rows=(n,w)=>{let hs=0,h0=0;const rws=[];for(let i=0;i<S.length;i+=n){const r=S.slice(i,i+n),sum=r.reduce((a,t)=>a+t.r,0),h=r.length<n&&h0?h0:(w-gp*(n-1))/sum;h0=h;rws.push({r,h});hs+=h+(i?gp:0)}return{rws,h:hs,w}};
 const fit=(n,w,h)=>{let b=rows(n,w);for(let i=0;i<4&&b.h>h;i++)b=rows(n,b.w*h/b.h);return b};
 const tg=mob?10:14,th=w=>cap(g,0,0,w);
 let iw,b,ix,iy,sx,sy,bot,cw=FW;
 if(mob){iw=Math.min(FW,H*.4*I.r);b=rows(S[0].r<1?S.length%3===1?4:3:2,FW);ix=sd;iy=y0+th(FW)+tg;sx=sd;sy=iy+iw/I.r+gp;bot=sy+b.h}
 else{
  let best=0;
  for(let k=.36;k<.43;k+=.01){const c0=FW*k,w=Math.min(c0,(FH-tg-th(c0))*I.r);if(w<120)continue;
   for(const n of[2,3,4]){if(n>2&&S.length%n===1)continue;const c=fit(n,FW-gap-c0,FH),sc=Math.sqrt(c.rws[0].h**2*S[0].r)*(.5+.5*c.rws.at(-1).r.length/n)+.3*Math.sqrt(w*w/I.r)+.12*(c.w+c0);if(sc>best){best=sc;iw=w;cw=c0;b=c}}} // no lone picture in the last row
  const lh=iw/I.r+tg+th(cw),hh=Math.max(lh,b.h),t=y0+(FH-hh)/2;ix=sd;iy=t+(hh-lh)/2+th(cw)+tg;sx=W-sd-b.w;sy=t+(hh-b.h)/2;bot=H-BOT;
 }
 g.unit=Math.sqrt(S.reduce((a,t)=>a+t.r,0)/S.length)*b.rws[0].h;g.top=tb+fs*.5+8;
 cap(g,ix,iy-tg-th(cw),cw);
 put(I,ix,iy,iw,iw/I.r,A);I.s.f=1;I.still=true; // the installation view stays put; only the single pictures enlarge
 let y=sy;b.rws.forEach(({r,h})=>{let x=sx;r.forEach(t=>{put(t,x,y,h*t.r,h,A);x+=h*t.r+gp});y+=h+gp});
 g.end=bot;
}
function layout(g){
 if(g.c.works)return g.split?layoutSeries(g):layoutWork(g);
 const mob=W<700,N=g.items.length,A=H-TOP-BOT;
 // every picture gets about the same area whatever its shape; one screen per category where that leaves them big enough
 const sd=Math.max(mob?16:clamp(W*.06,24,120),(W-1500)/2),gx=mob?14:clamp(W*.026,18,44),gy=mob?18:clamp(H*.03,16,34);
 const fs=mob?36:clamp(W*.032,38,54),tb=TOP+(mob?14:6)+fs*.5;let y=tb+fs*.5+(mob?20:clamp(H*.03,16,30)),best=null;const y0=y;
 const opts=mob?[N<3?1:N<8?2:3]:N<4?[N]:[2,3,4,5,6,7];
 for(const n of opts){
  if(n>N)continue;const rws=[];for(let i=0;i<N;i+=n)rws.push(g.items.slice(i,i+n));
  const uw=Math.min(...rws.map(r=>(W-2*sd-gx*(r.length-1))/r.reduce((a,t)=>a+Math.sqrt(t.r),0))),
   uh=(H-BOT-y-gy*(rws.length-1))/rws.reduce((a,r)=>a+Math.max(...r.map(t=>1/Math.sqrt(t.r))),0),u=mob?uw:Math.min(uw,Math.max(uh*(N<3?.82:1),112));
  const score=u*(.8+.2*rws[rws.length-1].length/n);if(!best||score>best.score)best={u,rws,score};
 }
 g.unit=best.u;g.top=tb+fs*.5+8; // pictures never move up over the title
 best.rws.forEach((r,ri)=>{
  const z=r.map(t=>[g.unit*Math.sqrt(t.r),g.unit/Math.sqrt(t.r)]),rh=Math.max(...z.map(v=>v[1])),sum=z.reduce((a,v)=>a+v[0],0);
  const sp=r.length>1?Math.min(gx*2,(W-2*sd-sum)/(r.length-1)):0;let x=(W-sum-sp*(r.length-1))/2;
  r.forEach((t,ci)=>{const[w,h]=z[ci],al=[.15,.85,.5,.9,.2][(ri*2+ci)%5];t.s={x:x+w/2,b:y+(rh-h)*al+h/2,w,h,f:Math.max(1,Math.min(clamp(330/g.unit,1.25,2.4),A*.86/h,W*.5/w))};x+=w+sp});
  y+=rh+gy;
 });
 y-=gy;
 const hgt=Math.max(H,y+(mob?40:BOT)),extra=mob?0:Math.max(0,hgt-BOT-y)/2;if(extra)g.items.forEach(t=>t.s.b+=extra);
 g.sec.style.height=hgt+'px';
 // the title keeps the same left edge in every category
 const tx=N>3?g.items[0].s.x-g.items[0].s.w/2:sd;g.c.ttl.style.cssText=`font-size:${fs}px;left:${tx}px;top:${tb-fs*.5}px`;
 g.cnt.style.cssText=`left:${tx+g.c.ttl.offsetWidth+20}px;top:${tb+fs*.12}px`;
}
/* ---------- works side by side: swipe, drag, arrows ---------- */
let pull=null,slid=false,onArr=false;
addEventListener('pointermove',e=>onArr=!!e.target.closest?.('.arr'));
function go(c,i,quick){i=clamp(i,0,c.slides.length-1);c.track.scrollTo({left:i*W,behavior:quick||reduce?'instant':'smooth'})}
function marks(c){c.pw.disabled=c.at<=0;c.nw.disabled=c.at>=c.slides.length-1;c.cnt.textContent=`${c.at+1} / ${c.slides.length}`}
const CW=C.filter(c=>c.works);
CW.forEach(c=>{
 marks(c);
 c.track.addEventListener('scroll',()=>{if(sizing)return;const i=clamp(Math.round(c.track.scrollLeft/W),0,c.slides.length-1);if(i!==c.at){c.at=i;marks(c)}},{passive:true});
 c.pw.onclick=()=>go(c,c.at-1);c.nw.onclick=()=>go(c,c.at+1);
 // a sideways trackpad swipe moves one work, however long it runs on
 let sum=0,used=false,last=0;
 c.track.addEventListener('wheel',e=>{if(e.ctrlKey||Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();if(e.timeStamp-last>180){sum=0;used=false}last=e.timeStamp;
  sum+=e.deltaX*(e.deltaMode?18:1);if(!used&&Math.abs(sum)>40){used=true;go(c,c.at+Math.sign(sum))}},{passive:false});
 c.track.addEventListener('pointerdown',e=>{slid=false;if(e.pointerType==='mouse'&&!e.button)pull={c,x:e.clientX,l:c.track.scrollLeft,at:c.at,on:false}});
});
addEventListener('pointermove',e=>{if(!pull)return;const dx=e.clientX-pull.x;if(!pull.on&&Math.abs(dx)<6)return;pull.on=true;pull.c.track.classList.add('drag');pull.c.track.scrollLeft=pull.l-dx});
const drop=e=>{if(!pull)return;const{c,x,at,on}=pull;pull=null;if(!on)return;slid=true;setTimeout(()=>slid=false,60);
 const dx=e.clientX-x;go(c,at+(Math.abs(dx)>W*.06?-Math.sign(dx):0));clearTimeout(c.tm);c.tm=setTimeout(()=>c.track.classList.remove('drag'),900)};
addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d||V||e.altKey||e.metaKey||e.ctrlKey)return;
 const c=CW.find(c=>{const r=c.root.getBoundingClientRect();return r.top<H/2&&r.bottom>H/2});if(c){e.preventDefault();go(c,c.at+d)}});
function place(g,r){ // current rectangles, in section coordinates
 const lx=mx-r.left,ly=my-r.top,inside=(x,y,w,h)=>Math.abs(lx-x)<w/2&&Math.abs(ly-y)<h/2;
 let hv=-1;
 if(fine&&lastMove&&!V&&!pull?.on&&!onArr&&my>TOP-8){hv=g.items.findIndex(({s:p})=>inside(p.x,p.b,p.w+8,p.h+8));if(hv<0&&g.hov>=0){const{cur:c,s:p}=g.items[g.hov],y=p.b+r.top; // an enlarged picture lets go once its own place has scrolled away
  if(c&&y+p.h/2>TOP&&y-p.h/2<H&&inside(c.x,c.y,c.w,c.h))hv=g.hov}}
 if(hv<0&&g.kbd>=0&&!V)hv=g.kbd;
 g.hov=hv;
}
const EASE=p=>1-Math.pow(1-p,4);
function drawGrid(g,r,now,k){
 g.items.forEach(t=>{const on=t.i===g.hov?1:0;t.hv+=(on-t.hv)*(reduce?1:k(on?.13:.16));if(!on&&t.hv<.002)t.hv=0});
 const lo=Math.max(g.top,TOP-r.top),hi=H-16-r.top;
 g.items.forEach(t=>{
  let{x,b:y,w,h}=t.s;const x0=x,y0=y;
  for(const o of g.items)if(o!==t&&!o.still&&o.hv>.002){const dx=x0-o.s.x,dy=y0-o.s.b,d=Math.hypot(dx,dy)||1,m=o.hv*Math.min(g.unit*.42,58)*Math.exp(-d*d/(g.unit*g.unit*5));x+=dx/d*m;y+=dy/d*m}
  y=Math.max(y,g.top+h/2);
  if(t.hv>.002){const f=1+(t.s.f-1)*t.hv;w*=f;h*=f;x=mix(x,clamp(x,w/2+16,W-w/2-16),t.hv);y=mix(y,clamp(y,lo+h/2,Math.max(lo+h/2,hi-h/2)),t.hv)}
  t.cur={x,y,w,h};
  const e=reduce?1:g.t0?EASE(clamp((now-g.t0-t.i*35)/900,0,1)):0,st=t.el.style;
  if(t.w!==w||t.h!==h){t.w=w;t.h=h;st.width=w+'px';st.height=h+'px'}
  st.transform=`translate3d(${x-w/2}px,${y-h/2+(1-e)*110}px,0)`;
  const op=e<1?e.toFixed(3):'';if(t.op!==op){t.op=op;st.opacity=op}
  const z=1+Math.ceil(t.hv*20)+(t.i===g.hov?2:0);if(t.z!==z){t.z=z;st.zIndex=z}
 });
 const z=g.hov>=0?3:'';if(g.z!==z){g.z=z;g.sec.style.zIndex=z;g.c.root.style.zIndex=z}
 const key=g.hov;if(g.cnt&&!g.c.bare&&key!==g.key){g.key=key;const n=g.items.length;g.cnt.textContent=key<0?n:`${key+1} / ${n}`;const name=key<0?'':g.items[key].title; // the title of the picture pointed at, if it has one
  if(name){const b=document.createElement('b');b.textContent=name;g.cnt.append(b)}}
}

/* ---------- the viewer: one row to swipe ---------- */
let V=null,down=null,moved=false,wT=0,w0=0,DUR=1200;
const rowX=v=>{const c=V.its,i=clamp(Math.floor(v),0,Math.max(0,c.length-2));return c.length<2?v*W:mix(c[i].o.c,c[i+1].o.c,v-i)};
const gapAt=v=>{const c=V.its,i=clamp(Math.floor(v),0,Math.max(0,c.length-2));return c.length<2?W:c[i+1].o.c-c[i].o.c};
function rowLayout(){
 const mob=W<700,A=H-TOP-72,OW=W*(mob?V.g.c.book?.94:.8:.74),og=mob?-4:clamp(W*.045,36,90);let ox=0;
 V.its.forEach((t,i)=>{const h=Math.min(A,OW/t.r),w=h*t.r;if(i)ox+=(V.its[i-1].o.w+w)/2+og;t.o={w,h,c:ox}});
}
const last=()=>V.its.length-1;
function ends(){q('.pv').disabled=V.to<=0;q('.nx').disabled=V.to>=last();q('.pv').hidden=q('.nx').hidden=last()<1}
function sharp(i){if(!V.g.big)return;for(const k of[i,i+1,i-1]){const t=V.its[k];if(!t||t.big||V.g.big!==true&&!V.g.big.includes(t.no))continue;t.big=true;const b=new Image();b.src=`${V.g.dir}/${pad(t.no)}-l.jpg`;b.decode().then(()=>{t.im.src=b.src}).catch(()=>{t.big=false})}}
const settle=from=>{const d=V.to-from;V.to=clamp(Math.abs(d)<.04?from:Math.round(V.to+Math.sign(d)*.4),0,last());ends();sharp(V.to)};
const step=d=>{V.to=clamp(Math.round(V.to)+d,0,last());ends();sharp(V.to)};
const home=t=>{const o=V.src[t.i],r=o.g.sec.getBoundingClientRect(),p=o.s;return{x:p.x+r.left,y:p.b+r.top,w:p.w,h:p.h}};
let busy=false;
async function openView(g,pick,x,y){
 if(V||busy)return;busy=true;
 const src=g.c.book?G.filter(o=>o.c===g.c).flatMap(o=>o.items):g.items;if(g.c.book)pick=g.wi; // a book opens as a whole
 const its=src.map((t,ti)=>{const el=document.createElement('div'),im=new Image();el.className='it';im.alt=t.im.alt;im.draggable=false;im.decoding='sync';im.src=t.im.src;el.style.setProperty('--h',t.el.style.getPropertyValue('--h'));el.append(im);return{i:ti,no:t.no,el,im,r:t.r,halo:t.halo,core:t.core,title:t.title}});
 // decoded first, so nothing pops in half way
 await Promise.race([Promise.allSettled(its.map(t=>t.im.decode())),new Promise(r=>setTimeout(r,350))]);busy=false;
 V={g,src,its,o:pick,to:pick,pick,T0:performance.now(),closing:false,key:'',neg:null,back:document.activeElement};
 rowLayout();
 its.forEach(t=>{const o=src[t.i],r=o.g.sec.getBoundingClientRect(),c=o.cur||{x:o.s.x,y:o.s.b,w:o.s.w,h:o.s.h};t.from={x:c.x+r.left,y:c.y+r.top,w:c.w,h:c.h};vw.append(t.el)});
 if(!reduce){const n=new Image(),c=its[pick].from;n.className='neg';n.alt='';n.src=its[pick].im.src;n.at=[x==null?50:(x-c.x+c.w/2)/c.w*100,x==null?50:(y-c.y+c.h/2)/c.h*100];its[pick].el.append(n);V.neg=n}
 api.open=true;vw.hidden=false;draw(performance.now(),()=>1);
 src.forEach(t=>t.el.style.visibility='hidden');document.body.classList.add('viewing');main.inert=true;
 q('.cl').focus({preventScroll:true});ends();const me=V;setTimeout(()=>{if(V===me&&!V.closing)sharp(Math.round(V.to))},DUR+50);
}
function closeView(){
 if(!V||V.closing)return;const c=clamp(Math.round(V.to),0,last());if(V.g.c.book){go(V.g.c,c,true);V.g.c.at=c;marks(V.g.c)}const h=home(V.its[c]);
 // the grid behind moves to where the current picture lives, if it is off screen
 if(h.y-h.h/2<TOP||h.y+h.h/2>H-10)scrollTo({top:scrollY+h.y-H/2,behavior:'instant'});
 V.to=c;V.pick=c;V.closing=true;V.neg?.remove();V.neg=null;V.its.forEach(t=>t.from={...t.cur});V.T0=performance.now();lens.style.opacity=0;
 document.body.classList.remove('viewing');
}
function done(){
 const v=V;V=null;v.src.forEach(t=>{t.hv=0;t.el.style.visibility=''});const o=v.src[v.pick];o.g.cur=o.i;v.its.forEach(t=>t.el.remove());vw.hidden=true;main.inert=false;api.open=false;
 if(v.back?.classList?.contains('it'))o.el.focus({preventScroll:true});
}
const ease=p=>p<.5?8*p*p*p*p:1-Math.pow(-2*p+2,4)/2;
function draw(now,k){
 V.o+=(V.to-V.o)*(reduce?1:k(down||wT?.3:.11));
 const P=reduce?1:clamp((now-V.T0)/DUR,0,1),cur=clamp(Math.round(V.o),0,last()),cy=TOP+(H-TOP-72)/2,cx=rowX(V.o);
 V.its.forEach(t=>{
  const far=Math.min(1,Math.abs(t.i-V.o)),s=1-.14*far;
  const a=V.closing?home(t):{x:W/2+t.o.c-cx,y:cy,w:t.o.w*s,h:t.o.h*s};let r=a;
  if(t.from){const lag=V.closing?Math.min(.3,Math.abs(t.i-V.pick)*.035):0,e=ease(clamp((P-lag)/(1-lag),0,1)),f=t.from;r={x:mix(f.x,a.x,e),y:mix(f.y,a.y,e),w:mix(f.w,a.w,e),h:mix(f.h,a.h,e)};if(P===1)t.from=null}
  t.cur=r;const st=t.el.style;
  st.width=r.w+'px';st.height=r.h+'px';st.transform=`translate3d(${r.x-r.w/2}px,${r.y-r.h/2}px,0)`;
  st.visibility=r.x+r.w/2<-80||r.x-r.w/2>W+80||r.y+r.h/2<-120||r.y-r.h/2>H+120?'hidden':'visible';
  st.zIndex=t.i===(V.closing?V.pick:P<1?V.pick:cur)?30:1;
  const want=V.closing?1:1-.55*far;t.op=reduce?want:mix(t.op??1,want,k(.14));st.opacity=t.op>.995?'':t.op.toFixed(3);
 });
 // the opened picture starts as its negative and develops outward from where it was clicked
 if(V.neg){if(P===1){V.neg.remove();V.neg=null}else{const d=clamp((P-.18)/.8,0,1),R=-35+d*200,g=`radial-gradient(circle farthest-side at ${V.neg.at[0]}% ${V.neg.at[1]}%,transparent ${R}%,#000 ${R+35}%)`;V.neg.style.opacity=Math.min(1,P*7);V.neg.style.maskImage=V.neg.style.webkitMaskImage=g}}
 q('footer').style.opacity=V.closing?1-P:P;
 const t=V.its[cur];if(V.key!==cur){V.key=cur;const no=V.g.c.bare;q('.cap span').textContent=no?'':`${cur+1} / ${last()+1}`;q('.cap b').textContent=no?'':t.title||(V.g.plain?'':V.g.series)||''}
 // magnifying ring
 const c=t.cur,on=fine&&P===1&&!V.closing&&!down&&!wT&&Math.abs(V.o-V.to)<.01&&lastMove>V.T0&&Math.abs(mx-c.x)<c.w/2&&Math.abs(my-c.y)<c.h/2;
 lens.style.opacity=on?1:0;
 if(on){const Z=2,R=105;if(lens.k!==t.im.src){lens.k=t.im.src;lens.style.backgroundImage=`url("${t.im.src}")`}
  lens.style.backgroundSize=`${c.w*Z}px ${c.h*Z}px`;lens.style.backgroundPosition=`${R-(mx-c.x+c.w/2)*Z}px ${R-(my-c.y+c.h/2)*Z}px`;lens.style.transform=`translate3d(${mx-R}px,${my-R}px,0)`}
 api.halo=t.halo;api.core=t.core;
 if(V.closing&&P===1)done();
}

/* ---------- input ---------- */
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;lastMove=performance.now();
 if(!down||!V||!e.isPrimary)return;const dx=e.clientX-down.x;if(!moved&&Math.hypot(dx,e.clientY-down.y)<6)return;moved=true;vw.classList.add('drag');
 let v=down.to-dx/gapAt(dx>0?down.to-.01:down.to);if(v<0)v*=.3;if(v>last())v=last()+(v-last())*.3;V.to=v});
document.documentElement.addEventListener('pointerleave',()=>{mx=my=-999});
vw.addEventListener('pointerdown',e=>{if(e.button||!e.isPrimary||!V||V.closing||e.target.closest('button'))return;down={x:e.clientX,y:e.clientY,to:V.to};moved=false});
const up=e=>{if(!down||!e.isPrimary)return;if(moved&&V&&!V.closing)settle(Math.round(down.to));down=null;vw.classList.remove('drag')};
addEventListener('pointerup',up);addEventListener('pointercancel',up);
vw.addEventListener('click',e=>{if(moved){moved=false;return}if(!V||V.closing||e.target.closest('button'))return;const b=e.target.closest('.it'),i=V.its.findIndex(t=>t.el===b);if(i<0||i===Math.round(V.to))return closeView();V.to=i;ends();sharp(i)});
vw.addEventListener('wheel',e=>{
 e.preventDefault();if(e.ctrlKey||!V||V.closing)return;const u=e.deltaMode===1?18:e.deltaMode===2?H:1,d=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*u;
 if(!wT)w0=Math.round(V.to);V.to=clamp(V.to+clamp(d,-260,260)/gapAt(V.to),0,last());clearTimeout(wT);wT=setTimeout(()=>{wT=0;if(V&&!V.closing)settle(w0)},130)},{passive:false});
addEventListener('keydown',e=>{if(!V)return;const f={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];
 if(f){e.preventDefault();if(!V.closing)step(f)}else if(e.key==='Escape')closeView();else if(['PageDown','PageUp','Home','End'].includes(e.key)||e.key===' '&&!e.target.closest('button'))e.preventDefault()});
q('.pv').onclick=()=>step(-1);q('.nx').onclick=()=>step(1);q('.cl').onclick=closeView;

/* ---------- frame ---------- */
function size(){W=document.documentElement.clientWidth;H=innerHeight;sizing=true;G.forEach(layout);
 const{sd,tb}=head();CW.forEach(c=>{const h=Math.max(W<700?0:H,Math.max(...G.filter(g=>g.c===c).map(g=>g.end))+(W<700?40:BOT));c.root.style.height=c.track.style.height=h+'px';
c.ttl.style.cssText=`font-size:${head().fs}px;left:${sd}px;top:${tb-head().fs*.5}px`;
  const mob=W<700,z=mob?44:clamp(sd-14,36,56),side=mob?0:Math.max((sd-z)/2,sd-z-28),y=mob?tb-z/2:TOP+(H-TOP)/2-z/2; // rings beside the work; on phones, next to the number
  c.cnt.style.cssText=mob?`right:${sd+z+10}px;width:44px;text-align:center;top:${tb-6}px`:`left:${sd+c.ttl.offsetWidth+20}px;top:${tb+head().fs*.12}px`;
  c.pw.style.cssText=`width:${z}px;height:${z}px;top:${y}px;`+(mob?`right:${sd+z+64}px`:`left:${side}px`);c.nw.style.cssText=`width:${z}px;height:${z}px;top:${y}px;right:${mob?sd:side}px`;
  go(c,c.at,true)});
 requestAnimationFrame(()=>sizing=false);if(V)rowLayout()}
let lt=0,pw=0,ph=0;
// phones change the window height while scrolling; only a real resize lays the page out again
addEventListener('resize',()=>{const w=document.documentElement.clientWidth;if(w!==pw||Math.abs(innerHeight-ph)>120||fine){pw=w;ph=innerHeight;size()}});
size();pw=W;ph=H;document.fonts?.ready.then(size);
function frame(now){
 const dt=Math.min(3,(now-lt)/16.7||1);lt=now;const k=r=>1-Math.pow(1-r,dt);let near=null,nd=1e9,in_=false;
 for(const g of G){const r=g.sec.getBoundingClientRect();if(r.bottom<-H*.3||r.top>H*1.3)continue;
  if(!g.t0&&r.top<H*.7)g.t0=now;place(g,r);drawGrid(g,r,now,k);
  if(r.top<TOP&&r.bottom>0)in_=true;const d=Math.abs((r.top+r.bottom)/2-H/2)+Math.abs((r.left+r.right)/2-W/2);if(d<nd){nd=d;near=g}}
 if(near&&!V){ // the cloud takes the colours of the picture pointed at, or the one nearest the middle
  if(near.hov>=0)near.cur=near.hov;else if(!fine){const r=near.sec.getBoundingClientRect();let b=1e9;near.items.forEach(t=>{const d=Math.hypot(t.s.x-W/2,(t.s.b+r.top-H/2)*1.5);if(d<b){b=d;near.cur=t.i}})}
  const t=near.items[near.cur];api.halo=t.halo;api.core=t.core}
 veil.style.opacity=in_&&!V?1:'';
 if(V)draw(now,k);
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
}
}
