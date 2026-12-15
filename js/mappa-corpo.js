/* «Dove ti fa male?»: tocchi una zona, il pannello mostra problemi, terapie e WhatsApp col messaggio già scritto. */
import { ZONE, waLink } from './config.js';

const box = document.querySelector('[data-mappa-corpo]');
if (box) {
  const pannello = document.getElementById('pannello-zona');
  const corpoPannello = pannello.querySelector('.pannello__corpo');
  const luci = box.querySelectorAll('.corpo__zona-luce');
  const comandi = [...document.querySelectorAll('[data-zona]')];
  const base = box.dataset.trattamenti || 'trattamenti.html';
  const ridotto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const scrivi = (id) => {
    const z = ZONE[id];
    const terapie = z.terapie.map(([n, a]) => `<a href="${base}#${a}">${n}</a>`).join(', ');
    const msg = `Buongiorno, vorrei prenotare la prima visita per ${z.frase}.`;
    corpoPannello.innerHTML = `
      <span class="sopratitolo">${z.x ? 'Zona del corpo' : 'Percorso'}</span>
      <h3 id="pannello-titolo" tabindex="-1">${z.nome}</h3>
      <ul class="pannello__lista">${z.problemi.map((p) => `<li>${p}</li>`).join('')}</ul>
      <p class="pannello__terapie">Terapie che si usano spesso: ${terapie}.</p>
      <a class="btn btn--primario" href="${waLink(msg)}" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#ic-wa"/></svg>Scrivi per la prima visita
      </a>
      <p class="pannello__nota">Ogni percorso parte dalla valutazione: le terapie si scelgono dopo la visita.</p>`;
  };

  const scegli = (id, daTastiera) => {
    comandi.forEach((c) => c.setAttribute('aria-expanded', String(c.dataset.zona === id)));
    luci.forEach((l) => l.classList.toggle('attiva', l.dataset.luce === id));
    const cambia = () => {
      scrivi(id);
      corpoPannello.classList.remove('cambia');
      if (window.innerWidth < 900) {
        pannello.scrollIntoView({ behavior: ridotto ? 'auto' : 'smooth', block: 'nearest' });
      }
      if (daTastiera) pannello.querySelector('#pannello-titolo')?.focus({ preventScroll: true });
    };
    if (ridotto) return cambia();
    corpoPannello.classList.add('cambia');
    setTimeout(cambia, 160);
  };

  comandi.forEach((c) => {
    c.addEventListener('click', (e) => scegli(c.dataset.zona, e.detail === 0));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const attivo = comandi.find((c) => c.getAttribute('aria-expanded') === 'true');
    if (attivo && pannello.contains(document.activeElement)) attivo.focus();
  });
}
