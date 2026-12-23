// Jede App hat ihre eigene Bewegung, passend zum Inhalt
(function(){
const h=document.documentElement,ruhig='ruhe' in document.documentElement.dataset,alle=[],G='#e2bb72',HELL='#fff3d6',S=Math.sin,C=Math.cos,PI2=Math.PI*2;
const an=()=>/^2[16]$/.test(h.dataset.d),z=n=>{const v=S(n*127.1)*43758.5453;return v-Math.floor(v)},r1=x=>x-Math.floor(x);
const bunt=['#f2a9a0','#f6cf7a','#a8d8c6','#a9c8ee','#e2b4e0','#e2bb72'];
const A=(f,v)=>{f.g.globalAlpha=Math.max(0,Math.min(1,v*f.e))};
const punkt=(g,x,y,r)=>{g.beginPath();g.arc(x,y,r,0,PI2);g.fill()};
const linie=(g,p)=>{g.beginPath();p.forEach(q=>g.lineTo(q[0],q[1]));g.stroke()};
const M={
// Automatisierung n8n: ein Impuls läuft von Baustein zu Baustein
'automatisierung-n8n'(f,g,W,H,t){const ab=96,s=15,z3=Math.max(3,Math.round(H/120));for(let r=0;r<z3;r++){const y=(r+.5)/z3*H,n=Math.ceil(W/ab)+1,k=r1(t*(.09+z(r)*.05)+z(r+4))*(n+1)-.5,v=r%2*ab/2;g.lineWidth=1.4;for(let i=0;i<n;i++){const x=i*ab-v,d=Math.abs(i-k),l=Math.max(0,1-d);g.strokeStyle=f.farbe;A(f,.35);linie(g,[[x+s,y],[x+ab-s,y]]);g.strokeStyle=l>.05?HELL:f.farbe;A(f,.4+l*.6);g.beginPath();g.roundRect(x-s,y-s,s*2,s*2,7);g.stroke();if(l>0){g.fillStyle=G;A(f,l*.8);g.fill()}}g.fillStyle=HELL;A(f,1);punkt(g,k*ab-v,y,3.4)}},
// Event-App: ein Kalender, in dem immer wieder andere Tage aufleuchten
'event-app'(f,g,W,H,t){const s=Math.max(34,Math.min(54,H/7)),ab=s*1.35,n=Math.ceil(W/ab)+1,m=Math.ceil(H/ab)+1;g.lineWidth=1.4;for(let y=0;y<m;y++)for(let x=0;x<n;x++){const i=y*n+x,q=t*(.1+z(i)*.08)+z(i*3+1),k=r1(q),an=z(i*7+Math.floor(q)*13)>.72?S(k*Math.PI):0,X=x*ab-ab*.3,Y=y*ab-ab*.3;g.strokeStyle=f.farbe;A(f,.26);g.beginPath();g.roundRect(X,Y,s,s,9);g.stroke();if(an>.02){g.fillStyle=i%3?G:bunt[0];A(f,an*.75);g.fill();g.fillStyle=HELL;A(f,an);punkt(g,X+s/2,Y+s/2,3.4)}}},
// n8n Beitragssuche: ein Radar tastet ab, Treffer leuchten auf
'n8n-linkedin-beitraege'(f,g,W,H,t){const R=Math.max(f.mw*.62,H*.55),w=t*.7%PI2;g.strokeStyle=f.farbe;g.lineWidth=1.2;for(let i=1;i<5;i++){A(f,.34);g.beginPath();g.arc(f.mx,f.my,R*i/4,0,PI2);g.stroke()}for(let i=0;i<40;i++){const a=w-i*.018;g.strokeStyle=HELL;g.lineWidth=2;A(f,(1-i/40)*.32);linie(g,[[f.mx,f.my],[f.mx+C(a)*R,f.my+S(a)*R]])}for(let i=0;i<26;i++){const a=z(i*3)*PI2,r=R*(.2+z(i*7)*.78),q=((w-a)%PI2+PI2)%PI2,l=Math.exp(-q*.9),gut=i%8===0;g.fillStyle=gut?G:HELL;A(f,.15+l*.85);punkt(g,f.mx+C(a)*r,f.my+S(a)*r,(gut?4.5:2.2)+l*2)}},
// Lingoloop: Klang einer Stimme
'lingoloop'(f,g,W,H,t){const n=Math.floor(W/11),m=f.my;g.lineWidth=4;g.lineCap='round';for(let i=0;i<n;i++){const q=i/n,rede=.35+.65*Math.pow(Math.abs(S(q*5-t*.9)),1.5),v=Math.abs(S(i*.55+t*2.2)*.5+S(i*.23-t*1.5)*.35+S(i*1.7+t*3.1)*.25)*rede,l=4+v*H*.6*f.e;g.strokeStyle=i%5===0?G:f.farbe;A(f,.3+v*.6);linie(g,[[i*11+6,m-l],[i*11+6,m+l]])}},
// Kopfsache: Sterne, die sich zu Figuren verbinden
'kopfsache'(f,g,W,H,t){const n=Math.min(90,Math.round(W*H/6500)),p=[];for(let i=0;i<n;i++)p.push([r1(z(i)+t*.006*(z(i+9)-.5))*W+S(t*.3+i)*8,r1(z(i*3+1)+t*.005*(z(i+4)-.5))*H+C(t*.26+i*2)*8]);
  g.strokeStyle=f.farbe;g.lineWidth=1;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const d=Math.hypot(p[i][0]-p[j][0],p[i][1]-p[j][1]);if(d<96){A(f,(1-d/96)*(.35+.4*S(t*.8+i+j)));linie(g,[p[i],p[j]])}}
  p.forEach((q,i)=>{const b=.5+.5*S(t*(1+z(i)*1.6)+i);g.fillStyle=i%4?HELL:G;A(f,.35+b*.65);punkt(g,q[0],q[1],1+z(i+7)*1.7+b*.7);if(i%9===0){A(f,b*.7);g.strokeStyle=HELL;linie(g,[[q[0]-8*b,q[1]],[q[0]+8*b,q[1]]]);linie(g,[[q[0],q[1]-8*b],[q[0],q[1]+8*b]])}})},
// Lern-App: Kreide schreibt Zahlen und Zeichen
'lern-app'(f,g,W,H,t){const s='3+A=7b×2?5–1c',n=Math.round(W/75),gr=Math.min(82,H*.2);g.textAlign='center';g.textBaseline='middle';g.lineWidth=1.8;for(let i=0;i<n;i++){const k=t*.16+z(i*5),run=Math.floor(k),q=k-run,x=(i+.5)/n*W+(z(i+run*7)-.5)*40,y=(i%2?.14:.86)*H+(z(i*2+run)-.5)*H*.16,d=Math.min(1,q/.45),l=gr*3;g.font=(gr*(.7+z(i+run)*.5))+'px Marcellus,serif';g.setLineDash([l*d,l*3]);g.strokeStyle=i%3?f.farbe:G;A(f,q>.8?(1-q)*4.2:.85);g.save();g.translate(x,y);g.rotate((z(i+run*3)-.5)*.5);g.strokeText(s[(i*5+run*3)%s.length],0,0);g.restore()}g.setLineDash([])},
// KI und Automation: Daten laufen durch Leiterbahnen
'ki-einfach-erklaert'(f,g,W,H,t){if(!f.bahn||f.bw!==W){f.bw=W;f.bahn=[];const n=Math.round(H/30);for(let i=0;i<n;i++){let x=-10,y=(i+.5)/n*H;const p=[[x,y]];let k=0;while(x<W+20){x+=50+z(i*31+k)*120;p.push([x,y]);const d=(z(i*17+k*5)-.5)>0?30:-30;if(z(i*7+k)>.45&&y+d>8&&y+d<H-8){x+=30;y+=d;p.push([x,y])}k++}f.bahn.push(p)}}
  f.bahn.forEach((p,i)=>{g.strokeStyle=f.farbe;g.lineWidth=1.2;A(f,.3);linie(g,p);p.forEach((q,j)=>{if((i+j)%3===0){const b=.5+.5*S(t*2-q[0]*.02+i);A(f,.3+b*.6);g.fillStyle=G;punkt(g,q[0],q[1],2+b*1.6)}});
    for(let w=0;w<2;w++){const kopf=r1(t*(.07+z(i)*.06)+z(i+3)+w*.5)*(W+120)-30;g.lineWidth=2.6;g.strokeStyle=HELL;for(let j=1;j<p.length;j++){const a=p[j-1],b=p[j],s=Math.max(a[0],kopf-46),e=Math.min(b[0],kopf);if(s<e){const y=x=>a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);A(f,.9);linie(g,[[s,y(s)],[e,y(e)]])}}}})},
// PicTrac: Eine Stiftlinie zeichnet große Blüten
'pictrac'(f,g,W,H,t){const k=t/11,run=Math.floor(k),q=k-run,[a,b]=[[5,3],[7,2],[4,3],[9,4]][run%4],R=Math.min(f.mw*.56,H*.62),n=900,d=Math.min(1,q/.82),P=i=>{const w=i/n*PI2*b,r=R*(.58+.42*C(w*a/b));return[f.mx+r*C(w)*1.12,f.my+r*S(w)]};
  g.lineJoin='round';g.lineWidth=2;g.strokeStyle=f.farbe;A(f,(q>.88?(1-q)/.12:1)*.75);const p=[];for(let i=0;i<=n*d;i++)p.push(P(i));linie(g,p);const s=p.slice(-60);g.strokeStyle=G;g.lineWidth=3.4;if(d<1){A(f,.95);linie(g,s);const e=s[s.length-1];g.fillStyle=HELL;A(f,.3);punkt(g,e[0],e[1],13);A(f,1);punkt(g,e[0],e[1],4.5)}},
// Kreativ-Games: Konfetti
'kreativ-games'(f,g,W,H,t){const n=Math.round(W/13);g.globalCompositeOperation='source-over';for(let i=0;i<n;i++){const y=r1(z(i*3)+t*(.035+z(i)*.05))*(H+40)-20,x=z(i*7+2)*W+S(t*(.6+z(i))+i)*26,s=5+z(i*5)*8;g.fillStyle=bunt[i%6];A(f,.9);g.save();g.translate(x,y);g.rotate(t*(z(i+8)-.5)*3+i);g.scale(1,Math.abs(C(t*(1+z(i+1))+i))*.85+.15);if(i%3===0)punkt(g,0,0,s*.62);else if(i%3===1)g.fillRect(-s/2,-s/2,s,s);else g.fillRect(-s,-s*.22,s*2,s*.44);g.restore()}},
// Buchstaben-Quiz: Buchstaben steigen auf, zwei leuchten
'buchstaben-quiz'(f,g,W,H,t){const n=Math.round(W/30),a='ABCDEFGHIJKLMNOPRSTUVWZ',hell=Math.floor(t/2.2);g.textAlign='center';g.textBaseline='middle';for(let i=0;i<n;i++){const k=z(i*3)+t*(.02+z(i)*.03),run=Math.floor(k),y=H+40-(k-run)*(H+80),x=(i+.5)/n*W+S(t*.5+i)*14,w=(i+hell*5)%n<2,q=r1(t/2.2);g.font=(22+z(i*9)*44)+'px Marcellus,serif';g.fillStyle=w?G:f.farbe;A(f,w?.45+.55*S(q*Math.PI):.5);g.fillText(a[Math.floor(z(i*13+run)*a.length)],x,y)}},
// Wetterwerk: Regen mit Ringen auf dem Wasser
'wetterwerk'(f,g,W,H,t){const n=Math.round(W/7),bo=H*.93;g.lineCap='round';for(let i=0;i<n;i++){const v=.5+z(i)*.6,q=r1(z(i*3)+t*v),l=12+v*18,y=q*(bo+30)-30,x=z(i*7)*(W+120)-y*.16;g.strokeStyle=i%7?f.farbe:HELL;g.lineWidth=.8+v;A(f,.3+v*.5);linie(g,[[x,y],[x+l*.16,y-l]])}
  g.lineWidth=1.3;g.strokeStyle=G;for(let i=0;i<W/55;i++){const k=t*.7+z(i*5),run=Math.floor(k),q=k-run,x=z(i*11+run)*W,y=bo-z(i+run*3)*H*.05;A(f,(1-q)*.8);g.beginPath();g.ellipse(x,y,q*34,q*9,0,0,PI2);g.stroke()}},
// Trading-Lerncenter: Kerzen laufen durch
'trading-lerncenter'(f,g,W,H,t){const b=30,o=t*.55,i0=Math.floor(o),P=i=>.5+.22*S(i*.31)+.13*S(i*.83+1)+.1*S(i*1.9+2)+(z(i)-.5)*.1;for(let j=-1;j<W/b+1;j++){const i=i0+j,x=(i-o)*b+b/2;let a=P(i),e=P(i+1);const neu=x>W-b*2.2;if(neu)e=a+(e-a)*(.5+.5*S(t*3));const hoch=e>a,y=v=>H*(.97-v*.94),d=Math.max(a,e)+z(i*3)*.08,l=Math.min(a,e)-z(i*5)*.08;g.strokeStyle=g.fillStyle=hoch?G:f.farbe;g.lineWidth=1.4;A(f,hoch?.75:.45);linie(g,[[x,y(d)],[x,y(l)]]);const s=y(Math.max(a,e)),u=Math.max(3,Math.abs(y(a)-y(e)));if(hoch)g.fillRect(x-8,s,16,u);else g.strokeRect(x-8,s,16,u)}},
// Trading-Journal: Ein Tag nach dem anderen wird zur Linie
'trading-journal'(f,g,W,H,t){const b=74,o=t*.32,i0=Math.floor(o),P=i=>H*(.5-.3*S(i*.55)-.12*S(i*1.37+1)-(z(i)-.5)*.2),p=[];for(let j=-1;j<W/b+2;j++){const i=i0+j,x=(i-o)*b;p.push([x,P(i),i]);g.strokeStyle=f.farbe;g.lineWidth=1;g.setLineDash([2,9]);A(f,.35);linie(g,[[x,0],[x,H]])}g.setLineDash([]);
  const zug=()=>{g.beginPath();p.forEach((q,k)=>{if(!k)g.moveTo(q[0],q[1]);else{const v=p[k-1],m=(v[0]+q[0])/2;g.bezierCurveTo(m,v[1],m,q[1],q[0],q[1])}})};zug();g.lineTo(p[p.length-1][0],H);g.lineTo(p[0][0],H);const v=g.createLinearGradient(0,H*.1,0,H);v.addColorStop(0,f.farbe);v.addColorStop(1,'transparent');g.fillStyle=v;A(f,.2);g.fill();zug();g.strokeStyle=G;g.lineWidth=2.4;A(f,.9);g.stroke();p.forEach(q=>{const k=.5+.5*S(t*2.4-q[2]*1.3);g.fillStyle=HELL;A(f,.25*k);punkt(g,q[0],q[1],13*k);A(f,1);punkt(g,q[0],q[1],3.6)})},
// Neuro-Bücher: Ein Licht findet den Weg durchs Labyrinth
'neuro-buecher'(f,g,W,H,t){const D=11,run=Math.floor(t/D),q=t/D-run;if(f.lab!==run+':'+W){f.lab=run+':'+W;const s=Math.max(26,Math.min(46,H/11)),n=Math.ceil(W/s),m=Math.ceil(H/s),offen=new Set(),her=Array(n*m).fill(-2),st=[(m-1-(run%3))*n];her[st[0]]=-1;let k=run*17+3;
    while(st.length){const c=st[st.length-1],x=c%n,y=c/n|0,fr=[[1,0],[-1,0],[0,1],[0,-1]].map(d=>[x+d[0],y+d[1]]).filter(p=>p[0]>=0&&p[1]>=0&&p[0]<n&&p[1]<m&&her[p[1]*n+p[0]]===-2);if(!fr.length){st.pop();continue}const p=fr[Math.floor(z(k++)*fr.length)],e=p[1]*n+p[0];her[e]=c;offen.add(Math.min(c,e)+'-'+Math.max(c,e));st.push(e)}
    const wd=[];for(let y=0;y<m;y++)for(let x=0;x<n;x++){const c=y*n+x;if(x<n-1&&!offen.has(c+'-'+(c+1)))wd.push([(x+1)*s,y*s,(x+1)*s,(y+1)*s]);if(y<m-1&&!offen.has(c+'-'+(c+n)))wd.push([x*s,(y+1)*s,(x+1)*s,(y+1)*s])}
    const weg=[];let c=(1+run%3)*n-1;while(c>=0){weg.unshift([(c%n+.5)*s,((c/n|0)+.5)*s]);c=her[c]}f.wd=wd;f.weg=weg}
  const a=Math.min(1,q*9,(1-q)*9);g.lineCap='round';g.strokeStyle=f.farbe;g.lineWidth=1.6;A(f,.34*a);g.beginPath();f.wd.forEach(w=>{g.moveTo(w[0],w[1]);g.lineTo(w[2],w[3])});g.stroke();
  const L=f.weg.length-1,b=Math.min(1,q/.84)*L,i=Math.min(L-1,Math.floor(b)),u=b-i,e=[f.weg[i][0]+(f.weg[i+1][0]-f.weg[i][0])*u,f.weg[i][1]+(f.weg[i+1][1]-f.weg[i][1])*u],p=f.weg.slice(0,i+1).concat([e]);g.lineJoin='round';g.strokeStyle='#c6ff1a';g.lineWidth=9;A(f,.16*a);linie(g,p);g.lineWidth=3;A(f,.95*a);linie(g,p);g.fillStyle='#f6ffd8';A(f,.35*a);punkt(g,e[0],e[1],13);A(f,a);punkt(g,e[0],e[1],5)},
// Bastelbücher: gefaltete Flieger und Schmetterlinge
'bastelbuecher'(f,g,W,H,t){g.globalCompositeOperation='source-over';const n=Math.max(5,Math.round(W/125)),drei=(p,c,a)=>{g.fillStyle=c;A(f,a);g.beginPath();p.forEach(q=>g.lineTo(q[0],q[1]));g.closePath();g.fill()};g.lineJoin='round';
  for(let i=0;i<n;i++){const v=.028+z(i)*.03,q=r1(z(i*3+1)+t*v),B=H*(.1+.8*((i*.618)%1)),y=x=>B+S(x*.008+i*2)*H*.09-x*.03,x=q*(W+240)-120,s=15+z(i*5)*14,w=Math.atan2(y(x+4)-y(x-4),8);
    g.setLineDash([3,9]);g.lineWidth=1.6;g.strokeStyle='#ffe3cf';A(f,.5);const p=[];for(let k=0;k<16;k++)p.push([x-s-k*9,y(x-s-k*9)]);linie(g,p);g.setLineDash([]);
    const c=[['#fff6ec','#e3c9b4'],['#f6cf7a','#cf9f3e'],['#a9c8ee','#6f97c9'],['#a8d8c6','#68a58e'],['#f2a9a0','#cc6f64']][i%5];g.save();g.translate(x,y(x));g.rotate(w);drei([[s*1.5,0],[-s,-s*.78],[-s*.55,-s*.05]],c[0],1);drei([[s*1.5,0],[-s*.55,-s*.05],[-s*.75,s*.34]],c[1],1);drei([[s*1.5,0],[-s*.75,s*.34],[-s*.95,s*.62]],c[0],.95);g.restore()}
  for(let i=0;i<Math.round(W/260)+1;i++){const x=W*r1(z(i*7+2)+.012*t)+S(t*.7+i)*22,y=H*(.14+.72*z(i*11+5))+C(t*.9+i*2)*20,s=17+z(i)*9,k=.3+.7*Math.abs(S(t*3.2+i)),c=[['#f58a78','#ffb9a8'],['#f6cf7a','#ffe9b8'],['#c8b6f0','#e6dcff']][i%3];g.save();g.translate(x,y);g.rotate(S(t*.6+i)*.35);for(const r of[-1,1]){drei([[0,0],[r*s*1.5*k,-s*1.15],[r*s*1.15*k,s*.12]],c[0],1);drei([[0,0],[r*s*1.15*k,s*.12],[r*s*.6*k,s*1.0]],c[1],1)}g.strokeStyle='#3a1d12';g.lineWidth=2;A(f,.9);linie(g,[[0,-s*.5],[0,s*.6]]);g.restore()}},
// Riffwerk: schwingende Saiten
'riffwerk'(f,g,W,H,t){for(let i=0;i<6;i++){const y=H*(.14+i*.145),k=r1(t*.36-i*.11),a=Math.exp(-k*4.2)*H*.055,p=[];for(let x=0;x<=W;x+=5)p.push([x,y+a*S(x/W*Math.PI*(2+i%3))*C(t*34)]);g.lineWidth=2.4-i*.28;g.strokeStyle=k<.35?HELL:G;A(f,.3+Math.exp(-k*3)*.65);linie(g,p)}},
// Binaural Beats: zwei Töne überlagern sich
'binaural-beats'(f,g,W,H,t){[[.052,1.3,'#a9c8ee',.5],[.058,1.5,'#f2a9a0',.5],[0,0,G,.95]].forEach(([k,v,c,a],n)=>{const p=[];for(let x=0;x<=W;x+=4){const s=S(x*.052-t*1.3),u=S(x*.058-t*1.5);p.push([x,H/2+(n<2?S(x*k-t*v)*H*(f.art==='feld'?.2:.36):(s+u)*H*(f.art==='feld'?.2:.22))])}g.strokeStyle=c;g.lineWidth=n<2?1.2:2;A(f,a);linie(g,p)})},
// Kopfkino: ein Filmstreifen, in dessen Bildern innere Bilder aufleuchten
'kopfkino'(f,g,W,H,t){const fh=Math.min(H*.5,150),y0=f.my-fh/2,fw=fh*1.25,o=(t*22)%(fw+14),n=Math.ceil(W/(fw+14))+2;g.strokeStyle=f.farbe;g.lineWidth=1.2;A(f,.35);linie(g,[[0,y0],[W,y0]]);linie(g,[[0,y0+fh],[W,y0+fh]]);
  for(let i=-1;i<n;i++){const x=i*(fw+14)-o,k=Math.floor((t*22)/(fw+14))+i;g.fillStyle=f.farbe;for(let j=0;j<4;j++){A(f,.3);g.fillRect(x+j*fw/4+6,y0+5,fw/8,7);g.fillRect(x+j*fw/4+6,y0+fh-12,fw/8,7)}
    g.strokeStyle=f.farbe;A(f,.4);g.strokeRect(x,y0+18,fw,fh-36);const b=.5+.5*S(t*.9+k*1.3),c=bunt[((k%6)+6)%6],q=g.createRadialGradient(x+fw/2,f.my,0,x+fw/2,f.my,fh*.34);q.addColorStop(0,c);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;A(f,.25+b*.6);g.fillRect(x+2,y0+20,fw-4,fh-40)}},
// Kochplaner: Dampf steigt auf
'kochplaner'(f,g,W,H,t){const n=Math.round(W/34);g.lineCap='round';for(let i=0;i<n;i++){const x=(i+.5)/n*W,k=r1(t*(.12+z(i)*.08)+z(i*3)),y0=H*1.25-k*H*1.5,p=[];for(let j=0;j<=26;j++)p.push([x+S(j*.28+t*1.2+i)*(4+j*.42),y0-j*H*.018]);g.strokeStyle=i%3?f.farbe:G;g.lineWidth=2.6;A(f,S(k*Math.PI)*.6);linie(g,p)}},
// 3D-Wissensvideos: drehende Würfel
'3d'(f,g,W,H,t){[[.84,.5,.3],[.62,.72,.15],[.5,.25,.1]].forEach(([qx,qy,qs],n)=>{const s=H*qs,a=t*.5+n*2,b=t*.33+n,p=[];for(let i=0;i<8;i++){let x=i&1?1:-1,y=i&2?1:-1,w=i&4?1:-1;[x,w]=[x*C(a)-w*S(a),x*S(a)+w*C(a)];[y,w]=[y*C(b)-w*S(b),y*S(b)+w*C(b)];const d=3.4/(3.4+w);p.push([W*qx+x*s*d*.8,H*qy+y*s*d*.8])}g.strokeStyle=n?f.farbe:G;g.lineWidth=1.6;A(f,.75);for(let i=0;i<8;i++)for(const k of[1,2,4])if(!(i&k))linie(g,[p[i],p[i|k]]);g.fillStyle=HELL;A(f,.9);p.forEach(q=>punkt(g,q[0],q[1],2.2))})}};
M['n8n-instagram-linkedin']=M['automatisierung-n8n'];
function neu(e,name,farbe,art,nr){if(!M[name])return;const c=document.createElement('canvas');c.className='faden';c.setAttribute('aria-hidden','true');e.prepend(c);
  const f={c:c,g:c.getContext('2d'),m:M[name],farbe:farbe||'#cdbfa6',art:art,W:0,H:0,t:nr*2.3+3,da:0,e:0,sicht:false};alle.push(f);
  new ResizeObserver(()=>{mass(f);if(f.W&&an())bild(f)}).observe(c);new IntersectionObserver(q=>{f.sicht=q[0].isIntersecting;los()},{threshold:art==='karte'?.15:0}).observe(c);return f}
