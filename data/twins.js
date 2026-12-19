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
    segnati++;
  });
  window.TWINS_REPORT = { segnati: segnati, saltati: saltati };
  return window.TWINS_REPORT;
};
