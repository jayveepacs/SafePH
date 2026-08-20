/* SafePH walkthrough — rendering & interactions */

/* ---- Inline icons ---- */
function icon(name, cls = 'w-6 h-6') {
  const P = {
    sos: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-1 5h2v6h-2V7Zm0 8h2v2h-2v-2Z"/>',
    phone: '<path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.6.58 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.58 3.6a1 1 0 0 1-.25 1l-2.23 2.2Z"/>',
    map: '<path d="M15 3 9 5 4 3.2A1 1 0 0 0 3 4.14V19a1 1 0 0 0 .68.95L9 21l6-2 5 1.8a1 1 0 0 0 1-.94V5a1 1 0 0 0-.68-.95L15 3ZM9 5.5l6-2v13l-6 2v-13Z"/>',
    alert: '<path d="M12 2.25a.75.75 0 0 1 .67.41l9.5 18.5A.75.75 0 0 1 21.5 22.4H2.5a.75.75 0 0 1-.67-1.24l9.5-18.5A.75.75 0 0 1 12 2.25Zm-.75 6v6h1.5v-6h-1.5Zm0 8v1.5h1.5V16h-1.5Z"/>',
    weather: '<path d="M6 16a4 4 0 0 1 .9-7.9 5 5 0 0 1 9.6 1.2A3.5 3.5 0 0 1 17 16H6Z"/>',
    aid: '<path d="M9 2a2 2 0 0 0-2 2v3H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h3v3a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-3h3a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3V4a2 2 0 0 0-2-2H9Zm4 5v3h3v4h-3v3h-2v-3H8v-4h3V7h2Z"/>',
    medical: '<path d="M9 2a2 2 0 0 0-2 2v1H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3V4a2 2 0 0 0-2-2H9Zm0 2h6v1H9V4Zm4 7h2v2h-2v2h-2v-2H9v-2h2V9h2v2Z"/>',
    tools: '<path d="M6 2h12l-1.5 5.5A2 2 0 0 1 14.6 9H9.4a2 2 0 0 1-1.9-1.5L6 2Zm4 9h4l-.5 3H10.5L10 11Zm.7 5h2.6l-.6 5a.7.7 0 0 1-1.4 0l-.6-5Z"/>',
    call: '<path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.6.58 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.58 3.6a1 1 0 0 1-.25 1l-2.23 2.2Z"/>',
    check: '<path d="M9.6 16.2 4.8 11.4l-1.4 1.4 6.2 6.2L20.6 8.2l-1.4-1.4L9.6 16.2Z"/>',
    lock: '<path d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5Zm-3 8V7a3 3 0 0 1 6 0v3H9Z"/>',
    bulb: '<path d="M9 21h6v-1H9v1Zm3-19a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2Z"/>',
  };
  return `<svg viewBox="0 0 24 24" fill="currentColor" class="${cls}">${P[name] || P.alert}</svg>`;
}

/* ---- Feature grid ---- */
function renderFeatures() {
  document.getElementById('featureGrid').innerHTML = FEATURES.map(f => `
    <div class="reveal bg-white dark:bg-darkcard rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition border border-slate-100 dark:border-white/10">
      <div class="w-12 h-12 rounded-xl flex items-center justify-center text-white mb-4" style="background:${f.color}">${icon(f.icon, 'w-7 h-7')}</div>
      <h3 class="font-bold text-lg">${f.title}</h3>
      <p class="text-slate2 dark:text-slate-400 text-sm mt-2 leading-relaxed">${f.text}</p>
    </div>`).join('');
}

/* ---- Walkthrough steps (alternating layout) ---- */
const STEP_COLORS = ['#D64045', '#4F5D75', '#EF8354', '#8B5CF6', '#3B82F6', '#10B981'];

function renderSteps() {
  document.getElementById('steps').innerHTML = STEPS.map((s, i) => {
    const flip = i % 2 === 1;
    const color = STEP_COLORS[i % STEP_COLORS.length];
    const media = s.gallery ? galleryMarkup(s.gallery) : phoneMarkup(s.image, s.image2, s.overlays);
    const text = `
      <div class="reveal flex-1">
        <div class="flex items-center gap-3 mb-3">
          <span class="step-badge" style="background:${color}">${String(i + 1).padStart(2, '0')}</span>
          <span class="text-xs font-semibold uppercase tracking-wider" style="color:${color}">${s.tag}</span>
        </div>
        <h3 class="text-2xl sm:text-3xl font-extrabold">${s.title}</h3>
        <p class="text-slate2 dark:text-slate-400 mt-3 leading-relaxed">${s.intro}</p>
        <ul class="mt-5 space-y-3">
          ${s.points.map(p => `<li class="flex gap-3">
            <span class="mt-0.5 shrink-0 text-white rounded-full w-5 h-5 flex items-center justify-center" style="background:${color}">${icon('check', 'w-3.5 h-3.5')}</span>
            <span class="text-charcoal/90 dark:text-slate-200 text-sm leading-relaxed">${p}</span>
          </li>`).join('')}
        </ul>
        ${s.tip ? `<div class="mt-5 flex gap-3 p-4 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10">
          <span class="text-accent shrink-0">${icon('bulb', 'w-5 h-5')}</span>
          <p class="text-sm text-slate2 dark:text-slate-400"><span class="font-semibold text-charcoal dark:text-white">Tip:</span> ${s.tip}</p>
        </div>` : ''}
      </div>`;
    return `<div id="${s.id}" class="flex flex-col ${flip ? 'md:flex-row-reverse' : 'md:flex-row'} gap-10 md:gap-16 items-center">
      ${text}
      <div class="reveal flex-1 flex justify-center w-full">${media}</div>
    </div>`;
  }).join('');
}

