/* Form dei contatti (kit, modo WhatsApp): richiesta di prenotazione con giorno (calendario) e fascia preferiti.
   Compone il messaggio e apre WhatsApp: la conferma di giorno e orario la dà lo studio. Nessun dato sanitario richiesto. */
import { ORARI } from './config.js';

const form = document.querySelector('[data-kit-form]');
const GIORNI = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
const GIORNO_MS = 864e5;
const MESI_AVANTI = 6; // fin dove si può scorrere il calendario
const haMattina = (dow) => (ORARI[dow] || []).some(([a]) => a < '13:00');

/* oggi secondo l'ora italiana, come data UTC a mezzanotte (così i giorni si contano senza fusi) */
function oggiItalia() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit' })
    .formatToParts(new Date()).map((x) => [x.type, x.value]));
  return Date.UTC(+p.year, +p.month - 1, +p.day);
}

/* feste nazionali (studio chiuso): fisse + Pasquetta */
const FESTE = ['1-1', '6-1', '25-4', '1-5', '2-6', '15-8', '1-11', '8-12', '25-12', '26-12'];
function pasquetta(anno) { // calcolo della Pasqua (algoritmo di Gauss), più un giorno
  const a = anno % 19, b = Math.floor(anno / 100), c = anno % 100, d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mese = Math.floor((h + l - 7 * m + 114) / 31), giorno = ((h + l - 7 * m + 114) % 31) + 1;
  return Date.UTC(anno, mese - 1, giorno) + GIORNO_MS;
}
const festa = (d) => FESTE.includes(`${d.getUTCDate()}-${d.getUTCMonth() + 1}`) || d.getTime() === pasquetta(d.getUTCFullYear());
const aperto = (d) => (ORARI[d.getUTCDay()] || []).length > 0 && !festa(d);
const nomeGiorno = (d) => `${GIORNI[d.getUTCDay()]} ${d.getUTCDate()} ${MESI[d.getUTCMonth()]}`;

