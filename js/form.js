/* Form dei contatti (kit, modo WhatsApp): compone il messaggio e apre WhatsApp. Nessun dato sanitario richiesto. */
const form = document.querySelector('[data-kit-form]');
if (form) {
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
    const d = new FormData(form);
    const righe = [
      `Buongiorno, sono ${String(d.get('nome')).trim()}.`,
      d.get('prima') === 'gia-paziente' ? 'Sono già vostro paziente e vorrei fissare un appuntamento.' : 'Vorrei prenotare la prima visita.',
      `Preferisco: ${d.get('quando')}.`,
      `Il mio numero: ${String(d.get('telefono')).trim()}`,
    ];
    window.open(`https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(righe.join('\n'))}`, '_blank', 'noopener');
  });
}
