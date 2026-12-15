/* «Aperto ora» calcolato sull'ora italiana, e giorno di oggi evidenziato. */
import { ORARI } from './config.js';

const GIORNI = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
const MAP = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

function oraItalia() {
  const parti = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Rome', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false,
  }).formatToParts(new Date()).map((p) => [p.type, p.value]));
  return { giorno: MAP[parti.weekday], minuti: (+parti.hour % 24) * 60 + +parti.minute };
}
const min = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };

function stato() {
  const { giorno, minuti } = oraItalia();
  const fasce = ORARI[giorno] || [];
  const ora = fasce.find(([a, c]) => minuti >= min(a) && minuti < min(c));
  if (ora) return { aperto: true, testo: `Aperto ora · fino alle ${ora[1].replace(':00', '')}` };
  const dopo = fasce.find(([a]) => minuti < min(a));
  if (dopo) return { aperto: false, testo: `Chiuso ora · riapre alle ${dopo[0]}` };
  for (let i = 1; i <= 7; i++) {
    const g = (giorno + i) % 7;
    if ((ORARI[g] || []).length) {
      const quando = i === 1 ? 'domani' : GIORNI[g];
      return { aperto: false, testo: `Chiuso ora · apre ${quando} alle ${ORARI[g][0][0]}` };
    }
  }
  return { aperto: false, testo: 'Chiuso' };
}

const s = stato();
document.querySelectorAll('[data-stato-apertura]').forEach((el) => {
  el.textContent = s.testo;
  el.classList.toggle('chiuso', !s.aperto);
  el.hidden = false;
});
const oggi = oraItalia().giorno;
document.querySelectorAll(`[data-giorno="${oggi}"]`).forEach((r) => {
  r.classList.add('oggi');
  r.querySelector('th')?.insertAdjacentHTML('beforeend', ' <span class="kit-visivamente-nascosto">(oggi)</span>');
});

/* linguette delle sedi */
document.querySelectorAll('[role="tablist"]').forEach((lista) => {
  const tab = [...lista.querySelectorAll('[role="tab"]')];
  const mostra = (t, fuoco) => {
    tab.forEach((x) => {
      const sel = x === t;
      x.setAttribute('aria-selected', String(sel));
      x.tabIndex = sel ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !sel;
    });
    if (fuoco) t.focus();
  };
  tab.forEach((t, i) => {
    t.addEventListener('click', () => mostra(t));
    t.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        mostra(tab[(i + (e.key === 'ArrowRight' ? 1 : tab.length - 1)) % tab.length], true);
      }
    });
  });
});
