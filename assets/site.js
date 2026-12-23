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