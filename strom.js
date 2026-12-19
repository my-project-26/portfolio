// Lichtfäden: links ein loses Knäuel, rechts geordnete Bahnen. Zehn davon tragen die Farbe eines Projekts.
(function(){
const h=document.documentElement,c=document.querySelector('.strom');if(!c)return;
const g=c.getContext('2d'),ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;
const farben=[...document.querySelectorAll('.projekte li')].map(l=>l.style.getPropertyValue('--c').trim());
const N=44,fd=[];let W=0,H=0,schmal=false,sicht=true,lauf=0,t=0,alt=0,mx=-999,my=-999,zx=-999,zy=-999;
for(let i=0;i<N;i++){const r=k=>{const v=Math.sin((i+1)*k)*43758.5453;return v-Math.floor(v)};
  const p=i%4===2?farben[(i>>2)%farben.length]:null;
  fd.push({u:i/(N-1),a:r(12.9)*6.28,b:r(78.2)*6.28,f:1.1+r(37.7)*1.6,s:.5+r(93.9)*.6,o:r(51.3),v:.045+r(17.1)*.06,p:p})}
function mass(){const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(!r.width)return;W=r.width;H=r.height;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0);schmal=W<1000}
const glatt=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
function y(f,x){const q=x/W,o=glatt(schmal?(q-.12)/.74:(q-.4)/.52),wild=(1-o)*(1-o*.5);
  const mitte=H*(schmal?.56:.86-.36*o),breit=H*(schmal?.10+.78*o:.05+.85*o);
  let v=mitte+(f.u-.5)*breit+wild*H*(schmal?.17:.07)*(Math.sin(q*(schmal?4.6:9)*f.f+f.a+t*f.s)+.6*Math.sin(q*(schmal?8:17)+f.b-t*f.s*.7));
  const dx=x-zx,dy=v-zy,e=Math.exp(-(dx*dx)/16000-(dy*dy)/9000);return v+(dy<0?-1:1)*e*30}
function bild(){g.clearRect(0,0,W,H);g.globalCompositeOperation='lighter';const st=schmal?5:14;
  for(const f of fd){g.beginPath();for(let x=-st;x<=W+st;x+=st)g.lineTo(x,y(f,x));
    g.strokeStyle=f.p||'#d9b36c';g.globalAlpha=f.p?.62:.3;g.lineWidth=f.p?1.5:1;g.stroke()}
  g.lineCap='round';
  for(const f of fd){const k=((t*f.v+f.o)%1.25)*W-40,len=f.p?110:70;
    for(let j=0;j<6;j++){const a=k-len*j/6,b=k-len*(j+1)/6;if(a<0||b>W)continue;
      g.beginPath();g.moveTo(a,y(f,a));g.lineTo(b,y(f,b));g.strokeStyle=f.p||'#ffe9b8';g.globalAlpha=(1-j/6)*.95;g.lineWidth=2.6-j*.25;g.stroke()}}
  g.globalAlpha=1}
function takt(z){lauf=0;if(!/^2[167]$/.test(h.dataset.d)||!sicht||document.hidden)return;
  const d=Math.min((z-alt)/1000,.05);alt=z;t+=d;zx+=(mx-zx)*.12;zy+=(my-zy)*.12;bild();lauf=requestAnimationFrame(takt)}
function start(){if(!/^2[167]$/.test(h.dataset.d))return;mass();if(ruhig){t=4;bild();return}if(!lauf){alt=performance.now();lauf=requestAnimationFrame(takt)}}
new IntersectionObserver(e=>{sicht=e[0].isIntersecting;if(sicht)start()}).observe(c);
new ResizeObserver(()=>{mass();if(W)bild()}).observe(c);
document.addEventListener('visibilitychange',start);
const kopf=c.parentNode;
kopf.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=c.getBoundingClientRect();if(mx<-900){zx=e.clientX-r.left;zy=e.clientY-r.top}mx=e.clientX-r.left;my=e.clientY-r.top});
kopf.addEventListener('touchmove',e=>{const r=c.getBoundingClientRect(),f=e.touches[0];if(mx<-900){zx=f.clientX-r.left;zy=f.clientY-r.top}mx=f.clientX-r.left;my=f.clientY-r.top},{passive:true});
kopf.addEventListener('touchend',()=>{mx=my=-999});
kopf.addEventListener('pointerleave',()=>{mx=my=-999});
new MutationObserver(start).observe(h,{attributes:true,attributeFilter:['data-d']});
// Der Strom erreicht eine Kachel: Licht läuft einmal um den Rand
const io=new IntersectionObserver(es=>es.forEach((e,i)=>{if(e.isIntersecting){setTimeout(()=>e.target.classList.add('an'),i*140);io.unobserve(e.target)}}),{threshold:.35});
document.querySelectorAll('.projekte li').forEach(l=>io.observe(l));
start();
})();
// Bausteine: Aus einzelnen Würfeln wächst nach rechts eine Treppe, Stein für Stein
(function(){
const h=document.documentElement,c=document.querySelector('.bau');if(!c)return;
const g=c.getContext('2d'),ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches,farben=[...document.querySelectorAll('.projekte li')].map(l=>l.style.getPropertyValue('--c').trim());
let W=0,H=0,S=40,st=[],t=0,alt=0,lauf=0,sicht=true,mx=-999,my=-999;
const z=n=>{const v=Math.sin(n*127.1)*43758.5453;return v-Math.floor(v)};
function mass(){const r=c.getBoundingClientRect();if(!r.width)return;const d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0);
  S=W<1000?26:44;st=[];const sp=Math.ceil(W/S),mr=Math.floor(H/S)-1;
  for(let x=0;x<sp;x++){const q=x/(sp-1),hoch=W<1000?1+Math.floor(Math.pow(q,1.5)*(mr-1)+z(x)*1.3):1+Math.floor(Math.pow(Math.max(0,(q-.28)/.72),1.35)*(mr-1)+z(x)*1.4);
    for(let y=0;y<Math.min(hoch,mr);y++){const k=z(x*31+y*7+3);st.push({x:x,y:y,z:.3+q*1.5+y*.13+z(x+y*91)*.35,f:k>.86?'#d2a24c':k>.66?farben[Math.floor(z(x*5+y)*farben.length)]:k>.4?'#fff':'#d3d7de',p:z(x*3+y*17)*6.28,o:y===Math.min(hoch,mr)-1})}}}
function bild(){g.clearRect(0,0,W,H);
  for(const s of st){let e=(t-s.z)/.75;if(e<=0)continue;e=Math.min(e,1);const a=1-Math.pow(1-e,4);
    let X=s.x*S,Y=H-(s.y+1)*S-(1-a)*H*.55;const dx=X+S/2-mx,dy=Y+S/2-my,n=Math.exp(-(dx*dx+dy*dy)/9000);
    if(e===1)Y-=n*10+(s.o?(.5+.5*Math.sin(t*1.1+s.p))*5:0);
    g.globalAlpha=Math.min(1,e*3);g.fillStyle=s.f;g.beginPath();g.roundRect(X+2,Y+2,S-4,S-4,S*.2);g.fill()}
  g.globalAlpha=1}
function takt(q){lauf=0;if(h.dataset.d!=='25'||!sicht||document.hidden)return;t+=Math.min((q-alt)/1000,.05);alt=q;bild();lauf=requestAnimationFrame(takt)}
function start(){if(h.dataset.d!=='25')return;if(ruhig){t=99;mass();bild();return}if(!lauf){alt=performance.now();lauf=requestAnimationFrame(takt)}}
new IntersectionObserver(e=>{sicht=e[0].isIntersecting;if(sicht)start()}).observe(c);
new ResizeObserver(()=>{mass();if(W)bild()}).observe(c);
document.addEventListener('visibilitychange',start);
new MutationObserver(()=>{t=0;start()}).observe(h,{attributes:true,attributeFilter:['data-d']});
c.parentNode.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
c.parentNode.addEventListener('pointerleave',()=>{mx=my=-999});
// Kacheln neigen sich leicht zur Maus
if(!ruhig&&matchMedia('(hover:hover)').matches)document.querySelectorAll('.projekte a').forEach(a=>{
  a.addEventListener('pointermove',e=>{const r=a.parentNode.getBoundingClientRect();a.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*6+'deg');a.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*6+'deg')});
  a.addEventListener('pointerleave',()=>{a.style.removeProperty('--rx');a.style.removeProperty('--ry')})});
