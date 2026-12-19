// Musik „Lichtfäden“. Browser erlauben Ton erst nach der ersten Berührung der Seite, deshalb startet sie dann.
(function(){
const weg=document.currentScript.dataset.weg||'',a=new Audio(weg+'musik/Lichtfaeden.mp3'),k=document.createElement('button');a.loop=true;a.preload='none';
k.type='button';k.className='ton';k.innerHTML='<i aria-hidden="true"><b></b></i><span>Ton an</span>';document.body.append(k);
const lies=(s,n)=>{try{return s.getItem(n)}catch(e){return null}},schreib=(s,n,v)=>{try{s.setItem(n,v)}catch(e){}};
let an=false,startet=false,uhr=0;
function regler(v,fertig){clearInterval(uhr);uhr=setInterval(()=>{const d=v-a.volume;if(Math.abs(d)<.02){a.volume=v;clearInterval(uhr);fertig&&fertig();return}a.volume=Math.max(0,Math.min(1,a.volume+Math.sign(d)*.015))},25)}
function zeig(v){an=v;k.classList.toggle('an',v);k.querySelector('span').textContent=v?'Ton aus':'Ton an'}
async function spiel(){if(an||startet)return;startet=true;try{const t=+lies(sessionStorage,'ton-stelle');if(t&&a.paused&&!a.currentTime)a.currentTime=t;a.volume=0;await a.play();zeig(true);regler(.5);horch(false)}catch(e){}startet=false}
function aus(){zeig(false);regler(0,()=>a.pause())}
const erste=e=>{if(!k.contains(e.target))spiel()};
function horch(v){['pointerup','keydown'].forEach(n=>(v?addEventListener:removeEventListener)(n,erste))}
k.addEventListener('click',()=>{horch(false);if(an){aus();schreib(localStorage,'ton','aus')}else{schreib(localStorage,'ton','an');spiel()}});
addEventListener('pagehide',()=>{if(a.currentTime)schreib(sessionStorage,'ton-stelle',a.currentTime)});
document.addEventListener('visibilitychange',()=>{if(!an)return;if(document.hidden)a.pause();else a.play().catch(()=>zeig(false))});
if(lies(localStorage,'ton')!=='aus'){horch(true);spiel()}
})();
