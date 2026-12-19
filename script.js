const side=document.getElementById('sidebar'),mb=document.querySelector('.menu-btn');
if(mb)mb.addEventListener('click',()=>{const o=side.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu')});
document.querySelectorAll('.sb-nav a').forEach(a=>a.addEventListener('click',()=>{side.classList.remove('open')}));
const strip=document.getElementById('strip'),shots=[...document.querySelectorAll('.shot')];
document.querySelectorAll('.strip-ctrl button').forEach(b=>b.addEventListener('click',()=>strip.scrollBy({left:b.dataset.dir*Math.max(300,strip.clientWidth*.8),behavior:'smooth'})));
const tabs=document.querySelectorAll('.tabs button');
tabs.forEach(b=>b.addEventListener('click',()=>{tabs.forEach(o=>o.setAttribute('aria-pressed',o===b));shots.forEach(s=>{s.hidden=b.dataset.filter!=='all'&&s.dataset.cat!==b.dataset.filter});strip.scrollTo({left:0})}));
if(shots.length){const d=document.createElement('dialog');d.className='lightbox';d.innerHTML='<button type="button" aria-label="Fermer">×</button><img alt="">';document.body.appendChild(d);const im=d.querySelector('img');
shots.forEach(s=>s.addEventListener('click',()=>{im.src=s.dataset.full;im.alt=s.querySelector('img').alt;d.showModal()}));d.addEventListener('click',()=>d.close())}
