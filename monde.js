// Automatisierung n8n: jeder Ablauf kreist als Mond um den Planeten. Neue Abläufe einfach in der Liste ergänzen, die Bahnen verteilen sich von selbst.
(function(){
const a=document.querySelector('.mondwelt');if(!a)return;
const c=a.querySelector('canvas'),g=c.getContext('2d'),li=[...a.querySelectorAll('li')],mitte=a.querySelector('.mitte'),ruhig='ruhe' in document.documentElement.dataset||matchMedia('(prefers-reduced-motion:reduce)').matches,PI2=Math.PI*2,z=n=>{const v=Math.sin(n*127.1)*43758.5453;return v-Math.floor(v)};
// Bis zu vier Monde teilen sich eine Bahn, ab fünf gibt es zwei. Auf dem Handy stehen ab sechs alle in Reihen, sonst wird es zu eng
const innen=li.length>4?Math.floor(li.length*.4):li.length,P=li.map((l,i)=>{const aussen=i>=innen,n=aussen?li.length-innen:innen,k=aussen?i-innen:i;return{l,aussen,w:k/n*PI2+(aussen?.5:.45),v:aussen?-.055:.085}});
let W=0,H=0,X=0,Y=0,B=[],st=[],t=0,tempo=1,halt=false,lauf=0,alt=0,sicht=false,frei=false;
function mass(){const d=Math.min(devicePixelRatio||1,2);W=a.clientWidth;if(!W)return;frei=W<700&&li.length>4;a.classList.toggle('bahn',!frei);a.classList.toggle('viele',li.length>4);if(frei){li.forEach(l=>l.style.transform='');mitte.style.top=''}H=a.clientHeight;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0);const schmal=W<700,zwei=li.length>innen;X=W/2;Y=H*.46;const RX=Math.min(W/2-(schmal?62:110),470),RY=schmal?H*.31:H*.3;
  B=zwei?[[RX*.68,RY*.68],[RX,RY]]:[[RX*(schmal?1:.86),RY]];if(!frei)mitte.style.top=Y+'px';st=[];for(let i=0;i<W*H/2600;i++)st.push([z(i)*W,z(i*3+1)*H,z(i*7+2),z(i*5+3)])}
function bild(){if(!W)return;g.clearRect(0,0,W,H);for(const s of st){g.globalAlpha=(.25+.6*s[2])*(.65+.35*Math.sin(t*(1+s[3]*2)+s[3]*9));g.fillStyle=s[3]>.86?'#ffd98f':s[3]<.14?'#a9c8ee':'#fff';g.beginPath();g.arc(s[0],s[1],.5+s[2]*1.2,0,PI2);g.fill()}
  if(frei){g.globalAlpha=1;return}
  g.lineWidth=1.2;g.strokeStyle='#e2bb72';B.forEach(([x,y])=>{g.globalAlpha=.38;g.beginPath();g.ellipse(X,Y,x,y,0,0,PI2);g.stroke()});
  P.forEach(p=>{const[x,y]=B[p.aussen?1:0],r=Math.sign(p.v);g.strokeStyle=p.l.style.getPropertyValue('--c');g.lineCap='round';for(let j=0;j<26;j++){const w=p.w-r*j*.026;g.globalAlpha=(1-j/26)*.85;g.lineWidth=3.4-j*.11;g.beginPath();g.ellipse(X,Y,x,y,0,Math.min(w,w-r*.028),Math.max(w,w-r*.028));g.stroke()}
    const k=Math.sin(p.w),s=1+k*.14;p.l.style.transform=`translate(-50%,-${p.l.firstElementChild.firstElementChild.offsetHeight/2}px) translate(${(X+Math.cos(p.w)*x).toFixed(1)}px,${(Y+k*y).toFixed(1)}px) scale(${s.toFixed(3)})`;p.l.style.zIndex=k>0?3:1});g.globalAlpha=1}
function takt(q){lauf=0;if(!sicht||document.hidden)return;const d=Math.min((q-alt)/1000,.05);alt=q;t+=d;tempo+=((halt?0:1)-tempo)*.12;P.forEach(p=>p.w+=p.v*d*tempo);bild();lauf=requestAnimationFrame(takt)}
function start(){if(ruhig){bild();return}if(!lauf&&sicht){alt=performance.now();lauf=requestAnimationFrame(takt)}}
li.forEach(l=>{const k=l.firstElementChild;k.addEventListener('pointerenter',()=>halt=true);k.addEventListener('pointerleave',()=>halt=false);k.addEventListener('focus',()=>halt=true);k.addEventListener('blur',()=>halt=false)});
new ResizeObserver(()=>{mass();bild()}).observe(a);new IntersectionObserver(e=>{sicht=e[0].isIntersecting;start()}).observe(a);document.addEventListener('visibilitychange',start);
})();
