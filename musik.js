// Musik „Lichtfäden“ für alle Geräte. Das iPhone lässt die Lautstärke nicht per Skript regeln,
// deshalb ist die Datei schon leise abgemischt und Aus heißt immer wirklich Pause.
(function(){
const weg=document.currentScript.dataset.weg||'',a=new Audio(),k=document.createElement('button');a.src=weg+'musik/Lichtfaeden.mp3?v=2';a.loop=true;a.preload='none';
k.type='button';k.className='ton';k.innerHTML='<i aria-hidden="true"><b></b></i><span>Ton an</span>';document.body.append(k);
const lies=(s,n)=>{try{return s.getItem(n)}catch(e){return null}},schreib=(s,n,v)=>{try{s.setItem(n,v)}catch(e){}};
const regelbar=(()=>{const p=new Audio();p.volume=.5;return p.volume===.5})(),ARTEN=['click','touchend','keydown'];
let uhr=0,will=false,stelle=+lies(sessionStorage,'ton-stelle')||0,ruht=false;
function zeig(){const v=will&&!a.paused;k.classList.toggle('an',v);k.querySelector('span').textContent=v?'Ton aus':'Ton an'}
function blende(auf,fertig){clearInterval(uhr);if(!regelbar){fertig&&fertig();return}const von=a.volume,t0=performance.now();uhr=setInterval(()=>{const q=Math.min(1,(performance.now()-t0)/(auf?1200:350));a.volume=von+((auf?1:0)-von)*q;if(q===1){clearInterval(uhr);fertig&&fertig()}},30)}
function an(){will=true;clearInterval(uhr);if(regelbar&&a.paused)a.volume=0;const p=a.play();if(p)p.then(()=>{if(!will){a.pause();return}horch(false);if(stelle){try{a.currentTime=stelle}catch(e){}stelle=0}blende(true);zeig()}).catch(()=>{if(a.paused)will=false;zeig()})}
function aus(){will=false;zeig();blende(false,()=>a.pause())}
const erste=e=>{if(!k.contains(e.target)&&a.paused)an()};
function horch(v){ARTEN.forEach(n=>(v?document.addEventListener:document.removeEventListener).call(document,n,erste,{passive:true}))}
k.addEventListener('click',()=>{horch(false);if(will&&!a.paused){aus();schreib(localStorage,'ton','aus')}else{schreib(localStorage,'ton','an');an()}});
['play','playing','pause'].forEach(n=>a.addEventListener(n,zeig));
addEventListener('pagehide',()=>{if(a.currentTime)schreib(sessionStorage,'ton-stelle',a.currentTime);a.pause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){ruht=will&&!a.paused;if(ruht)a.pause()}else if(ruht){ruht=false;an()}});
if(lies(localStorage,'ton')!=='aus'){horch(true);an()}
})();
// Wer am Gerät weniger Bewegung eingestellt hat, bekommt einen Schalter dafür
if(matchMedia('(prefers-reduced-motion:reduce)').matches){const k=document.createElement('button'),aus='ruhe' in document.documentElement.dataset;k.type='button';k.className='ton bewegung';k.textContent=aus?'Bewegung an':'Bewegung aus';k.addEventListener('click',()=>{try{localStorage.setItem('bewegung',aus?'an':'aus')}catch(e){}location.reload()});document.body.append(k)}
