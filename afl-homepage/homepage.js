const filters=[...document.querySelectorAll('.filter')], courses=[...document.querySelectorAll('.course')];
filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(f=>{f.classList.toggle('selected',f===b);f.setAttribute('aria-pressed',String(f===b))});courses.forEach(c=>c.hidden=b.dataset.filter!=='all'&&c.dataset.category!==b.dataset.filter)}));
const menu=document.querySelector('.mobile-toggle'),nav=document.querySelector('#navlinks');menu.addEventListener('click',()=>{const state=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!state));nav.classList.toggle('open',!state)});nav.querySelectorAll('a,button').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
const dialog=document.querySelector('#enquiry');document.querySelectorAll('[data-enquire]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.program){document.querySelector('#program').value=b.dataset.program;document.querySelector('#purpose').value='Ask about course availability'}else if(b.textContent.includes('Brochure'))document.querySelector('#purpose').value='Request a course brochure';else if(/counsell(?:or|ing)|guidance/i.test(b.textContent))document.querySelector('#purpose').value='Career counselling';else document.querySelector('#purpose').value='Book a free demo';dialog.showModal()}));
document.querySelector('#enquiry-form').addEventListener('submit',e=>{e.preventDefault();const name=document.querySelector('#name').value.trim(),program=document.querySelector('#program').value,purpose=document.querySelector('#purpose').value;if(!name)return;window.open('https://wa.me/919054616214?text='+encodeURIComponent('Hello AFL Institute, my name is '+name+'. I am interested in '+program+'. I would like to '+purpose.toLowerCase()+'.'),'_blank','noopener,noreferrer');dialog.close()});

// Smooth endlessly moving carousel; one accessible copy of each profile.
function initLoopSlider(viewport, toggle) {
  const track = viewport?.querySelector('.success-grid');
  if (!track || !toggle || track.children.length < 2) return;
  const cards = Array.from(track.children);
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !reduceMotion.matches, hovering = false, focused = false, visible = false, touchUntil = 0;
  let duplicate;
  for (const card of cards) {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.append(clone);
    if (!duplicate) duplicate = clone;
  }
  const updateButton = () => { toggle.textContent = playing ? 'Pause slider' : 'Play slider'; };
  toggle.hidden = false;
  updateButton();
  toggle.addEventListener('click', () => { playing = !playing; updateButton(); });
  reduceMotion.addEventListener('change', e => { if (e.matches) { playing = false; updateButton(); } });
  viewport.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hovering = true; });
  viewport.addEventListener('pointerleave', () => { hovering = false; });
  viewport.addEventListener('focusin', () => { focused = true; });
  viewport.addEventListener('focusout', () => { focused = false; });
  viewport.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') touchUntil = performance.now() + 3000; });
  viewport.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') touchUntil = performance.now() + 3000; });
  viewport.addEventListener('wheel', () => { touchUntil = performance.now() + 1200; }, {passive:true});
  new IntersectionObserver(entries => { visible = entries.some(e => e.isIntersecting); }, {threshold:0.05}).observe(viewport);
  let position = 0, last = performance.now();
  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const cycle = duplicate.offsetLeft - cards[0].offsetLeft;
    if (playing && visible && !hovering && !focused && now > touchUntil && cycle > 0 && !document.hidden) {
      position = (position + dt * 36) % cycle;
      viewport.scrollLeft = position;
    } else {
      position = viewport.scrollLeft;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
initLoopSlider(document.querySelector('#success-slider'), document.querySelector('.success-toggle'));
initLoopSlider(document.querySelector('#review-slider'), document.querySelector('#review-toggle'));

const careerForm=document.querySelector('#career-kit-form');
careerForm.addEventListener('submit', e=>{
 e.preventDefault();
 if(!careerForm.reportValidity()) return;
 const name=document.querySelector('#kit-name').value.trim();
 const phone=document.querySelector('#kit-phone').value.trim();
 const course=document.querySelector('#kit-course').value;
 if(!name){document.querySelector('#kit-name').focus();return;}
 const message='Hello AFL Institute, my name is '+name+'. I am interested in '+course+'. Please share the course brochure, learning roadmap, fee details and career guidance. My WhatsApp number is +91 '+phone+'.';
 window.open('https://wa.me/919054616214?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');
});

const footerBrochure=document.querySelector('#footer-brochure-form');
footerBrochure.addEventListener('submit',e=>{
 e.preventDefault();
 if(!footerBrochure.reportValidity()) return;
 const name=document.querySelector('#footer-name').value.trim(), mobile=document.querySelector('#footer-mobile').value.trim(), course=document.querySelector('#footer-course').value, city=document.querySelector('#footer-city').value.trim();
 if(!name||!city) return;
 const message='Hello AFL Institute, I am '+name+' from '+city+'. I am interested in '+course+'. Please share the course brochure and fee details. My WhatsApp number is +91 '+mobile+'.';
 window.open('https://wa.me/919054616214?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');
});
