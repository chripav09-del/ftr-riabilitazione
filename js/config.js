/* Dati del sito FTR Riabilitazione: un punto solo da cui cambiarli. */
export const WA = '393388737228'; // 338 873 7228
export const waLink = (testo) => `https://wa.me/${WA}?text=${encodeURIComponent(testo)}`;
export const MSG_BASE = 'Buongiorno, vorrei prenotare la prima visita.';

/* Orari della sede di Via Pietro Nenni 38/40, Lanzara (21/12/2026: lunedì e mercoledì mattina chiuso). 0 = domenica. */
export const ORARI = {
  1: [['14:00', '20:30']],
  2: [['08:30', '13:00'], ['14:00', '20:30']],
  3: [['14:00', '20:30']],
  4: [['08:30', '13:00'], ['14:00', '20:30']],
  5: [['08:30', '13:00'], ['14:00', '20:30']],
  6: [],
  0: [],
};

/* Mappa del corpo: x, y nel disegno (220 x 470), lato dell'etichetta, contenuti. */
export const ZONE = {
  collo: {
    nome: 'Collo', x: 110, y: 84, lato: 'dx', frase: 'il collo',
    problemi: ['Cervicalgia e collo rigido', 'Dolore che scende al braccio', 'Dopo un colpo di frusta', 'Tensione da postura alla scrivania'],
    terapie: [['Terapia manuale', 'terapia-manuale'], ['Tecarterapia', 'tecarterapia'], ['Ginnastica posturale', 'posturale']],
  },
  spalla: {
    nome: 'Spalla', x: 151, y: 113, lato: 'dx', frase: 'la spalla',
    problemi: ['Tendinopatia e dolore della cuffia dei rotatori', 'Calcificazioni della spalla', 'Spalla rigida (capsulite adesiva)', 'Recupero dopo un intervento o una lussazione'],
    terapie: [['Onde d’urto', 'onde-urto'], ['Laserterapia', 'laserterapia'], ['Rieducazione motoria', 'rieducazione']],
  },
  schiena: {
    nome: 'Schiena', x: 110, y: 198, lato: 'sx', frase: 'la schiena',
    problemi: ['Lombalgia, il classico mal di schiena', 'Lombosciatalgia', 'Dolore da ernia del disco', 'Schiena bloccata', 'Scoliosi e postura'],
    terapie: [['Terapia manuale', 'terapia-manuale'], ['Ginnastica posturale Mézières', 'posturale'], ['Stimolazione magnetica FMS', 'fms'], ['Tecarterapia', 'tecarterapia']],
  },
  anca: {
    nome: 'Anca', x: 139, y: 238, lato: 'dx', frase: 'l’anca',
    problemi: ['Dolore all’anca nei gesti di tutti i giorni', 'Recupero dopo una protesi', 'Tendinopatia dei glutei'],
    terapie: [['Terapia manuale', 'terapia-manuale'], ['Rieducazione motoria', 'rieducazione'], ['Laserterapia', 'laserterapia']],
  },
  ginocchio: {
    nome: 'Ginocchio', x: 91, y: 340, lato: 'sx', frase: 'il ginocchio',
    problemi: ['Distorsioni e legamenti', 'Menisco', 'Recupero dopo un intervento o una protesi', 'Dolore da sovraccarico', 'Gonfiore dopo un trauma'],
    terapie: [['Laserterapia', 'laserterapia'], ['Stimolazione magnetica FMS', 'fms'], ['Crioterapia', 'crioterapia'], ['Rieducazione motoria', 'rieducazione']],
  },
  piede: {
    nome: 'Caviglia e piede', x: 131, y: 440, lato: 'dx', frase: 'la caviglia o il piede',
    problemi: ['Distorsione di caviglia', 'Tendine d’Achille', 'Fascite plantare', 'Dolore al tallone e spine calcaneali'],
    terapie: [['Onde d’urto', 'onde-urto'], ['Laserterapia', 'laserterapia'], ['Rieducazione motoria', 'rieducazione']],
  },
  intervento: {
    nome: 'Dopo un intervento', frase: 'la riabilitazione dopo un intervento',
    problemi: ['Ginocchio: legamenti, menisco, protesi', 'Spalla e anca', 'Tendine d’Achille', 'Esercizio guidato passo dopo passo, fino ai gesti di tutti i giorni'],
    terapie: [['Rieducazione motoria', 'rieducazione'], ['Terapia manuale', 'terapia-manuale'], ['Laserterapia', 'laserterapia']],
  },
  neurologico: {
    nome: 'Recupero neurologico', frase: 'un percorso di recupero neurologico',
    problemi: ['Rieducazione del movimento e dell’equilibrio', 'Metodo Kabat (facilitazione neuromuscolare propriocettiva)', 'Esercizi seguiti in sala, adattati alla persona'],
    terapie: [['Rieducazione motoria', 'rieducazione'], ['Stimolazione magnetica FMS', 'fms']],
  },
  sport: {
    nome: 'Sport', frase: 'un infortunio sportivo',
    problemi: ['Distorsioni, stiramenti e contratture', 'Tendinopatie da sovraccarico', 'Ritorno graduale all’allenamento'],
    terapie: [['Laserterapia', 'laserterapia'], ['Tecarterapia', 'tecarterapia'], ['Onde d’urto', 'onde-urto']],
  },
};
