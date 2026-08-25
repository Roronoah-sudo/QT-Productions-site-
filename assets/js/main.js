/* ==========================================================================
   QT Productions LLC — shared site behavior
   ========================================================================== */

/* ---- mobile nav toggle ---- */
(function(){
  const btn = document.querySelector('.nav-toggle');
  const links = document.querySelector('.site-nav .links');
  if(!btn || !links) return;
  btn.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? '✕' : '☰';
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open');
    btn.setAttribute('aria-expanded','false');
    btn.textContent = '☰';
  }));
})();

/* ---- arch media cycler: cycles photos/videos inside a .arch-media ---- */
function initArchMedia(container){
  const items = Array.from(container.querySelectorAll('.media-item'));
  if(!items.length) return;

  // Respect an item already marked active in the HTML (progressive enhancement —
  // media is visible even if this script fails to load or run).
  let idx = items.findIndex(i => i.classList.contains('active'));
  if(idx === -1) idx = 0;
  let timer = null;

  function activate(i){
    items[idx].classList.remove('active');
    if(items[idx].tagName === 'VIDEO') items[idx].pause();
    idx = i;
    items[idx].classList.add('active');
    if(items[idx].tagName === 'VIDEO'){
      items[idx].currentTime = 0;
      items[idx].play().catch(() => next()); // if playback is blocked, don't get stuck
    } else {
      clearTimeout(timer);
      timer = setTimeout(next, 4200);
    }
  }
  function next(){ activate((idx + 1) % items.length); }

  items.forEach(item => {
    if(item.tagName === 'VIDEO'){
      item.addEventListener('ended', next);
      item.addEventListener('error', () => { if(items[idx] === item) next(); });
    }
  });

  items.forEach((item, i) => { if(i !== idx) item.classList.remove('active'); });
  items[idx].classList.add('active');
  if(items[idx].tagName === 'VIDEO'){
    items[idx].currentTime = 0;
    items[idx].play().catch(() => next());
  } else {
    timer = setTimeout(next, 4200);
  }
}
document.querySelectorAll('.arch-media').forEach(initArchMedia);

/* ---- home page: scroll-linked "walking through the room" effect ---- */
(function(){
  const sections = document.querySelectorAll('[data-stagewrap]');
  if(!sections.length) return;
  const progLabel = document.getElementById('prog');
  const labels = (window.QT_STAGE_LABELS || []);

  function clamp(v,a,b){return Math.max(a,Math.min(b,v));}

  function update(){
    const vh = window.innerHeight;
    let activeIndex = 0;

    sections.forEach((sec, i) => {
      const arch = sec.querySelector('.arch');
      const content = sec.querySelector('.content');
      const rect = sec.getBoundingClientRect();

      const center = rect.top + rect.height/2;
      const dist = Math.abs(center - vh/2);
      const raw = 1 - clamp(dist / (vh*0.9), 0, 1);
      const eased = raw*raw*(3-2*raw);

      if(arch){
        const scale = 0.55 + eased*0.55;
        arch.style.transform = `scale(${scale})`;
        arch.style.opacity = 0.25 + eased*0.75;
      }
      if(content){
        content.style.opacity = clamp(eased*1.4 - 0.2, 0, 1);
        content.style.transform = `translateY(${(1-eased)*40}px) scale(${0.94+eased*0.06})`;
      }
      if(raw > 0.5) activeIndex = i;
    });

    if(progLabel) progLabel.textContent = labels[Math.min(activeIndex, labels.length-1)] || '';
  }

  window.addEventListener('scroll', () => requestAnimationFrame(update), {passive:true});
  window.addEventListener('resize', update);
  update();
})();

/* ---- contact form: Formspree submission with inline status, no page reload ---- */
(function(){
  const form = document.getElementById('booking-form');
  if(!form) return;

  // Pre-select service from ?service= query param (used by "Book This Service" links)
  const params = new URLSearchParams(window.location.search);
  const svc = params.get('service');
  if(svc){
    const select = form.querySelector('[name="service"]');
    if(select){
      const match = Array.from(select.options).find(o => o.value === svc);
      if(match) select.value = svc;
    }
  }

  const statusBox = document.getElementById('form-status');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;

    try{
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });

      if(res.ok){
        statusBox.textContent = "Thanks — your request is in. We'll get back to you within 1–2 business days.";
        statusBox.className = 'form-status show ok';
        form.reset();
      } else {
        throw new Error('Form endpoint error');
      }
    } catch(err){
      statusBox.textContent = "Something went wrong sending that. Please email us directly — see the info above.";
      statusBox.className = 'form-status show err';
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  });
})();
