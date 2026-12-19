// Musik startet nur auf Knopfdruck, Browser erlauben es auch nicht anders
(function(){
const weg=document.currentScript.dataset.weg||'',st=[['Lichtfaeden','Lichtfäden'],['Umlaufbahn','Umlaufbahn'],['Aufbruch','Aufbruch']],m=document.createElement('div'),a=new Audio();a.loop=true;a.preload='none';
m.className='musik';m.setAttribute('role','group');m.setAttribute('aria-label','Musik');m.innerHTML='<button type="button" class="haupt" aria-expanded="false"><i aria-hidden="true"><b></b></i><span>Musik</span></button>'+st.map(s=>`<button type="button" class="stueck" aria-pressed="false" data-s="${s[0]}">${s[1]}</button>`).join('');document.body.append(m);
const haupt=m.querySelector('.haupt'),k=[...m.querySelectorAll('.stueck')];let jetzt=st[0][0],ziel=0,uhr=0;
const merk=o=>{try{sessionStorage.setItem('musik',JSON.stringify(o))}catch(e){}},hol=()=>{try{return JSON.parse(sessionStorage.getItem('musik'))}catch(e){return null}};
function regler(v,fertig){ziel=v;clearInterval(uhr);uhr=setInterval(()=>{const d=ziel-a.volume;if(Math.abs(d)<.02){a.volume=ziel;clearInterval(uhr);fertig&&fertig();return}a.volume=Math.max(0,Math.min(1,a.volume+Math.sign(d)*.02))},25)}
function zeig(an){m.classList.toggle('an',an);m.classList.toggle('offen',an);haupt.setAttribute('aria-expanded',an);haupt.querySelector('span').textContent=an?'Musik aus':'Musik';k.forEach(b=>b.setAttribute('aria-pressed',an&&b.dataset.s===jetzt))}
async function spiel(s,ab){jetzt=s;const u=weg+'musik/'+s+'.mp3';if(a.getAttribute('src')!==u)a.src=u;if(ab)a.currentTime=ab;a.volume=0;await a.play();regler(.55);zeig(true)}
function aus(){regler(0,()=>a.pause());zeig(false);merk(null)}
haupt.addEventListener('click',()=>m.classList.contains('an')?aus():spiel(jetzt).catch(()=>{}));
k.forEach(b=>b.addEventListener('click',()=>spiel(b.dataset.s).catch(()=>{})));
addEventListener('pagehide',()=>merk(m.classList.contains('an')?{s:jetzt,t:a.currentTime}:null));
const v=hol();if(v&&st.some(s=>s[0]===v.s)){jetzt=v.s;spiel(v.s,v.t).catch(()=>zeig(false))}
})();
