
const menu=document.querySelector('.menu'), links=document.querySelector('.nav-links');
if(menu) menu.addEventListener('click',()=>links.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>links&&links.classList.remove('open')));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const form=document.getElementById('contactForm');
if(form) form.addEventListener('submit',e=>{
 e.preventDefault();
 const name=document.getElementById('name').value.trim(), phone=document.getElementById('phone').value.trim(), message=document.getElementById('message').value.trim();
 const text=`Hello Jawad, my name is ${name}. My phone/WhatsApp is ${phone}.%0A%0AProject details:%0A${message}`;
 window.open(`https://wa.me/923449511639?text=${text}`,'_blank');
});
