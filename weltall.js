// Übersicht: sechzehn Projekte auf den Bahnen des Sonnensystems, Zwergplaneten eingeschlossen. Form, Richtung und Reihenfolge wie in echt, Abstände verkürzt.
// Das Tempo folgt dem Gesetz von Kepler: innen schnell, außen langsam.
(function(){
const h=document.documentElement,a=document.querySelector('.weltall');if(!a)return;
const ruhig='ruhe' in h.dataset,c=a.querySelector('canvas'),g=c.getContext('2d'),li=[...a.querySelectorAll('li')],feld=a.querySelector('ul'),sonne=a.querySelector('.sonne');
const an=()=>/^2[167]$/.test(h.dataset.d),z=n=>{const v=Math.sin(n*127.1)*43758.5453;return v-Math.floor(v)},PI2=Math.PI*2;
// App, Himmelskörper, Bahnhalbmesser, Exzentrizität, Lage der Bahn, Startpunkt, Größe
const B=[['buchstaben-quiz', 'Merkur', 0.18, 0.206, 2.4, 0.28, 54], ['ki-einfach-erklaert', 'Venus', 0.25, 0.007, 0, 4.05, 58], ['lern-app', 'Erde', 0.32, 0.017, 1.8, 3.93, 62], ['pictrac', 'Mars', 0.395, 0.093, -1.2, 1.78, 56], ['trading-journal', 'Ceres', 0.465, 0.076, 0.9, 3.75, 52], ['lingoloop', 'Jupiter', 0.555, 0.048, 0.2, 1.95, 92], ['kopfsache', 'Saturn', 0.655, 0.054, 1.6, 3.86, 86], ['wetterwerk', 'Uranus', 0.75, 0.047, -2, 1.63, 78], ['kreativ-games', 'Neptun', 0.835, 0.009, 0.5, 3.15, 78], ['trading-lerncenter', 'Pluto', 0.88, 0.2, 1.4, 0.86, 56], ['neuro-buecher', 'Haumea', 0.925, 0.17, 0.1, 3.22, 62], ['automatisierung-n8n', 'Quaoar', 0.94, 0.04, 0.3, 0.55, 80], ['bastelbuecher', 'Makemake', 0.95, 0.14, 3.1416, 6.21, 62], ['binaural-beats', 'Eris', 1.0, 0.1, -1.0, 5.13, 62], ['kopfkino', 'Gonggong', 1.05, 0.12, 2.2, 2.4, 60], ['event-app', 'Sedna', 1.03, 0.2, -2.5, 4.4, 66]];
const P=B.map(([s,name,r,e,o,m,gr],i)=>{const k=a.querySelector(`a[href="#${s}"]`);return{k:k,l:k.parentNode,s:s,name:name,r:r,e:e,m:m,g1:gr,o:o,schild:k.querySelector('.name'),T:44*Math.pow(r/.18,1.5)}});
let W=0,H=0,RX=0,KY=0,hoch=false,gross=1,letzte='mouse',takte=0,sicht=false,lauf=0,alt=0,t=0,b=0,tempo=1,mx=0,my=0,sx=0,sy=0,st=[],da=0,aktiv=null;
const ort=(p,u)=>{const x=p.r*(Math.cos(u)-p.e),y=p.r*Math.sqrt(1-p.e*p.e)*Math.sin(u),C=Math.cos(p.o),S=Math.sin(p.o);return[RX*(x*C-y*S),KY*(x*S+y*C)]};
const kepler=(p,b)=>{const M=p.m-PI2*b/p.T;let u=M;for(let i=0;i<4;i++)u-=(u-p.e*Math.sin(u)-M)/(1-p.e*Math.cos(u));return u};
function mass(){const d=Math.min(devicePixelRatio||1,2);W=a.clientWidth;if(!W)return;hoch=W<1000;a.classList.add('bahn');a.classList.toggle('hoch',hoch);const f=Math.max(.8,Math.min(1,(Math.min((W/2-66)/1.1,640))/590));
  if(hoch){gross=Math.min(1.45,Math.max(.86,W/390));RX=Math.min(W/2-30*gross-14,330);KY=98*gross;feld.style.height=Math.round(KY*2+104*gross)+'px';P.forEach(p=>{p.gr=112*gross;p.k.firstElementChild.style.width=p.gr+'px';p.schild.style.opacity=''});zeigVorn(true)}
  else{RX=Math.min((W/2-66)/1.1,640);KY=RX*.6;feld.style.height=Math.round(KY*1.94+170)+'px';P.forEach(p=>{p.gr=p.g1*f;p.k.firstElementChild.style.width=p.gr+'px'})}
  W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0);st=[];const n=Math.round(W*H/2600);for(let i=0;i<n;i++)st.push([z(i)*W,z(i*3+1)*H,z(i*7+2),z(i*5+3)]);
  sonne.style.top=mitteY()+'px';zu();setze()}
// Karussell: dreh zählt die Planeten durch, vorn ist mehr Platz als hinten
let dreh=0,ziel=null,pause=0,auto=0,vorne=-1;const n=P.length,REIHE=li.map(l=>P.findIndex(p=>p.l===l)),mitteY=()=>feld.offsetTop+(hoch?KY+26*gross:feld.offsetHeight/2);
const bogen=u=>{let w=((u%n)+n)%n/n;if(w>.5)w-=1;w*=PI2;return w+.52*Math.sin(w)};
function ring(){const e=ruhig?1:1-Math.pow(1-Math.min(1,da/1.6),3);REIHE.forEach((pi,i)=>{const p=P[pi],w=bogen(i-dreh),k=Math.cos(w),nah=Math.pow((1+k)/2,3.6),s=.2+.8*nah;p.x=Math.sin(w)*RX*e;p.y=k*KY*e+Math.sin(t*1.1+i*1.7)*3;
  p.l.style.transform=`translate(-50%,-50%) translate(${p.x.toFixed(1)}px,${(KY+26*gross+p.y).toFixed(1)}px) scale(${(s*(.3+.7*e)).toFixed(3)})`;p.l.style.zIndex=Math.round(100+k*60);p.k.style.opacity=(.62+.38*Math.min(1,nah*3+.25)).toFixed(2)});sonne.style.zIndex=100;zeigVorn()}
function weiter(d){if(aktivZiehen)return;if(ziel!==null){const q=ziel-dreh;dreh+=q*Math.min(1,d*6);if(Math.abs(q)<.004){dreh=ziel;ziel=null;auto=0}return}
  if(pause>0){pause-=d;if(pause<=0)auto=0;return}
  // ruhiges Weiterziehen, dann ein sanfter Schwung zum nächsten Planeten
  const vor=auto;auto+=d/4.2;const weg=v=>.14*v+.86*glatt((v-.68)/.32);dreh+=weg(Math.min(1,auto))-weg(vor);if(auto>=1){auto=0;dreh=Math.round(dreh)}}
const glatt=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
function drehe(um){ziel=Math.round(ziel===null?dreh:ziel)+um;pause=7}
function zeigVorn(sofort){const i=((Math.round(dreh)%n)+n)%n;if(i===vorne&&!sofort)return;vorne=i;const k=document.getElementById(P[REIHE[i]].s),f=()=>{vorn.querySelector('b').textContent=P[REIHE[i]].schild.textContent;vorn.querySelector('p').textContent=k.querySelector('.text p').textContent;vorn.classList.remove('neu')};if(sofort)f();else{vorn.classList.add('neu');setTimeout(()=>{if(vorne===i)f()},200)}}
const vorn=document.createElement('div');vorn.className='vorn';const pf=q=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${q}"/></svg>`;
vorn.innerHTML=`<button type="button" class="dreh" aria-label="Vorheriges Projekt">${pf('M15 5l-7 7 7 7')}</button><b></b><button type="button" class="dreh" aria-label="Nächstes Projekt">${pf('M9 5l7 7-7 7')}</button><p></p><button type="button" class="hin">Zur Karte</button>`;a.append(vorn);
const[zurueck,vorwaerts]=vorn.querySelectorAll('.dreh');zurueck.onclick=()=>drehe(-1);vorwaerts.onclick=()=>drehe(1);vorn.querySelector('.hin').onclick=()=>flug(P[REIHE[vorne]].s);
// Mit dem Finger drehen
let aktivZiehen=false,x0=0,y0=0,d0=0,gezogen=false,tempoX=0,xl=0;
a.addEventListener('touchstart',e=>{if(!hoch||e.target.closest('.vorn button'))return;const f=e.touches[0];x0=xl=f.clientX;y0=f.clientY;d0=dreh;gezogen=false;tempoX=0},{passive:true});
a.addEventListener('touchmove',e=>{if(!hoch)return;const f=e.touches[0],dx=f.clientX-x0;if(!gezogen&&Math.abs(dx)>9&&Math.abs(dx)>Math.abs(f.clientY-y0)){gezogen=aktivZiehen=true;ziel=null;x0=f.clientX;d0=dreh}if(aktivZiehen){tempoX=f.clientX-xl;xl=f.clientX;dreh=d0-(f.clientX-x0)/(86*gross)}},{passive:true});
const los=()=>{if(aktivZiehen){aktivZiehen=false;ziel=Math.round(dreh-tempoX*.06);pause=7}};a.addEventListener('touchend',los);a.addEventListener('touchcancel',los);
function setze(){if(!W)return;if(hoch){ring();return}
  const e=ruhig?1:1-Math.pow(1-Math.min(1,da/2),3);
  P.forEach(p=>{const[x,y]=ort(p,kepler(p,b)),q=1+y/KY*.08;p.x=x*e;p.y=y*e;p.l.style.transform=`translate(-50%,${(-p.k.firstElementChild.offsetHeight/2).toFixed(1)}px) translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) scale(${(q*(.3+.7*e)).toFixed(3)})`;p.l.style.zIndex=p===aktiv?200:Math.round(100+y/10)});sonne.style.zIndex=100;if(takte++%12===0)schilder()}
// Namen, die sich gerade überdecken, blenden kurz aus. Der vordere Planet behält seinen
function schilder(){const da2=[];P.slice().sort((p,q)=>q.y-p.y).forEach(p=>{const b2=Math.max(p.schild.offsetWidth,10)/2,o=p.y+p.gr/2+5,u=o+p.schild.offsetHeight;p.weg=p!==aktiv&&(P.some(q=>q!==p&&Math.abs(q.x-p.x)<b2+q.gr*.42&&o<q.y+q.gr*.42&&u>q.y-q.gr*.42)||da2.some(r=>Math.abs(r[0]-p.x)<r[1]+b2&&o<r[3]&&u>r[2]));p.schild.style.opacity=p.weg?0:1;if(!p.weg)da2.push([p.x,b2,o,u])})}
function bild(){g.clearRect(0,0,W,H);
  for(const s of st){const tief=.2+s[2]*.8,x=(s[0]+sx*tief*34+t*tief*1.6)%W,y=s[1]+sy*tief*22;g.globalAlpha=(.25+.6*tief)*(.65+.35*Math.sin(t*(1+s[3]*2)+s[3]*9));g.fillStyle=s[3]>.86?'#ffd98f':s[3]<.14?'#a9c8ee':'#fff';g.beginPath();g.arc(x<0?x+W:x,y,.5+s[2]*1.25,0,PI2);g.fill()}
  if(hoch){const X=W/2,Y=mitteY();g.lineCap='round';[[1,.42],[.66,.2],[1.3,.16]].forEach(([f,o])=>{g.globalAlpha=o;g.strokeStyle='#e2bb72';g.lineWidth=1.2;g.beginPath();g.ellipse(X,Y,RX*f,KY*f,0,0,PI2);g.stroke()});
    for(let i=0;i<5;i++){const f=[1,.66,1.3,1,.66][i],w0=-t*[.55,.8,.4,.55,.8][i]+i*2.3;for(let j=0;j<18;j++){const w=w0+j*.03;g.globalAlpha=(1-j/18)*.9;g.strokeStyle='#ffe9b8';g.lineWidth=3-j*.13;g.beginPath();g.ellipse(X,Y,RX*f,KY*f,0,w,w+.032);g.stroke()}}}
  else{const X=W/2,Y=mitteY();g.lineCap='round';P.forEach(p=>{g.globalAlpha=p===aktiv?.95:.2;g.strokeStyle='#e2bb72';g.lineWidth=p===aktiv?1.6:1;g.beginPath();for(let i=0;i<=90;i++){const[x,y]=ort(p,i/90*PI2);g.lineTo(X+x,Y+y)}g.stroke();
    if(da>1.6){const u=kepler(p,b),farbe=p.l.style.getPropertyValue('--c')||'#ffe9b8';for(let j=0;j<22;j++){const q=ort(p,u+j*.026),r=ort(p,u+(j+1)*.026);g.globalAlpha=(1-j/22)*.75;g.strokeStyle=farbe;g.lineWidth=3-j*.1;g.beginPath();g.moveTo(X+q[0],Y+q[1]);g.lineTo(X+r[0],Y+r[1]);g.stroke()}}})}
  const k=t%7/1.1;if(k<1&&!ruhig){const i=Math.floor(t/7),x=W*(.15+z(i)*.6)+k*300,y=H*(.06+z(i+5)*.25)+k*110,v=g.createLinearGradient(x-110,y-40,x,y);v.addColorStop(0,'transparent');v.addColorStop(1,'#fff');g.globalAlpha=Math.sin(k*Math.PI);g.strokeStyle=v;g.lineWidth=2;g.beginPath();g.moveTo(x-110,y-40);g.lineTo(x,y);g.stroke()}
  g.globalAlpha=1}
function takt(q){lauf=0;if(!an()||!sicht||document.hidden)return;const d=Math.min((q-alt)/1000,.05);alt=q;t+=d;da+=d;tempo+=((aktiv?0:1)-tempo)*.22;if(aktiv&&tempo<.02)tempo=0;b+=d*tempo;if(hoch)weiter(d);sx+=(mx-sx)*.05;sy+=(my-sy)*.05;bild();setze();lauf=requestAnimationFrame(takt)}
function start(){if(!an())return;if(!W)mass();if(ruhig){bild();setze();return}if(!lauf&&sicht){alt=performance.now();lauf=requestAnimationFrame(takt)}}
// Karte zum Planeten: Bild, Name und was die App kann. Mit der Maus beim Drüberfahren, mit dem Finger beim Antippen
const info=document.createElement('div');info.className='info';info.innerHTML='<img alt=""><b></b><p></p><small></small><button type="button">Zur Karte</button>';a.append(info);
function auf(p){if(hoch)return;zu();aktiv=p;const k=document.getElementById(p.s);info.style.setProperty('--t',k.style.getPropertyValue('--t'));info.style.setProperty('--c',k.style.getPropertyValue('--c'));
  const[im,n,tx,sm]=info.children;im.src=k.querySelector('img').getAttribute('src');n.textContent=k.querySelector('h2').textContent;tx.textContent=k.querySelector('.text p').textContent;sm.textContent='Umlaufbahn: '+p.name;info.classList.toggle('finger',letzte==='touch');
  const X=W/2+p.x,Y=mitteY()+p.y,br=info.offsetWidth,ho=info.offsetHeight,ab=p.gr*.85+22;let x,y;
  {x=p.x<0?X+ab:X-ab-br;y=Math.max(feld.offsetTop+6,Y-ho/2)}
  info.style.left=Math.max(12,Math.min(W-br-12,x))+'px';info.style.top=Math.max(8,Math.min(H-ho-12,y))+'px';info.classList.add('da');p.l.classList.add('gross');takte=0;if(ruhig){bild();setze()}}
function zu(){if(!aktiv)return;aktiv.l.classList.remove('gross');aktiv=null;info.classList.remove('da');if(ruhig){bild();setze()}}
a.addEventListener('pointerdown',e=>{letzte=e.pointerType},true);
P.forEach(p=>{p.k.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch'){letzte='mouse';auf(p)}});p.k.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch')zu()});p.k.addEventListener('focus',()=>{if(letzte!=='touch'&&p.k.matches(':focus-visible'))auf(p)});p.k.addEventListener('blur',()=>{if(letzte!=='touch')zu()})});
document.addEventListener('click',e=>{if(aktiv&&!e.target.closest('.weltall li a,.info'))zu()});
new ResizeObserver(()=>{mass();if(W)bild()}).observe(a);
new IntersectionObserver(e=>{sicht=e[0].isIntersecting;start()},{threshold:.12}).observe(a);
document.addEventListener('visibilitychange',start);new MutationObserver(()=>{mass();start()}).observe(h,{attributes:true,attributeFilter:['data-d']});
a.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1});
a.addEventListener('touchmove',e=>{const f=e.touches[0];mx=f.clientX/innerWidth*2-1;my=f.clientY/innerHeight*2-1},{passive:true});
// Im Stapel kleben die Karten, deshalb wird das Ziel aus den Höhen berechnet
function flug(s){const ul=document.querySelector('.projekte'),z=document.getElementById(s);zu();let y;
  if(getComputedStyle(z).position==='sticky'){y=ul.getBoundingClientRect().top+scrollY;for(const l of ul.children){if(l===z)break;y+=l.offsetHeight+parseFloat(getComputedStyle(l).marginBottom)}}
  else y=z.getBoundingClientRect().top+scrollY;
  scrollTo({top:y-Math.max(20,(innerHeight-z.offsetHeight)/2),behavior:ruhig?'auto':'smooth'});z.firstElementChild.focus({preventScroll:true})}
a.addEventListener('click',e=>{if(e.target.closest('.info')){if(aktiv)flug(aktiv.s);return}const k=e.target.closest('li a');if(!k)return;e.preventDefault();const p=P.find(q=>q.k===k);if(hoch){if(gezogen)return;const i=REIHE.indexOf(P.indexOf(p));if(i===vorne)flug(p.s);else{let q=((i-Math.round(dreh))%n+n)%n;if(q>n/2)q-=n;drehe(q)}}else if(letzte==='touch'&&aktiv!==p)auf(p);else flug(p.s)});
start();
})();
