const q=(s,r=document)=>r.querySelector(s);
// Збільшене фото
const L=q('#lb');let G=[],g=0;
const lb=i=>{g=(i+G.length)%G.length;const m=q('img',L);m.src='images/'+G[g]+'.webp';m.alt=L.dataset.n+', фото '+(g+1);q('span',L).textContent=(g+1)+' / '+G.length};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.addEventListener('click',e=>{const c=s=>e.target.closest(s);let b;
 if(b=c('.sz button')){b.parentNode.querySelectorAll('button').forEach(x=>{x.classList.toggle('on',x==b);x.setAttribute('aria-pressed',x==b)})}
 if(b=c('button[data-f]')){const w=b.parentNode;G=w.dataset.all.split(',');L.dataset.n=w.dataset.n;lb(G.indexOf(b.dataset.f));L.showModal()}
 if(b=c('[data-s]')){const t=q('.tr',b.closest('.sl')),n=t.children.length,k=(Math.round(t.scrollLeft/t.clientWidth)+ +b.dataset.s+n)%n;t.scrollTo({left:k*t.clientWidth,behavior:calm?'auto':'smooth'})}
 if(b=c('#lb button'))+b.dataset.g?lb(g+ +b.dataset.g):L.close();
 // Назва й розмір переходять у форму
 if((b=c('a.bt'))&&document.body.dataset.n){const z=q('.sz .on'),u=new URLSearchParams({s:document.body.dataset.n});if(z)u.set('r',z.textContent+' см');b.href='zamovyty.html?'+u}});
document.addEventListener('scroll',e=>{const t=e.target;if(t.className=='tr')q('.ct',t.parentNode).textContent=(Math.round(t.scrollLeft/t.clientWidth)+1)+' / '+t.children.length},true);
if(L)L.addEventListener('keydown',e=>{if(e.key=='ArrowRight')lb(g+1);if(e.key=='ArrowLeft')lb(g-1)});
// Відео: пауза кнопкою, без руху за налаштуванням пристрою
document.querySelectorAll('.hv,.mv').forEach(s=>{const v=q('video',s),pz=q('.pz',s);let off=calm;const set=()=>{pz.setAttribute('aria-label',v.paused?'Увімкнути відео':'Зупинити відео');q('path',pz).setAttribute('d',v.paused?'M8 5.5v13l10.5-6.5z':'M8 6h2.5v12H8zM13.5 6H16v12h-2.5z')};
 v.addEventListener('play',set);v.addEventListener('pause',set);pz.addEventListener('click',()=>{off=!v.paused;off?v.pause():v.play()});
 // Відео моделі грає, лише коли його видно
 if(s.matches('.mv'))new IntersectionObserver(([e])=>{if(!e.isIntersecting)v.pause();else if(!off)v.play().catch(()=>{})},{threshold:.2}).observe(v);
 const fr=[...s.querySelectorAll('.fr')];if(fr[0])v.addEventListener('timeupdate',()=>{const t=v.currentTime,k=t<11.4||t>36?0:t<23?1:2;fr.forEach((e,i)=>e.classList.toggle('on',i==k))});if(calm){v.autoplay=false;v.pause()}set()});
const f=q('form');
if(f){const u=new URLSearchParams(location.search);if(u.get('s'))q('#f0').value=u.get('s').slice(0,80);if(u.get('r'))q('#f1').value=u.get('r').slice(0,30);
 f.addEventListener('submit',e=>{e.preventDefault();q('[role=status]').textContent='Це прототип: запит нікуди не надіслано.'})}
