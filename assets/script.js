
const burger=document.querySelector('.burger'),menu=document.querySelector('.menu');
if(burger&&menu){burger.addEventListener('click',()=>{menu.classList.toggle('open');burger.setAttribute('aria-expanded',menu.classList.contains('open'))})}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.08});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const q=document.querySelector('#site-search');
if(q){q.addEventListener('input',()=>{const v=q.value.toLowerCase();document.querySelectorAll('[data-search]').forEach(el=>{el.style.display=el.dataset.search.toLowerCase().includes(v)?'':'none'})})}
addEventListener('scroll',()=>{const h=document.documentElement;const p=h.scrollTop/(h.scrollHeight-h.clientHeight)*100;const bar=document.querySelector('.progress');if(bar)bar.style.width=p+'%'},{passive:true});
