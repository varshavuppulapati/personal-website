/* ---------- current year ---------- */
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- rotating role text ---------- */
// EDIT: change these to whatever describes you best
const ROLES = ["Software Engineer","AI Builder","Problem Solver","Full-Stack Developer","CS @ Texas A&M"];
(function(){
  const el = document.getElementById('roles'); let i = 0;
  setInterval(()=>{
    i = (i+1) % ROLES.length;
    el.style.opacity = 0; el.style.transform = 'translateY(6px)'; el.style.transition = 'opacity .3s, transform .3s';
    setTimeout(()=>{ el.innerHTML = '<b>'+ROLES[i]+'</b>'; el.style.opacity = 1; el.style.transform = 'none'; }, 300);
  }, 2400);
})();

/* ---------- mobile menu ---------- */
const ham = document.getElementById('hamburger'), menu = document.getElementById('menu');
ham.addEventListener('click', ()=>{ const open = menu.classList.toggle('open'); ham.setAttribute('aria-expanded', open); });
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=>{ menu.classList.remove('open'); ham.setAttribute('aria-expanded', false); }));

/* ---------- hero mouse-follow glow ---------- */
const hero = document.querySelector('.hero');
hero.addEventListener('mousemove', e=>{
  const r = hero.getBoundingClientRect();
  hero.style.setProperty('--mx', ((e.clientX-r.left)/r.width*100)+'%');
  hero.style.setProperty('--my', ((e.clientY-r.top)/r.height*100)+'%');
});

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver((entries)=>{
  entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
}, { threshold:.14 });
document.querySelectorAll('.reveal').forEach((el,idx)=>{ el.style.transitionDelay = (idx%4*60)+'ms'; io.observe(el); });

/* ---------- active nav link on scroll ---------- */
const sections = [...document.querySelectorAll('section[id]')];
const links = [...document.querySelectorAll('.menu a')];
const navIO = new IntersectionObserver((entries)=>{
  entries.forEach(en=>{
    if(en.isIntersecting){
      const id = en.target.id;
      links.forEach(l=>l.classList.toggle('active', l.getAttribute('href') === '#'+id));
    }
  });
}, { rootMargin:'-45% 0px -50% 0px' });
sections.forEach(s=>navIO.observe(s));

/* ---------- video modal (plays demo inline, never downloads) ---------- */
(function(){
  const modal = document.getElementById('videoModal');
  const player = document.getElementById('videoModalPlayer');
  if(!modal || !player) return;
  function closeModal(){
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden','true');
    player.pause();
    player.removeAttribute('src');
    player.load();
  }
  document.querySelectorAll('[data-video]').forEach(trigger=>{
    trigger.addEventListener('click', e=>{
      e.preventDefault();
      player.src = trigger.getAttribute('data-video');
      modal.classList.add('open');
      modal.setAttribute('aria-hidden','false');
      player.play().catch(()=>{});
    });
  });
  modal.querySelectorAll('[data-close]').forEach(el=>el.addEventListener('click', closeModal));
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeModal(); });
})();