function overlayMarkup(overlays) {
  if (!overlays || !overlays.length) return '';
  return overlays.map(o => `<div class="call-mask" style="top:${o.top};left:${o.left};width:${o.width};height:${o.height||'auto'}">
    <span style="font-size:${o.size||'1rem'};font-weight:${o.weight||600}">${o.text}</span>
  </div>`).join('');
}

function phoneMarkup(img, img2, overlays) {
  // When overlays are present, disable the zoom lightbox so the raw
  // (un-masked) screenshot text is never revealed.
  const clickable = !(overlays && overlays.length);
  const imgAttrs = clickable ? `onclick="openLightbox('${img}')" class="cursor-zoom-in"` : '';
  if (img2) {
    return `<div class="relative">
      <div class="phone-frame w-[240px] rotate-2"><div class="crop-status"><img src="${img}" alt="" ${imgAttrs} />${overlayMarkup(overlays)}</div></div>
      <div class="phone-frame w-[150px] absolute -bottom-6 -left-8 -rotate-6 hidden sm:block"><div class="crop-status"><img src="${img2}" alt="" onclick="openLightbox('${img2}')" class="cursor-zoom-in" /></div></div>
    </div>`;
  }
  return `<div class="phone-frame w-[250px]"><div class="crop-status"><img src="${img}" alt="" ${imgAttrs} />${overlayMarkup(overlays)}</div></div>`;
}

function galleryMarkup(gallery) {
  return `<div class="grid grid-cols-3 gap-3 sm:gap-4">
    ${gallery.map(g => `<figure class="gallery-thumb" onclick="openLightbox('${g.image}')">
      <div class="phone-frame"><div class="crop-status"><img src="${g.image}" alt="${g.label}" class="cursor-zoom-in" /></div></div>
      <figcaption class="text-center text-xs text-slate2 dark:text-slate-400 mt-2 font-medium">${g.label}</figcaption>
    </figure>`).join('')}
  </div>`;
}

/* ---- About list ---- */
function renderAbout() {
  const items = [
    ['lock', 'Passwords are salted and SHA-256 hashed; medical info is stored encrypted.'],
    ['check', 'No account sync or tracking — your circle is reached via SMS and share sheets.'],
    ['check', 'Live data from USGS, GDACS, Open-Meteo, and OpenStreetMap — all free and keyless.'],
    ['check', 'First aid, safety tips, siren, and fake call all work fully offline.'],
  ];
  document.getElementById('aboutList').innerHTML = items.map(([ic, t]) => `
    <li class="flex gap-3">
      <span class="shrink-0 text-white rounded-full w-6 h-6 flex items-center justify-center bg-accent">${icon(ic, 'w-4 h-4')}</span>
      <span class="text-charcoal/90 dark:text-slate-200">${t}</span>
    </li>`).join('');
}

/* ---- Scroll reveal ---- */
function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

/* ---- Dark mode ---- */
const SUN = '<path d="M12 4V2m0 20v-2m8-8h2M2 12h2m13.66-5.66 1.41-1.41M4.93 19.07l1.41-1.41m0-11.32L4.93 4.93m14.14 14.14-1.41-1.41M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
const MOON = '<path d="M21 12.8A9 9 0 0 1 11.2 3 7 7 0 1 0 21 12.8Z"/>';
function updateThemeIcon() {
  const dark = document.documentElement.classList.contains('dark');
  const btn = document.getElementById('themeToggle');
  if (btn) btn.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5">${dark ? SUN : MOON}</svg>`;
}
function toggleTheme() {
  const dark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('safeph_theme', dark ? 'dark' : 'light');
  updateThemeIcon();
}

/* ---- Nav scroll state ---- */
function initNav() {
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---- Lightbox ---- */
function openLightbox(src) {
  const lb = document.getElementById('lightbox');
  document.getElementById('lightboxImg').src = src;
  lb.classList.add('open');
}
function closeLightbox() { document.getElementById('lightbox').classList.remove('open'); }
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

/* ---- Init ---- */
renderFeatures();
renderSteps();
renderAbout();
initReveal();
initNav();
updateThemeIcon();
