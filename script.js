const menuToggle=document.getElementById('menuToggle');
const navLinks=document.getElementById('navLinks');
menuToggle.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
document.querySelectorAll('.nav-links a').forEach(link=>link.addEventListener('click',()=>{navLinks.classList.remove('open');menuToggle.setAttribute('aria-expanded','false')}));
const words=['Computer Science Student','Aspiring Software Developer','Video Editor','Graphic Designer','Photo Editor','Web Development Enthusiast'];
let wordIndex=0,charIndex=0,deleting=false;
const typing=document.getElementById('typingText');
function type(){const word=words[wordIndex];typing.textContent=word.slice(0,charIndex);if(!deleting&&charIndex<word.length){charIndex++;setTimeout(type,75)}else if(!deleting){deleting=true;setTimeout(type,1350)}else if(charIndex>0){charIndex--;setTimeout(type,35)}else{deleting=false;wordIndex=(wordIndex+1)%words.length;setTimeout(type,250)}}
type();
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));
const sections=[...document.querySelectorAll('main section[id]')],links=[...document.querySelectorAll('.nav-links a')];
function onScroll(){const y=window.scrollY;document.getElementById('scrollProgress').style.width=(y/(document.documentElement.scrollHeight-innerHeight)*100)+'%';document.getElementById('backTop').classList.toggle('show',y>500);let current='home';sections.forEach(s=>{if(y>=s.offsetTop-150)current=s.id});links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+current))}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
document.getElementById('backTop').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('projectFilters').addEventListener('click',e=>{const btn=e.target.closest('[data-filter]');if(!btn)return;document.querySelectorAll('.filter').forEach(b=>b.classList.toggle('active',b===btn));const filter=btn.dataset.filter;document.querySelectorAll('.project-card').forEach(card=>{const categories=card.dataset.category.split(' ');card.classList.toggle('hidden',filter!=='all'&&!categories.includes(filter))})});
const form=document.getElementById('contactForm'),note=document.getElementById('formNote');
form.addEventListener('submit',e=>{e.preventDefault();note.className='form-note';if(!form.checkValidity()){form.reportValidity();note.textContent='Please complete all fields with a valid email address.';note.classList.add('error');return}note.textContent='Your message passed validation. This portfolio does not yet have a receiving email/backend configured. Please contact Maru through Telegram or LinkedIn.';note.classList.add('success');form.reset()});
