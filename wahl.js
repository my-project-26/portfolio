const h=document.documentElement,k=document.querySelectorAll('.wahl button');
function zeige(n){h.dataset.d=n;k.forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===n))}
k.forEach(b=>b.addEventListener('click',()=>{const n=b.dataset.n;try{localStorage.setItem('design4',n)}catch(e){}if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches)document.startViewTransition(()=>zeige(n));else zeige(n)}));
zeige(h.dataset.d);
