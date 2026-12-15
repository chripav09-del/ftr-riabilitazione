/* Movimento-firma: le 9 vertebre partono storte e si raddrizzano scorrendo; gli archi del logo si chiudono. */
const svg = document.querySelector('.colonna__svg');
if (svg) {
  const vertebre = [...svg.querySelectorAll('.colonna__vertebra')];
  const archi = [...svg.querySelectorAll('.colonna__arco')];
  const storte = [0, 14, 30, 24, -10, -26, -16, 10, 0];       // spostamento iniziale (px nel disegno)
  const ridotto = matchMedia('(prefers-reduced-motion: reduce)');
  const molla = (t) => { const c = 1.45; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); }; // easeOutBack
  const lim = (v) => Math.min(1, Math.max(0, v));
  let invito = 0, inizio = null, chiesto = false;

  const disegna = () => {
    chiesto = false;
    const corsa = window.innerHeight * .6;
    const p = ridotto.matches ? 1 : lim(window.scrollY / corsa);
    vertebre.forEach((v, i) => {
      let t = lim((p - i * .045) / .55);
      if (i < 2) t = Math.max(t, invito);                        // le prime due si allineano da sole all'arrivo
      const e = molla(t);
      const dx = storte[i] * (1 - e);
      const rot = storte[i] * .5 * (1 - e);
      v.style.transform = `translateX(${dx}px) rotate(${rot}deg)`;
    });
    const a = molla(ridotto.matches ? 1 : invito);
    archi.forEach((g, i) => {
      const verso = i === 0 ? -1 : 1;
      g.style.transform = `rotate(${verso * 38 * (1 - a)}deg)`;
      g.style.opacity = String(lim(.2 + a));
    });
  };
  const chiedi = () => { if (!chiesto) { chiesto = true; requestAnimationFrame(disegna); } };

  const anima = (ora) => {
    if (inizio === null) inizio = ora;
    invito = lim((ora - inizio) / 900);
    disegna();
    if (invito < 1) requestAnimationFrame(anima);
  };
  disegna();
  if (!ridotto.matches) setTimeout(() => requestAnimationFrame(anima), 450);
  window.addEventListener('scroll', chiedi, { passive: true });
  window.addEventListener('resize', chiedi, { passive: true });
  ridotto.addEventListener?.('change', chiedi);
}