start();
})();
// Stapel: Jede Karte tritt zurück, sobald die nächste kommt. Ältere iPhones und Firefox können das nicht allein per CSS, dann rechnet das Skript mit
(function(){const h=document.documentElement,ul=document.querySelector('.projekte'),li=[...ul.children],kann=window.CSS&&CSS.supports('animation-timeline: scroll()'),ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;let Z=[],offen=0;
const an=()=>/^2[46]$/.test(h.dataset.d);
function r(){if(!an()){li.forEach(l=>{l.firstElementChild.style.transform='';l.style.setProperty('--dunkel',0)});return}
  li.forEach(l=>l.style.setProperty('--hoehe',l.offsetHeight+'px'));const o=ul.getBoundingClientRect().top+scrollY;let y=o;Z=[];
  li.forEach((l,i)=>{const c=getComputedStyle(l),a=y-parseFloat(c.top),b=l.offsetHeight+parseFloat(c.marginBottom),e=a+b*Math.min(3,li.length-1-i);l.firstElementChild.style.setProperty('--a',Math.max(0,a)+'px');l.firstElementChild.style.setProperty('--b',e+'px');Z.push([a,e]);y+=b});rolle()}
function rolle(){offen=0;if(kann||ruhig||!an())return;const y=scrollY;li.forEach((l,i)=>{if(i===li.length-1)return;const[a,e]=Z[i],q=Math.max(0,Math.min(1,(y-a)/(e-a)));l.firstElementChild.style.transform=q?`scale(${(1-.1*q).toFixed(4)})`:'';l.style.setProperty('--dunkel',(q*.62).toFixed(3))})}
li.forEach((l,i)=>l.style.setProperty('--i',i));new MutationObserver(()=>setTimeout(r,60)).observe(h,{attributes:true,attributeFilter:['data-d']});addEventListener('resize',r);addEventListener('load',r);if(document.fonts)document.fonts.ready.then(r);
addEventListener('scroll',()=>{if(!offen)offen=requestAnimationFrame(rolle)},{passive:true});r();
// Ohne Maus übernimmt die Karte in der Bildmitte das, was sonst beim Drüberfahren passiert
if(matchMedia('(hover:none)').matches){const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('mitte',e.isIntersecting)),{rootMargin:'-48% 0px -48% 0px'});li.forEach(l=>io.observe(l))}})();
