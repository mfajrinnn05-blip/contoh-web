const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
if('IntersectionObserver'in window){document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}}),{threshold:.12});
$$('.r').forEach(el=>{el.style.transitionDelay=[...el.parentNode.children].indexOf(el)*.12+'s';io.observe(el)})}
const nav=$('nav');$('#menu').onclick=()=>nav.classList.toggle('open');nav.onclick=e=>{if(e.target.closest('a'))nav.classList.remove('open')};
addEventListener('scroll',()=>{const y=scrollY;$('header').classList.toggle('s',y>30);
let c='home';['profil','gallery','berita','kontak'].forEach(i=>{if($('#'+i).getBoundingClientRect().top<200)c=i});
$$('nav a:not(.btn)').forEach(a=>a.classList.toggle('on',a.hash=='#'+c))},{passive:true});
$$('h2').forEach(h=>{h.innerHTML=h.textContent.split(' ').map((w,i)=>`<span class="wd" style="--i:${i}">${w}</span>`).join(' ')});
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const ws=['belajar bersama.','meraih prestasi.','berani berkarya.','berakhlak mulia.'],t=$('#tw');let a=0,n=ws[0].length,d=-1;
(function tick(){n+=d;t.textContent=ws[a].slice(0,n);let ms=d>0?85:40;if(n<=0){d=1;a=(a+1)%ws.length;ms=300}else if(n>=ws[a].length){d=-1;ms=1800}setTimeout(tick,ms)})()}
{const ms=$('#ms'),m=['Menyiapkan ruang belajar','Memuat galeri kegiatan','Hampir siap','Selamat datang'],pe=$('#pc'),t0=performance.now();(function f(t){const p=Math.min((t-t0)/2400,1),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;pe.textContent=Math.round(e*100);ms.textContent=m[p>=1?3:Math.floor(p*3)];if(p<1)requestAnimationFrame(f)})(t0)}
$('#li').src=$('.brand img').src;
if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
$$('.card,.g').forEach(c=>{c.onmousemove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(800px) rotateX(${-y*7}deg) rotateY(${x*7}deg) translateY(-8px)`};c.onmouseleave=()=>c.style.transform=''});
const h=$('.hero'),p=$('.pic');h.onmousemove=e=>p.style.translate=`${(e.clientX/innerWidth-.5)*22}px ${(e.clientY/innerHeight-.5)*16}px`;h.onmouseleave=()=>p.style.translate=''}
$('#fm').onsubmit=e=>{e.preventDefault();const n=$('#fn').value,m=$('#fe').value,p=$('#fp').value;$('#fs').textContent='Membuka aplikasi email Anda…';location.href='mailto:sman1baralau@gmail.com?subject='+encodeURIComponent('Pesan dari '+n)+'&body='+encodeURIComponent(p+'\n\n'+n+' ('+m+')')};
const dg=$('dialog');$$('.g').forEach(b=>b.onclick=()=>{dg.firstElementChild.src=b.firstElementChild.src;dg.showModal()});dg.onclick=()=>dg.close();