function mass(f){const d=Math.min(devicePixelRatio||1,2),W=f.c.clientWidth,H=f.c.clientHeight;if(!W){f.W=0;return}f.W=W;f.H=H;f.c.width=W*d;f.c.height=H*d;f.g.setTransform(d,0,0,d,0,0);let m;
  f.mx=W*.72;f.my=H/2;f.mw=W*.5;
  if(f.art==='karte'){const b=f.li.querySelector('.bild'),x=b.offsetLeft/W,w=b.offsetWidth/W;f.mx=b.offsetLeft+b.offsetWidth/2;f.my=b.offsetTop+b.offsetHeight/2;f.mw=b.offsetWidth;
    if(w<.8)m=x>.2?`linear-gradient(90deg,rgba(0,0,0,.2) ${x*82}%,#000 ${x*108}%)`:`linear-gradient(90deg,#000 ${w*82}%,rgba(0,0,0,.16) ${w*101}%)`;
    else{const u=(b.offsetTop+b.offsetHeight)/H*100;m=`linear-gradient(#000 ${u*.96}%,rgba(0,0,0,.1) ${u*1.06}%)`}}
  else if(f.art==='kopf')m=W<900?'linear-gradient(transparent,#000 20% 82%,transparent)':'linear-gradient(90deg,transparent 40%,#000 62%),linear-gradient(transparent,#000 14% 80%,transparent)';
  else m='linear-gradient(90deg,rgba(0,0,0,.07) 45%,rgba(0,0,0,.6))';
  if(f.art==='kopf'&&W<900){f.mx=W/2;f.mw=W}
  f.c.style.maskImage=f.c.style.webkitMaskImage=m;f.c.style.maskComposite='intersect';f.c.style.webkitMaskComposite='source-in'}
