const d=document.querySelector('dialog'),g=d.querySelector('img');
document.querySelectorAll('.galerie button,.schaubild').forEach(b=>b.addEventListener('click',()=>{const i=b.querySelector('img');g.src=i.src;g.alt=i.alt;d.showModal()}));
d.addEventListener('click',e=>{if(e.target!==g)d.close()});
