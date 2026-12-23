const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false');}));
const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
const clock=document.querySelector('#demo-clock');
function updateClock(){if(clock)clock.textContent=new Intl.DateTimeFormat(undefined,{hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date());}
updateClock();window.setInterval(updateClock,30000);
const demoWindow=document.querySelector('#demo-window');
const demoTitle=document.querySelector('#demo-window-title');
const demoBody=document.querySelector('#demo-window-body');
const toast=document.querySelector('#demo-toast');
const apps={
home:{title:'Welcome',html:'<span class="app-kicker">PURPLE OS / CONCEPT</span><h3 class="app-heading">A little room to think.</h3><p class="app-copy">This is a small interactive preview of the visual direction. Choose an app from the dock to explore the concept.</p>'},
files:{title:'My files',html:'<span class="app-kicker">PERSONAL SPACE</span><h3 class="app-heading">Everything in its place.</h3><p class="app-copy">A calm, simple file-space concept.</p><div class="file-list"><div class="file-item"><span>▱</span><b>Projects</b></div><div class="file-item"><span>▧</span><b>Pictures</b></div><div class="file-item"><span>▤</span><b>Documents</b></div></div>'},
notes:{title:'Quick notes',html:'<span class="app-kicker">SCRATCHPAD</span><h3 class="app-heading">Catch that thought.</h3><div class="note-paper">Good ideas often start small.<br><br>Make a little space for them. ✦</div>'},
about:{title:'About Purple',html:'<div class="about-mark">P</div><span class="app-kicker">AN INDEPENDENT PROJECT</span><h3 class="app-heading">Purple OS</h3><p class="app-copy">A new desktop experience is taking shape. This page is a concept preview, not a running operating system.</p>'},
settings:{title:'Preferences',html:'<span class="app-kicker">MAKE IT YOURS</span><h3 class="app-heading">A few little details.</h3><div class="setting-row"><span>Appearance</span><span>Purple glass</span></div><div class="setting-row"><span>Accent</span><span>Lavender</span></div><div class="setting-row"><span>Motion</span><span>Subtle</span></div>'}
};
function showToast(message){if(!toast)return;toast.textContent=message;toast.classList.remove('fade');window.clearTimeout(showToast.timer);showToast.timer=window.setTimeout(()=>toast.classList.add('fade'),2600);}
function openApp(name){const app=apps[name];if(!app||!demoWindow||!demoTitle||!demoBody)return;demoTitle.textContent=app.title;demoBody.innerHTML=app.html;demoWindow.hidden=false;showToast(name==='home'?'Welcome to the Purple OS concept':app.title+' · concept app');}
function closeApp(){if(demoWindow)demoWindow.hidden=true;showToast('Back to your workspace');}
document.querySelectorAll('[data-app]').forEach(button=>button.addEventListener('click',()=>openApp(button.dataset.app)));
document.querySelector('.window-close')?.addEventListener('click',closeApp);
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&demoWindow&&!demoWindow.hidden)closeApp();});

// --- Pointer-responsive 3D depth and gentle scroll reveals ---
(() => {
  const motionOff = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (finePointer && !motionOff) {
    const tiltTargets = document.querySelectorAll('.hero-desktop,.demo-shell,.pillar,.design-card,.journey-core');
    tiltTargets.forEach((element) => {
      element.addEventListener('pointermove', (event) => {
        const rect = element.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        const max = element.matches('.hero-desktop,.demo-shell') ? 5 : 7;
        element.style.setProperty('--rx', ((0.5 - y) * max).toFixed(2) + 'deg');
        element.style.setProperty('--ry', ((x - 0.5) * max * 1.35).toFixed(2) + 'deg');
      });
      element.addEventListener('pointerleave', () => {
        element.style.setProperty('--rx', '0deg');
        element.style.setProperty('--ry', '0deg');
      });
    });
    const scene = document.querySelector('.hero-visual');
    scene?.addEventListener('pointermove', (event) => {
      const rect = scene.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      scene.style.setProperty('--scene-x', (x * 18).toFixed(1) + 'px');
      scene.style.setProperty('--scene-y', (y * 15).toFixed(1) + 'px');
    });
    scene?.addEventListener('pointerleave', () => {
      scene.style.setProperty('--scene-x', '0px');
      scene.style.setProperty('--scene-y', '0px');
    });
  }

  const revealItems = document.querySelectorAll('.story-intro,.lab-heading,.design-heading,.journey-card');
  if (!motionOff && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach((element, index) => {
      element.classList.add('reveal-3d');
      element.style.transitionDelay = (index % 3) * 65 + 'ms';
      observer.observe(element);
    });
  }
})();


// --- Professional navigation state and reading progress ---
(() => {
  const header = document.querySelector('#site-header');
  const progress = document.querySelector('#scroll-progress-bar');
  const navLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
  const sections = navLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  let queued = false;
  const updatePageChrome = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    if (progress) progress.style.width = Math.min(100, Math.max(0, percent)) + '%';
    header?.classList.toggle('is-scrolled', window.scrollY > 12);
    queued = false;
  };
  window.addEventListener('scroll', () => {
    if (!queued) {
      queued = true;
      window.requestAnimationFrame(updatePageChrome);
    }
  }, { passive: true });
  updatePageChrome();

  if ('IntersectionObserver' in window) {
    const activeObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          const active = link.getAttribute('href') === '#' + entry.target.id;
          if (active) link.classList.add('is-active');
          else link.classList.remove('is-active');
        });
      });
    }, { rootMargin: '-25% 0px -60% 0px', threshold: 0 });
    sections.forEach(section => activeObserver.observe(section));
  }

  const glowTargets = document.querySelectorAll('.pillar,.design-card');
  const pointerFine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (pointerFine && !reduceMotion) {
    glowTargets.forEach(card => {
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--pointer-x', ((event.clientX - rect.left) / rect.width * 100).toFixed(1) + '%');
        card.style.setProperty('--pointer-y', ((event.clientY - rect.top) / rect.height * 100).toFixed(1) + '%');
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--pointer-x', '50%');
        card.style.setProperty('--pointer-y', '50%');
      });
    });
  }
})();
