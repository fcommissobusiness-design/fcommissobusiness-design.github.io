/* twins.js - lo stesso prodotto pubblicato sotto due ASIN.
 *
 * Amazon tiene spesso due schede per lo stesso oggetto: un colore diverso, un
 * bundle, una riedizione della scheda. Per noi diventano due prodotti distinti,
 * e il 13/12/2026 finivano fianco a fianco nella stessa griglia: la stessa
 * sedia Durrafy due volte, la stessa stufetta Dreo due volte, e in sei casi su
 * undici quello che mostravamo per primo costava di piu' di suo fratello.
 *
 * Il numero di recensioni aiuta ma NON basta: Amazon le condivide fra tutte le
 * varianti della stessa scheda madre, e un materasso 160x190 e uno 180x200
 * hanno lo stesso conteggio pur essendo due acquisti diversi. Due schede con lo
 * stesso numero di recensioni sono la stessa scheda madre, non per forza lo
 * stesso oggetto. Serve anche che titolo, misure e attributi coincidano: dove
 * non era chiaro ho guardato prezzo live e disponibilita', e dove restava il
 * dubbio ho lasciato stare (la sedia Clouvou, 249,99 contro 129,99 a titolo
 * identico, e' ancora da decidere a mano).
 *
 * Qui dentro: chiave = la scheda che NON mostriamo, valore = quella che teniamo.
 * La scheda nascosta resta raggiungibile (la sua pagina esiste ancora), ma
 * Engine.products() non la mette piu' in nessuna classifica, quindi non puo'
 * ricomparire accanto al gemello.
 *
 * Il criterio per scegliere chi tenere, in quest'ordine:
 *   1. e' comprabile adesso (l'altro e' "Non disponibile" o in prenotazione)
 *   2. costa meno al prezzo live di oggi
 *   3. a parita' di prezzo, ha piu' recensioni
 *
 * NON mettere qui due prodotti diversi che si somigliano. Un materasso 160x190
 * e uno 180x200 sono due scelte vere, un iO 3 e un iO 5 pure, e un Lefant M210
 * da 279 euro non e' il PRO da 699 anche se condividono 10.904 recensioni. Nel
 * dubbio lascia stare: l'audit ha una sezione apposta che te lo ripropone.
 */
window.TWINS = {
  /* scrivanie */
  'maidesite-el2-pro-art-gambe-ovali': 'maidesite-el2-pro-art-gambe-ovali-160kg-anticollisione',
  'flexispot-e1-pro-set-120x60': 'flexispot-e1pro-120x60-doppio-motore-ripiano',
  'ergear-160x80-bianca-brushless-4-memorie': 'ergear-160x80',
  /* friggitrici */
  'cosori-twinfry-10l-caf-tf102s': 'cosori-twinfry-10l-doppio-cestello',
  'cosori-turbo-blaze-6l-caf-dc601': 'cosori-turbo-blaze-caf-dc601-6l',
  'cosori-cp158-5-7l-bianca': 'cosori-cp158-af-5-7l',
  'emphsism-forno-friggitrice-aria-23l': 'emphsism-forno-friggitrice-23l-afto',
  /* sedie */
  /* 16/12/2026: la X-Horn 2.0 era a catalogo due volte, stessa riga di titolo Amazon
     fino alla misura ("Normal (L)"), stesso carico dichiarato e stessa inclinazione:
     cambia solo il colore, Nero-Blu contro Bianco. Tengo la bianca perche' al prezzo
     live di oggi costa meno (189,99 contro 194,99) e perche' dichiara il lombare come
     regolabile, cioe' nel vocabolario che i punteggi delle guide sanno leggere, mentre
     l'altra lo dava come un si'/no e si penalizzava da sola. */
  'diablo-x-horn-2-blu-gaming-entry': 'diablo-x-horn-2-white-gaming-3d',
  'efomao-poggiapiedi-executive': 'efomao-3008-poggiapiedi',
  'durrafy-budget-poggiatesta-lombare': 'durrafy-d03-rete',
  /* spazzolini */
  'oral-b-pro-series-1': 'oral-b-pro-1-nero-custodia-viaggio',
  /* stufe */
  'dreo-termoventilatore-1500w-silenzioso': 'dreo-atom-one-silenzioso-1500'
};

window.applyTwins = function applyTwins() {
  const T = window.TWINS || {};
  const byId = {};
  (window.PRODUCTS || []).forEach(p => { byId[p.id] = p; });
  let segnati = 0, saltati = 0;
  Object.keys(T).forEach(loser => {
    const keeper = T[loser];
    if (!byId[loser] || !byId[keeper]) { saltati++; return; }
    byId[loser].twinOf = keeper;
    /* twinWritten: la direzione SCRITTA QUI, che non cambia mai. La usa il
       canonical, che deve restare fermo anche quando i prezzi si girano. */
    byId[loser].twinWritten = keeper;
    segnati++;
  });
  window.TWINS_REPORT = { segnati: segnati, saltati: saltati };
  return window.TWINS_REPORT;
};

