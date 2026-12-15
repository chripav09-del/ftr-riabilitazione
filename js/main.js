/* Comune a tutte le pagine: testata, menu, avviso, ingressi allo scorrimento. */
const testata = document.querySelector('.testata');
const segnaScorsa = () => testata && testata.classList.toggle('scorsa', window.scrollY > 8);
segnaScorsa();
window.addEventListener('scroll', segnaScorsa, { passive: true });

/* menu da telefono */
const apri = document.querySelector('.menu-apri');
const menu = document.getElementById('menu-telefono');
if (apri && menu) {
  const chiudi = (rimettiFuoco) => {
    apri.setAttribute('aria-expanded', 'false');
    apri.querySelector('.menu-apri__testo').textContent = 'Menu';
    menu.classList.remove('aperto');
    document.body.style.overflow = '';
    if (rimettiFuoco) apri.focus();
  };
  apri.addEventListener('click', () => {
    const aperto = apri.getAttribute('aria-expanded') === 'true';
    if (aperto) return chiudi(false);
    apri.setAttribute('aria-expanded', 'true');
    apri.querySelector('.menu-apri__testo').textContent = 'Chiudi';
    menu.classList.add('aperto');
    document.body.style.overflow = 'hidden';
    menu.querySelector('a')?.focus({ preventScroll: true });
  });
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) chiudi(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('aperto')) chiudi(true); });
}

/* avviso della sede nuova: si chiude per questa visita (niente memoria nel browser) */
document.querySelectorAll('[data-chiudi-avviso]').forEach((b) =>
  b.addEventListener('click', () => { b.closest('.avviso').hidden = true; }));

/* citazioni divise in righe per l'ingresso */
document.querySelectorAll('.voce blockquote').forEach((q) => {
  const frasi = q.textContent.trim().split(/(?<=[.!?…»])\s+/);
  q.textContent = '';
  frasi.forEach((f, i) => {
    const s = document.createElement('span');
    s.className = 'riga'; s.textContent = f + ' ';
    s.style.transitionDelay = `${i * 60}ms`;
    q.append(s);
  });
});

/* ingressi */
const bersagli = document.querySelectorAll('[data-entra], [data-scopri], .riga-parete, .voce');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((voci) => voci.forEach((v) => {
    if (v.isIntersecting) { v.target.classList.add('visibile'); io.unobserve(v.target); }
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0 });
  bersagli.forEach((el) => io.observe(el));
} else {
  bersagli.forEach((el) => el.classList.add('visibile'));
}

/* link WhatsApp con messaggio: data-wa="testo" */
import { waLink, MSG_BASE } from './config.js';
document.querySelectorAll('a[data-wa]').forEach((a) => { a.href = waLink(a.dataset.wa || MSG_BASE); });