function bild(f){const g=f.g;f.e=ruhig?1:Math.min(1,f.da/1.3);g.globalAlpha=1;g.clearRect(0,0,f.W,f.H);g.globalCompositeOperation='lighter';g.lineCap='butt';f.m(f,g,f.W,f.H,f.t);g.globalAlpha=1}
let lauf=0,alt=0;
function verdeckt(f){if(f.art!=='karte'||h.dataset.d!=='26')return false;const n=f.li.nextElementSibling;return n&&n.getBoundingClientRect().top<f.li.getBoundingClientRect().top+70}
function takt(q){lauf=0;if(!an()||document.hidden)return;const d=Math.min((q-alt)/1000,.05);alt=q;let aktiv=false;
  for(const f of alle){if(!f.sicht||!f.W)continue;aktiv=true;if(verdeckt(f))continue;f.t+=d;f.da+=d;if(f.li&&f.da>.6)f.li.classList.remove('wart');bild(f)}
  if(aktiv)lauf=requestAnimationFrame(takt)}
function los(){if(!an())return;if(ruhig){alle.forEach(f=>{if(!f.W)mass(f);if(f.W)bild(f)});return}if(!lauf){alt=performance.now();lauf=requestAnimationFrame(takt)}}
document.querySelectorAll('.projekte li').forEach((l,i)=>{const a=l.firstElementChild,f=neu(a,a.getAttribute('href').replace('/',''),l.style.getPropertyValue('--c').trim(),'karte',i);if(f){f.li=l;if(!ruhig)l.classList.add('wart')}});
document.querySelectorAll('.weitere li').forEach((l,i)=>neu(l,['riffwerk','kochplaner','3d'][i],bunt[i+1],'feld',i));
const dk=document.querySelector('.detail');if(dk)neu(dk.querySelector('header'),dk.dataset.m,dk.style.getPropertyValue('--c').trim(),'kopf',1);
const io=new IntersectionObserver(es=>es.forEach((e,i)=>{if(e.isIntersecting){setTimeout(()=>e.target.classList.add('an'),i*260);io.unobserve(e.target)}}),{threshold:.3});
document.querySelectorAll('.weitere li,.texte').forEach(e=>io.observe(e));
document.addEventListener('visibilitychange',los);document.fonts&&document.fonts.load('40px Marcellus').catch(()=>{});
new MutationObserver(()=>{alle.forEach(f=>{f.da=0;mass(f)});los()}).observe(h,{attributes:true,attributeFilter:['data-d']});los();
})();
