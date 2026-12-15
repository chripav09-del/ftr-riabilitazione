/* Caroselli a scatti: frecce, trascinamento col mouse, mai automatici. */
document.querySelectorAll('[data-carosello]').forEach((c) => {
  const binario = c.querySelector('.carosello__binario');
  const prec = c.querySelector('[data-prec]');
  const succ = c.querySelector('[data-succ]');
  if (!binario) return;
  const passo = () => (binario.firstElementChild?.getBoundingClientRect().width || 300) + 16;
  const aggiorna = () => {
    const max = binario.scrollWidth - binario.clientWidth - 4;
    if (prec) prec.disabled = binario.scrollLeft <= 4;
    if (succ) succ.disabled = binario.scrollLeft >= max;
  };
  prec?.addEventListener('click', () => binario.scrollBy({ left: -passo(), behavior: 'smooth' }));
  succ?.addEventListener('click', () => binario.scrollBy({ left: passo(), behavior: 'smooth' }));
  binario.addEventListener('scroll', aggiorna, { passive: true });
  window.addEventListener('resize', aggiorna, { passive: true });
  aggiorna();

  /* trascinamento col mouse (sul touch scorre da solo) */
  let x0 = 0, s0 = 0, giu = false, mosso = false;
  binario.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    giu = true; mosso = false; x0 = e.clientX; s0 = binario.scrollLeft;
  });
  window.addEventListener('pointermove', (e) => {
    if (!giu) return;
    const d = e.clientX - x0;
    if (Math.abs(d) > 5) { mosso = true; binario.classList.add('trascina'); }
    if (mosso) binario.scrollLeft = s0 - d;
  });
  window.addEventListener('pointerup', () => {
    if (!giu) return;
    giu = false;
    if (mosso) {
      binario.classList.remove('trascina');
      const p = passo();
      binario.scrollTo({ left: Math.round(binario.scrollLeft / p) * p, behavior: 'smooth' });
    }
  });
  binario.addEventListener('click', (e) => { if (mosso) { e.preventDefault(); e.stopPropagation(); mosso = false; } }, true);
});
