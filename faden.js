// Lichtfäden auf jeder Karte: Sie laufen unter dem Text entlang, ordnen sich und speisen das App-Bild
(function(){
const h=document.documentElement,ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches,alle=[];
const an=()=>h.dataset.d==='26',glatt=x=>x<=0?0:x>=1?1:x*x*(3-2*x),z=n=>{const v=Math.sin(n*127.1)*43758.5453;return v-Math.floor(v)};
function neu(c,farbe,art,nr){const f={c:c,g:c.getContext('2d'),farbe:farbe||'#e2bb72',art:art,W:0,H:0,t:nr*3.7,da:0,sicht:false,fd:[]};
  const N=art==='karte'?20:art==='kopf'?30:16;
  for(let i=0;i<N;i++)f.fd.push({u:i/(N-1),a:z(i+nr*41)*6.28,b:z(i*3+nr*17)*6.28,f:1+z(i*7+nr)*1.5,s:.5+z(i*11+nr)*.6,o:z(i*13+nr*5),v:.09+z(i*19+nr)*.09,p:i%2===0});
  alle.push(f);new ResizeObserver(()=>{mass(f);if(f.W&&an())bild(f)}).observe(c);new IntersectionObserver(e=>{f.sicht=e[0].isIntersecting;los()},{threshold:art==='karte'?.2:0}).observe(c);return f}
function mass(f){const r=f.c,d=Math.min(devicePixelRatio||1,2),W=r.clientWidth,H=r.clientHeight;if(!W){f.W=0;return}f.W=W;f.H=H;f.c.width=W*d;f.c.height=H*d;f.g.setTransform(d,0,0,d,0,0);
  if(f.art==='karte'){const b=f.li.querySelector('.bild');f.quer=b.offsetLeft>W*.2;f.zx=b.offsetLeft/W;f.zm=b.offsetTop+b.offsetHeight/2;f.zh=b.offsetHeight*.8}}
function y(f,s,x){const q=x/f.W,H=f.H;let o,m,b,w;
  if(f.art==='karte'&&f.quer){o=glatt((q-.27)/(f.zx-.12));m=H*.9+(f.zm-H*.9)*o;b=H*.05+(f.zh-H*.05)*o;w=H*.045}
  else if(f.art==='karte'){o=glatt(q/.8);m=f.zm;b=f.zh*(.25+.8*o);w=f.zh*.2}
  else if(f.art==='kopf'){o=glatt((q-(f.W<900?.1:.42))/.5);m=H*(.88-.38*o);b=H*(.05+.85*o);w=H*.06}
  else{o=1;m=H/2;b=H*.96;w=H*.012}
  const l=f.art==='feld'?1:(1-o)*(1-o*.5);
  return m+(s.u-.5)*b+l*w*(Math.sin(q*9*s.f+s.a+f.t*s.s)+.6*Math.sin(q*16+s.b-f.t*s.s*.7))}
function bild(f){const g=f.g,W=f.W,e=ruhig?1:Math.min(1,f.da/1.5),front=(1-Math.pow(1-e,2.4))*(W+40);g.clearRect(0,0,W,f.H);g.globalCompositeOperation='lighter';g.lineCap='round';
  for(const s of f.fd){g.beginPath();const ende=front-s.o*60*(1-e);for(let x=-12;x<=ende;x+=12)g.lineTo(x,y(f,s,x));
    g.strokeStyle=s.p?f.farbe:'#d9b36c';g.globalAlpha=f.art==='feld'?.22:s.p?.5:.34;g.lineWidth=s.p?1.4:1;g.stroke();
    if(e<1&&ende>0){g.globalAlpha=1-e*.6;g.fillStyle='#fff6df';g.beginPath();g.arc(ende,y(f,s,ende),2,0,6.3);g.fill()}
    else if(!ruhig){const k=((f.t*s.v+s.o)%1.2)*W;for(let j=0;j<5;j++){const a=k-j*17,b=a-17;if(a<0||b>W)continue;g.beginPath();g.moveTo(a,y(f,s,a));g.lineTo(b,y(f,s,b));g.strokeStyle=s.p?f.farbe:'#ffe9b8';g.globalAlpha=(1-j/5)*(f.art==='feld'?.6:.95);g.lineWidth=2.5-j*.3;g.stroke()}}}
  g.globalAlpha=1}
let lauf=0,alt=0;
function verdeckt(f){if(f.art!=='karte')return false;const n=f.li.nextElementSibling;return n&&n.getBoundingClientRect().top<f.li.getBoundingClientRect().top+70}
function takt(q){lauf=0;if(!an()||document.hidden)return;const d=Math.min((q-alt)/1000,.05);alt=q;let aktiv=false;
  for(const f of alle){if(!f.sicht||!f.W)continue;aktiv=true;if(verdeckt(f))continue;f.t+=d;f.da+=d;if(f.li&&f.da>.75)f.li.classList.remove('wart');bild(f)}
  if(aktiv)lauf=requestAnimationFrame(takt)}
function los(){if(!an())return;if(ruhig){alle.forEach(f=>{if(!f.W)mass(f);if(f.W)bild(f)});return}if(!lauf){alt=performance.now();lauf=requestAnimationFrame(takt)}}
document.querySelectorAll('.projekte li').forEach((l,i)=>{const c=document.createElement('canvas');c.className='faden';c.setAttribute('aria-hidden','true');l.firstElementChild.prepend(c);const f=neu(c,l.style.getPropertyValue('--c').trim(),'karte',i+1);f.li=l;if(!ruhig)l.classList.add('wart')});
const dk=document.querySelector('.detail header'),w=document.querySelector('.weitere');
[[dk,'kopf'],[w,'feld']].forEach(([e,art])=>{if(!e)return;const c=document.createElement('canvas');c.className='faden';c.setAttribute('aria-hidden','true');e.prepend(c);neu(c,getComputedStyle(e).getPropertyValue('--c').trim(),art,12)});
// Licht läuft einmal um den Rand der Felder
const io=new IntersectionObserver(es=>es.forEach((e,i)=>{if(e.isIntersecting){setTimeout(()=>e.target.classList.add('an'),i*260);io.unobserve(e.target)}}),{threshold:.3});
document.querySelectorAll('.weitere li,.texte,.galerie button').forEach(e=>io.observe(e));
document.addEventListener('visibilitychange',los);new MutationObserver(()=>{alle.forEach(mass);los()}).observe(h,{attributes:true,attributeFilter:['data-d']});los();
})();