function calendario(box, quandoCambia) {
  const domani = oggiItalia() + GIORNO_MS;
  const primo = new Date(domani);
  const inizio = { a: primo.getUTCFullYear(), m: primo.getUTCMonth() };
  const indiceMese = (a, m) => a * 12 + m;
  let vista = { ...inizio };
  let scelto = null;

  box.innerHTML = `
    <div class="calendario__testa">
      <button class="calendario__freccia" type="button" data-prec aria-label="Mese precedente"><svg width="20" height="20" aria-hidden="true"><use href="#ic-sx"/></svg></button>
      <strong aria-live="polite" data-titolo></strong>
      <button class="calendario__freccia" type="button" data-succ aria-label="Mese successivo"><svg width="20" height="20" aria-hidden="true"><use href="#ic-dx"/></svg></button>
    </div>
    <div class="calendario__griglia" data-griglia></div>
    <p class="calendario__legenda"><span></span>Lunedì e mercoledì: solo pomeriggio. Sabato, domenica e festivi chiuso.</p>
    <input type="hidden" name="giorno" value="">`;
  const titolo = box.querySelector('[data-titolo]');
  const griglia = box.querySelector('[data-griglia]');
  const prec = box.querySelector('[data-prec]');
  const succ = box.querySelector('[data-succ]');
  const campo = box.querySelector('[name="giorno"]');

  const disegna = () => {
    const iniz = Date.UTC(vista.a, vista.m, 1);
    const giorni = new Date(Date.UTC(vista.a, vista.m + 1, 0)).getUTCDate();
    const vuoti = (new Date(iniz).getUTCDay() + 6) % 7; // settimana che parte dal lunedì
    titolo.textContent = `${MESI[vista.m]} ${vista.a}`;
    let html = ['L', 'M', 'M', 'G', 'V', 'S', 'D'].map((g, i) => `<span class="calendario__sett" aria-hidden="true" title="${GIORNI[(i + 1) % 7]}">${g}</span>`).join('');
    html += '<span></span>'.repeat(vuoti);
    for (let g = 1; g <= giorni; g++) {
      const t = Date.UTC(vista.a, vista.m, g);
      const d = new Date(t);
      const ok = t >= domani && aperto(d);
      const pom = ok && !haMattina(d.getUTCDay());
      html += `<button type="button" class="calendario__giorno${pom ? ' calendario__giorno--pomeriggio' : ''}" data-t="${t}"`
        + ` aria-label="${nomeGiorno(d)}${ok ? (pom ? ', solo pomeriggio' : '') : ', non disponibile'}" aria-pressed="${t === scelto}"${ok ? '' : ' disabled'}>${g}</button>`;
    }
    griglia.innerHTML = html;
    const qui = indiceMese(vista.a, vista.m);
    prec.disabled = qui <= indiceMese(inizio.a, inizio.m);
    succ.disabled = qui >= indiceMese(inizio.a, inizio.m) + MESI_AVANTI;
  };
  const sposta = (passo) => {
    const n = indiceMese(vista.a, vista.m) + passo;
    vista = { a: Math.floor(n / 12), m: n % 12 };
    disegna();
  };
  prec.addEventListener('click', () => sposta(-1));
  succ.addEventListener('click', () => sposta(1));
  griglia.addEventListener('click', (e) => {
    const b = e.target.closest('.calendario__giorno');
    if (!b || b.disabled) return;
    scelto = +b.dataset.t;
    campo.value = nomeGiorno(new Date(scelto));
    griglia.querySelectorAll('[aria-pressed]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    quandoCambia(new Date(scelto));
  });
  /* frecce della tastiera: un giorno a destra/sinistra, una settimana su/giù */
  griglia.addEventListener('keydown', (e) => {
    const passi = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (!passi || !e.target.matches('.calendario__giorno')) return;
    e.preventDefault();
    const tutti = [...griglia.querySelectorAll('.calendario__giorno')];
    let i = tutti.indexOf(e.target) + passi;
    while (tutti[i] && tutti[i].disabled) i += Math.sign(passi);
    tutti[i]?.focus();
  });
  disegna();
  return {
    azzera() {
      scelto = null; campo.value = '';
      griglia.querySelectorAll('[aria-pressed]').forEach((x) => x.setAttribute('aria-pressed', 'false'));
    },
    get scelto() { return scelto; },
    fuoco() { griglia.querySelector('.calendario__giorno:not(:disabled)')?.focus(); },
  };
}

if (form) {
  const mattina = form.querySelector('[name="quando"][value="mattina"]');
  const notaMattina = form.querySelector('[data-nota-mattina]');
  const scelgo = form.querySelector('[name="modo-giorno"][value="scelgo"]');
  const notaGiorno = form.querySelector('[data-giorno-scelto]');

  /* lunedì e mercoledì mattina chiuso: «Mattina» non si può scegliere */
  const aggiornaFasce = (data) => {
    const chiusa = data ? !haMattina(data.getUTCDay()) : false;
    if (mattina) {
      mattina.disabled = chiusa;
      if (chiusa && mattina.checked) form.querySelector('[name="quando"][value="pomeriggio"]').checked = true;
    }
    if (notaMattina) notaMattina.hidden = !chiusa;
  };

  const box = form.querySelector('[data-calendario]');
  const cal = box ? calendario(box, (data) => {
    notaGiorno.textContent = `Hai scelto ${nomeGiorno(data)}.`;
    aggiornaFasce(data);
  }) : null;
  /* il calendario si apre solo con «Scelgo io il giorno» */
  const mostraCalendario = () => {
    const apri = Boolean(scelgo?.checked);
    if (box) box.hidden = !apri;
    if (!apri) {
      cal?.azzera();
      notaGiorno.textContent = '';
      aggiornaFasce(null);
    } else if (!cal?.scelto) {
      notaGiorno.textContent = 'Tocca un giorno sul calendario.';
    }
  };
  form.addEventListener('change', (e) => { if (e.target.name === 'modo-giorno') mostraCalendario(); });
  if (box && scelgo) box.hidden = !scelgo.checked;

  const segna = (campo, msg) => {
    const err = form.querySelector('#' + campo.id + '-err');
    campo.setAttribute('aria-invalid', String(Boolean(msg)));
    if (err) err.textContent = msg || '';
  };
  const valida = () => {
    let primo = null;
    form.querySelectorAll('[required]').forEach((c) => {
      let msg = '';
      if (c.type === 'checkbox' && !c.checked) msg = 'Serve per poter inviare';
      else if (c.type !== 'checkbox' && !c.value.trim()) msg = 'Serve per risponderle';
      else if (c.type === 'tel' && c.value.replace(/\D/g, '').length < 9) msg = 'Controlli il numero';
      segna(c, msg);
      if (msg && !primo) primo = c;
    });
    if (primo) primo.focus();
    return !primo;
  };
  form.querySelectorAll('[required]').forEach((c) => c.addEventListener('change', () => segna(c, '')));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!valida()) return;
    if (cal && scelgo?.checked && !cal.scelto) {
      notaGiorno.textContent = 'Tocca un giorno sul calendario, oppure scegli «Il prima possibile».';
      cal.fuoco();
      return;
    }
    const d = new FormData(form);
    const giorno = String(d.get('giorno') || '').trim();
    const fascia = String(d.get('quando') || 'indifferente');
    const quando = giorno ? `per ${giorno}` : 'il prima possibile';
    const orario = fascia === 'indifferente' ? 'a qualsiasi ora' : `di ${fascia}`;
    const righe = [
      `Buongiorno, sono ${String(d.get('nome')).trim()}.`,
      d.get('prima') === 'gia-paziente'
        ? `Sono già vostro paziente e vorrei un appuntamento ${quando}, ${orario}.`
        : `Vorrei prenotare la prima visita ${quando}, ${orario}.`,
      'Attendo la vostra conferma dell’orario.',
      `Il mio numero: ${String(d.get('telefono')).trim()}`,
    ];
    window.open(`https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(righe.join('\n'))}`, '_blank', 'noopener');
  });
}