/* ============================================================
   CHI DEI DUE MOSTRIAMO OGGI  (23/12/2026)
   ------------------------------------------------------------
   PERCHE' ESISTE.
   La mappa qui sopra e' stata compilata a mano il 13/12 applicando tre
   criteri: comprabile adesso, poi costa meno al prezzo live, poi piu'
   recensioni. Il problema e' che la mappa e' ferma e il mercato no.
   Misurato il 23/12/2026 sui prezzi live veri: su 12 coppie, DUE erano
   girate. Mostravamo ergear-160x80 a 139,99 e tenevamo nascosta la stessa
   scrivania a 132,99; mostravamo cosori-cp158-af-5-7l a 89,99 e nascondevamo
   la stessa friggitrice a 84,98. Nessun caso, quel giorno, di keeper
   esaurito con il gemello disponibile: quello sarebbe peggio, perche' il
   prodotto sparirebbe del tutto dalle classifiche pur essendo comprabile.
   Il difetto l'ha previsto Astra leggendo il codice, prima che facesse danno.

   COSA FA.
   Riapplica gli stessi tre criteri a ogni build, sui numeri di quel momento.
   La coppia resta quella scritta a mano: qui si decide solo il verso.

   COSA NON FA.
   Non tocca il canonical. Quello segue `twinWritten`, cioe' la direzione
   scritta sopra, perche' un canonical che oscilla ogni mattina insegna a
   Google che il sito non sa quale pagina e' la sua. Se una direzione si
   consolida, si cambia la mappa a mano e il canonical la segue.

   QUANDO VA CHIAMATA.
   DOPO l'allineamento dei prezzi live e DOPO il calcolo della disponibilita':
   prima di quel punto `p.price` e' il prezzo di catalogo, che non si aggiorna
   mai, e la scelta sarebbe fatta su numeri di sei mesi fa. Al primo tentativo
   mi e' successo: coi prezzi di catalogo le coppie girate sembravano TRE
   (Flexispot, Diablo, Dreo) e nessuna delle tre lo era davvero.

   DUE PREZZI SI CONFRONTANO SOLO SE LETTI LO STESSO GIORNO (24/12/2026).
   Il refresh parte da una copia del file di ieri (`out = {...prev}`), quindi
   un ASIN che la Creators API non restituisce TIENE il record vecchio, con il
   suo checkedAt vecchio. Il giorno dopo il file contiene prezzi di oggi e
   prezzi di nove giorni fa, mescolati e indistinguibili se non si guarda la
   data. Il 23/12 ho girato 72 guide sulla Cosori bianca a 84,98 perche'
   costava meno della gemella a 89,99: ma gli 84,98 erano del 15 dicembre e i
   89,99 di quella mattina. Peggio, la Creators API quell'ASIN non lo prezza
   piu' da nove giorni, che e' il modo in cui di solito si annuncia un prodotto
   che sta uscendo di vendita.
   Quindi il prezzo decide solo se le due letture stanno nello stesso giro
   (MAX_DIVARIO_H). Altrimenti la coppia resta come l'ha scritta la mano, e
   finisce in `window.TWINS_NON_CONFRONTABILI` perche' qualcuno possa vederlo.
   La disponibilita' invece continua a decidere sempre: se uno dei due non si
   compra, mostrare l'altro e' giusto qualunque sia l'eta' del suo prezzo.
   ============================================================ */
window.orientaGemelli = function orientaGemelli(prezzoDi, comprabile, lettoIl) {
  const T = window.TWINS || {};
  const MAX_DIVARIO_H = 36;   /* due run mattutini di fila stanno dentro 36 h */
  const byId = {};
  (window.PRODUCTS || []).forEach(p => { byId[p.id] = p; });
  const prezzo = prezzoDi || (p => Number(p.price) || 0);
  const ok = comprabile || (p => !p.unavailable && !p.liveOut);
  const letto = lettoIl || (() => null);
  const nonConfrontabili = [];
  /* true = i due prezzi vengono dallo stesso giro di lettura. Se non sappiamo
     quando sono stati letti non blocchiamo: chi non ha il dato non e' punito. */
  const confrontabili = (x, y) => {
    const tx = letto(x), ty = letto(y);
    if (!tx || !ty) return true;
    const dx = Date.parse(tx), dy = Date.parse(ty);
    if (!dx || !dy) return true;
    return Math.abs(dx - dy) <= MAX_DIVARIO_H * 3600 * 1000;
  };
  const girate = [];
  Object.keys(T).forEach(scrittoLoser => {
    const scrittoKeeper = T[scrittoLoser];
    const a = byId[scrittoKeeper], b = byId[scrittoLoser];
    if (!a || !b) return;
    let vince = a;   /* a parita' di tutto resta la direzione scritta */
    const oa = ok(a), ob = ok(b);
    if (oa !== ob) { vince = oa ? a : b; }
    else if (oa && ob) {
      const pa = prezzo(a), pb = prezzo(b);
      const pariEta = confrontabili(a, b);
      if (!pariEta && pa > 0 && pb > 0 && Math.abs(pa - pb) > 0.5) {
        nonConfrontabili.push({ coppia: [a.id, b.id], prezzi: [pa, pb], letti: [letto(a), letto(b)], nota: 'prezzi di giorni diversi: decide la mappa scritta a mano' });
      } else if (pariEta && pa > 0 && pb > 0 && Math.abs(pa - pb) > 0.5) {
        vince = pa < pb ? a : b;
      } else if ((b.reviews || 0) > (a.reviews || 0) * 1.2) vince = b;
    }
    const perde = vince === a ? b : a;
    delete a.twinOf; delete b.twinOf;
    perde.twinOf = vince.id;
    if (vince !== a) girate.push({ mostrato: vince.id, nascosto: perde.id, prezzoMostrato: prezzo(vince), prezzoNascosto: prezzo(perde), perche: ok(perde) ? 'costa meno' : 'l\'altro non si compra' });
  });
  window.TWINS_GIRATE = girate;
  window.TWINS_NON_CONFRONTABILI = nonConfrontabili;
  return girate;
};
