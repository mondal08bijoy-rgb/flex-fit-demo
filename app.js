const cursor=document.createElement('div');cursor.className='cursor';cursor.innerHTML='<span class="cursor-dot"></span>';document.body.append(cursor);
const atmo=document.createElement('div');atmo.className='atmo';document.body.prepend(atmo);const noise=document.createElement('div');noise.className='noise';document.body.append(noise);
window.addEventListener('mousemove',e=>{cursor.style.left=e.clientX+'px';cursor.style.top=e.clientY+'px'});
document.addEventListener('mouseover',e=>{if(e.target.closest('a,button,.trainer-photo,.plan,.pass-options button,.program-tabs button'))cursor.classList.add('big');else cursor.classList.remove('big')});
const menu=document.querySelector('.menu'), nav=document.querySelector('.navlinks'); if(menu) menu.onclick=()=>nav.classList.toggle('open');
document.querySelectorAll('.navlinks a').forEach(a=>a.onclick=()=>nav.classList.remove('open'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')}),{threshold:.12});document.querySelectorAll('.reveal').forEach(x=>io.observe(x));
