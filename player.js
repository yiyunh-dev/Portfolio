/* The film at the top of a project page: the whole frame, with its controls on a line underneath,
   so they never cover the picture or its subtitles (styles in film.css). Starts muted; the page pauses it when scrolled away
   (see `held` in the page's scroll()). */
// opened from the Projects page, Back returns there instead of the homepage
if(/\/projects(\.html)?$/.test(document.referrer.split(/[?#]/)[0]))document.querySelector('.tag a').href='projects.html';
(()=>{
const v=document.querySelector('.hero video'),hero=v.closest('.hero'),media=v.closest('.media');
media.insertAdjacentHTML('afterend',`<div class="pc" role="group" aria-label="Video controls"><button class="pp">Pause</button><input type="range" min="0" max="1000" value="0" step="1" aria-label="Position in the video"><span class="tm"></span><button class="so">Sound on</button><button class="fu">Full screen</button></div>`);
const q=s=>hero.querySelector(s),bar=q('.pc input'),pp=q('.pp'),so=q('.so'),tm=q('.tm'),fu=q('.fu');
const mmss=t=>`${t/60|0}:${String(t%60|0).padStart(2,'0')}`;
let drag=false;
const show=()=>{const d=v.duration||0,t=v.currentTime,f=d?t/d:0;if(!drag)bar.value=Math.round(f*1000);bar.style.setProperty('--p',bar.value/10+'%');bar.setAttribute('aria-valuetext',mmss(t));tm.textContent=d?`${mmss(t)} / ${mmss(d)}`:''};
const label=()=>{pp.textContent=v.held?'Play':'Pause'};
const toggle=()=>{v.held=!v.held;v.held?v.pause():v.play().catch(()=>{});label()};
pp.onclick=v.onclick=toggle;
// where the browser refuses to start a film by itself (low power mode), offer Play
v.play().catch(e=>{if(e.name==='NotAllowedError'){v.held=true;label()}});
so.onclick=()=>{v.muted=!v.muted};
v.addEventListener('volumechange',()=>so.textContent=v.muted?'Sound on':'Sound off');
// a server without byte ranges can't jump ahead: then the whole file is fetched once and played from memory
let whole=null;
async function seek(t){
 const s=v.seekable;
 if(!whole&&!(s.length&&s.end(s.length-1)>=v.duration-1)){
  whole=fetch(v.currentSrc).then(r=>r.blob()).then(b=>new Promise(r=>{v.addEventListener('loadedmetadata',r,{once:true});v.src=URL.createObjectURL(b)})).catch(()=>{});
 }
 await whole;v.currentTime=t;if(!v.held)v.play().catch(()=>{});
}
bar.addEventListener('input',()=>{drag=true;bar.style.setProperty('--p',bar.value/10+'%');if(v.duration)tm.textContent=`${mmss(bar.value/1000*v.duration)} / ${mmss(v.duration)}`});
bar.addEventListener('change',async()=>{const t=bar.value/1000*(v.duration||0);await seek(t);drag=false});
v.addEventListener('timeupdate',()=>drag||show());v.addEventListener('loadedmetadata',()=>drag||show());
// in full screen the browser's own controls take over
fu.onclick=()=>{const f=v.requestFullscreen||v.webkitRequestFullscreen||v.webkitEnterFullscreen;if(f)f.call(v)};
if(!(v.requestFullscreen||v.webkitRequestFullscreen||v.webkitEnterFullscreen))fu.remove();
document.addEventListener('fullscreenchange',()=>{const on=document.fullscreenElement===v;v.onclick=on?null:toggle;if(!on){v.held=v.paused;label()}});
})();
