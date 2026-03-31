/* ===== CURSOR ===== */
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursorRing');
let mx=0, my=0, rx=0, ry=0;
document.addEventListener('mousemove', e => {
  mx=e.clientX; my=e.clientY;
  cursor.style.left=mx+'px'; cursor.style.top=my+'px';
});
(function loop(){
  rx+=(mx-rx)*.12; ry+=(my-ry)*.12;
  ring.style.left=rx+'px'; ring.style.top=ry+'px';
  requestAnimationFrame(loop);
})();

/* ===== CONFIG ===== */
const ALLOW = {
  recyclage: ['index.html','box.html','bennes.html','caisses.html','decheterie.html','chargement.html','contact.html'],
  ceferka:   ['index.html','fer.html','contact.html']
};
const ADRESSES = {
  recyclage: '12 rue Nicéphore Niépce, Andernos-les-Bains',
  ceferka:   '9 avenue Gustave Eiffel, Andernos-les-Bains'
};

/* ===== THEME ===== */
function applyTheme(theme) {
  localStorage.setItem('theme', theme);
  document.documentElement.setAttribute('data-theme', theme);

  // checkbox
  const cb = document.getElementById('themeToggle');
  if (cb) cb.checked = (theme === 'ceferka');

  // logos
  document.querySelectorAll('.nav-brand').forEach(b => {
    b.classList.toggle('active', b.dataset.brand === theme);
  });

  // nav links — CACHER ceux qui ne sont pas dans ALLOW[theme]
  document.querySelectorAll('.nav-link').forEach(link => {
    const page = link.getAttribute('data-page');
    if (!page) return;
    link.style.display = ALLOW[theme].includes(page) ? '' : 'none';
  });

  // tiles accueil
  document.querySelectorAll('.service-tile').forEach(tile => {
    const page = tile.getAttribute('data-page');
    if (!page) return;
    tile.style.display = ALLOW[theme].includes(page) ? '' : 'none';
  });

  // adresses
  document.querySelectorAll('[data-adresse]').forEach(el => {
    el.textContent = ADRESSES[theme];
  });

  // garde page — redirection si page interdite
  const current = location.pathname.split('/').pop() || 'index.html';
  if (!ALLOW[theme].includes(current)) {
    const inPages = location.pathname.includes('/pages/');
    location.replace(inPages ? '../index.html' : 'index.html');
  }
}

/* ===== INIT — défaut : recyclage ===== */
applyTheme(localStorage.getItem('theme') || 'recyclage');

/* ===== EVENTS ===== */
const cb = document.getElementById('themeToggle');
if (cb) cb.addEventListener('change', function(){ applyTheme(this.checked ? 'ceferka' : 'recyclage'); });

document.querySelectorAll('.nav-brand').forEach(b => {
  b.addEventListener('click', e => { e.preventDefault(); applyTheme(b.dataset.brand); });
});

/* ===== LIEN ACTIF ===== */
const cur = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach(l => {
  l.classList.toggle('active', l.getAttribute('data-page') === cur);
});

/* ===== SUB PANELS ===== */
function showSubPanel(id, btn) {
  document.querySelectorAll('.sub-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.sub-nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  if (btn) btn.classList.add('active');
}