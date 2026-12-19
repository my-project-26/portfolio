// Übersicht: dreizehn Projekte auf den Bahnen des Sonnensystems, Zwergplaneten eingeschlossen. Form, Richtung und Reihenfolge wie in echt, Abstände verkürzt.
// Das Tempo folgt dem Gesetz von Kepler: innen schnell, außen langsam.
(function(){
const h=document.documentElement,a=document.querySelector('.weltall');if(!a)return;
const ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches,c=a.querySelector('canvas'),g=c.getContext('2d'),li=[...a.querySelectorAll('li')],feld=a.querySelector('ul'),sonne=a.querySelector('.sonne');
const an=()=>/^2[167]$/.test(h.dataset.d),z=n=>{const v=Math.sin(n*127.1)*43758.5453;return v-Math.floor(v)},PI2=Math.PI*2,KIPP=.6;
// App, Himmelskörper, Bahnhalbmesser, Exzentrizität, Lage der Bahn, Startpunkt, Größe
const B=[['buchstaben-quiz', 'Merkur', 0.18, 0.206, 2.4, 0.28, 54], ['ki-einfach-erklaert', 'Venus', 0.25, 0.007, 0, 4.05, 58], ['lern-app', 'Erde', 0.32, 0.017, 1.8, 3.93, 62], ['pictrac', 'Mars', 0.395, 0.093, -1.2, 1.78, 56], ['trading-journal', 'Ceres', 0.465, 0.076, 0.9, 3.75, 52], ['lingoloop', 'Jupiter', 0.555, 0.048, 0.2, 1.95, 92], ['kopfsache', 'Saturn', 0.655, 0.054, 1.6, 3.86, 86], ['wetterwerk', 'Uranus', 0.75, 0.047, -2, 1.63, 78], ['kreativ-games', 'Neptun', 0.835, 0.009, 0.5, 3.15, 78], ['trading-lerncenter', 'Pluto', 0.88, 0.2, 1.4, 0.86, 56], ['neuro-buecher', 'Haumea', 0.925, 0.17, 0.1, 3.22, 62], ['bastelbuecher', 'Makemake', 0.95, 0.14, 3.1416, 6.21, 62], ['binaural-beats', 'Eris', 1.0, 0.1, -1.0, 5.13, 62]];
const P=B.map(([s,name,r,e,o,m,gr])=>{const k=a.querySelector(`a[href="#${s}"]`);return{k:k,l:k.parentNode,s:s,name:name,r:r,e:e,o:o,m:m,gr:gr,T:44*Math.pow(r/.18,1.5)}});
let W=0,H=0,RX=0,breit=false,sicht=false,lauf=0,alt=0,t=0,b=0,tempo=1,mx=0,my=0,sx=0,sy=0,st=[],da=0,aktiv=null;
const ort=(p,u)=>{const x=p.r*(Math.cos(u)-p.e),y=p.r*Math.sqrt(1-p.e*p.e)*Math.sin(u),C=Math.cos(p.o),S=Math.sin(p.o);return[RX*(x*C-y*S),RX*KIPP*(x*S+y*C)]};
const kepler=(p,b)=>{const M=p.m-PI2*b/p.T;let u=M;for(let i=0;i<4;i++)u-=(u-p.e*Math.sin(u)-M)/(1-p.e*Math.cos(u));return u};
function mass(){const d=Math.min(devicePixelRatio||1,2);W=a.clientWidth;if(!W)return;breit=W>=1000;a.classList.toggle('bahn',breit);RX=Math.min((W/2-66)/1.1,640);const f=Math.min(1,RX/590);
  feld.style.height=breit?Math.round(RX*KIPP*1.94+170)+'px':'';P.forEach(p=>{p.k.firstElementChild.style.width=breit?p.gr*Math.max(.8,f)+'px':''});
  W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0);st=[];const n=Math.round(W*H/2600);for(let i=0;i<n;i++)st.push([z(i)*W,z(i*3+1)*H,z(i*7+2),z(i*5+3)]);
  sonne.style.top=feld.offsetTop+feld.offsetHeight/2+'px';if(!breit)zu();setze()}
function setze(){if(!breit){P.forEach(p=>{p.l.style.transform='';p.l.style.zIndex=''});return}
  const e=ruhig?1:1-Math.pow(1-Math.min(1,da/2),3);
  P.forEach(p=>{const[x,y]=ort(p,kepler(p,b)),q=1+y/(RX*KIPP)*.08;p.x=x*e;p.y=y*e;p.l.style.transform=`translate(-50%,${(-p.k.firstElementChild.offsetHeight/2).toFixed(1)}px) translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) scale(${(q*(.3+.7*e)).toFixed(3)})`;p.l.style.zIndex=p===aktiv?200:Math.round(100+y/10)});sonne.style.zIndex=100}
function bild(){g.clearRect(0,0,W,H);
  for(const s of st){const tief=.2+s[2]*.8,x=(s[0]+sx*tief*34+t*tief*1.6)%W,y=s[1]+sy*tief*22;g.globalAlpha=(.25+.6*tief)*(.65+.35*Math.sin(t*(1+s[3]*2)+s[3]*9));g.fillStyle=s[3]>.86?'#ffd98f':s[3]<.14?'#a9c8ee':'#fff';g.beginPath();g.arc(x<0?x+W:x,y,.5+s[2]*1.25,0,PI2);g.fill()}
  if(breit){const X=W/2,Y=feld.offsetTop+feld.offsetHeight/2;g.lineCap='round';P.forEach(p=>{g.globalAlpha=p===aktiv?.95:.2;g.strokeStyle='#e2bb72';g.lineWidth=p===aktiv?1.6:1;g.beginPath();for(let i=0;i<=90;i++){const[x,y]=ort(p,i/90*PI2);g.lineTo(X+x,Y+y)}g.stroke();
    if(da>1.6){const u=kepler(p,b),farbe=p.l.style.getPropertyValue('--c')||'#ffe9b8';for(let j=0;j<22;j++){const q=ort(p,u+j*.026),r=ort(p,u+(j+1)*.026);g.globalAlpha=(1-j/22)*.75;g.strokeStyle=farbe;g.lineWidth=3-j*.1;g.beginPath();g.moveTo(X+q[0],Y+q[1]);g.lineTo(X+r[0],Y+r[1]);g.stroke()}}})}
  const k=t%7/1.1;if(k<1&&!ruhig){const i=Math.floor(t/7),x=W*(.15+z(i)*.6)+k*300,y=H*(.06+z(i+5)*.25)+k*110,v=g.createLinearGradient(x-110,y-40,x,y);v.addColorStop(0,'transparent');v.addColorStop(1,'#fff');g.globalAlpha=Math.sin(k*Math.PI);g.strokeStyle=v;g.lineWidth=2;g.beginPath();g.moveTo(x-110,y-40);g.lineTo(x,y);g.stroke()}
  g.globalAlpha=1}
function takt(q){lauf=0;if(!an()||!sicht||document.hidden)return;const d=Math.min((q-alt)/1000,.05);alt=q;t+=d;da+=d;tempo+=((aktiv?0:1)-tempo)*.22;if(aktiv&&tempo<.02)tempo=0;b+=d*tempo;sx+=(mx-sx)*.05;sy+=(my-sy)*.05;bild();setze();lauf=requestAnimationFrame(takt)}
function start(){if(!an())return;if(!W)mass();if(ruhig){bild();setze();return}if(!lauf&&sicht){alt=performance.now();lauf=requestAnimationFrame(takt)}}
// Karte zum Planeten: Bild, Name und was die App kann
const info=document.createElement('div');info.className='info';info.setAttribute('aria-hidden','true');info.innerHTML='<img alt=""><b></b><p></p><small></small>';a.append(info);
function auf(p){if(!breit)return;aktiv=p;const k=document.getElementById(p.s);info.style.setProperty('--t',k.style.getPropertyValue('--t'));info.style.setProperty('--c',k.style.getPropertyValue('--c'));
  const[im,n,tx,sm]=info.children;im.src=k.querySelector('img').getAttribute('src');n.textContent=k.querySelector('h2').textContent;tx.textContent=k.querySelector('.text p').textContent;sm.textContent='Umlaufbahn: '+p.name;
  const X=W/2+p.x,Y=feld.offsetTop+feld.offsetHeight/2+p.y,br=330,ho=info.offsetHeight,ab=p.gr*.85+22,rechts=p.x<0;info.style.left=Math.max(12,Math.min(W-br-12,rechts?X+ab:X-ab-br))+'px';info.style.top=Math.max(feld.offsetTop+6,Math.min(H-ho-12,Y-ho/2))+'px';info.classList.add('da');p.l.classList.add('gross');if(ruhig){bild();setze()}}
function zu(){if(!aktiv)return;aktiv.l.classList.remove('gross');aktiv=null;info.classList.remove('da');if(ruhig){bild();setze()}}
P.forEach(p=>{p.k.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch'){zu();auf(p)}});p.k.addEventListener('pointerleave',zu);p.k.addEventListener('focus',()=>{if(p.k.matches(':focus-visible')){zu();auf(p)}});p.k.addEventListener('blur',zu)});
new ResizeObserver(()=>{mass();if(W)bild()}).observe(a);
new IntersectionObserver(e=>{sicht=e[0].isIntersecting;start()},{threshold:.12}).observe(a);
document.addEventListener('visibilitychange',start);new MutationObserver(()=>{mass();start()}).observe(h,{attributes:true,attributeFilter:['data-d']});
a.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1});
// Im Stapel kleben die Karten, deshalb wird das Ziel aus den Höhen berechnet
a.addEventListener('click',e=>{const k=e.target.closest('a');if(!k)return;const ul=document.querySelector('.projekte'),z=document.getElementById(k.hash.slice(1));if(!z)return;e.preventDefault();zu();let y;
  if(getComputedStyle(z).position==='sticky'){y=ul.getBoundingClientRect().top+scrollY;for(const l of ul.children){if(l===z)break;y+=l.offsetHeight+parseFloat(getComputedStyle(l).marginBottom)}}
  else y=z.getBoundingClientRect().top+scrollY;
  scrollTo({top:y-Math.max(20,(innerHeight-z.offsetHeight)/2),behavior:ruhig?'auto':'smooth'});z.firstElementChild.focus({preventScroll:true})});
start();
})();
