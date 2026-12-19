const h=document.documentElement,k=document.querySelectorAll('.wahl button');
function zeige(n){h.dataset.d=n;k.forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===n));document.getElementById('wahl-name').textContent=[...k].find(b=>b.dataset.n===n).textContent;const a=document.querySelector('.wahl [aria-pressed=true]');a.parentNode.scrollLeft=a.offsetLeft-40}
k.forEach(b=>b.addEventListener('click',()=>{zeige(b.dataset.n);try{localStorage.setItem('design3',b.dataset.n)}catch(e){}}));
zeige(h.dataset.d||'26');
