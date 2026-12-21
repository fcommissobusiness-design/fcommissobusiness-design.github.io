/* ============================================================
   UN SOLO NOME E UNA SOLA UNITA' PER OGNI DATO   (12/12/2026)
   ------------------------------------------------------------
   PERCHE' ESISTE QUESTO FILE.
   I filtri delle guide non sono morbidi: in data/verticals.js ogni
   opzione ha un `must(p)` che CONFRONTA IL VALORE ESATTO. Esempi veri:

     /guida/robot-aspirapolvere/lavapavimenti/
        must: mop === 'rotating' || mop === 'vibrating'
     /guida/robot-aspirapolvere/con-stazione-autosvuotante/
        must: dock === 'full' || dock === 'dust'

   Il catalogo pero' e' cresciuto a ondate, e lo stesso fatto e' finito
   sotto nomi e grafie diverse: `suction` accanto a `pa`, `capacityLday`
   accanto a `liters`, `mop: 'vibration'` accanto a `mop: 'vibrating'`,
   `dock: 'all-in-one'` accanto a `dock: 'full'`. Misurato il 12/12/2026:
   490 chiavi di attributo in catalogo, 261 usate da meno del 12% dei
   prodotti del loro verticale. Di queste:

     - 121 prodotti avevano un dato SOLO sotto la chiave orfana, quindi
       nelle tabelle di confronto comparivano come "non dichiarato"
       mentre il dato c'era;
     - 65 prodotti lo avevano DUE VOLTE, e la scheda stampava due righe
       per la stessa cosa (a volte con numeri diversi: 13 e 13,5 ore);
     - 15 robot che lavano il pavimento restavano FUORI dalla pagina dei
       robot lavapavimenti (8 con rullo, 1 a nastro, 6 scritti
       'vibration' invece di 'vibrating');
     - 8 robot con stazione che si svuota da sola restavano fuori dalla
       pagina delle stazioni autosvuotanti;
     - 12 deumidificatori non avevano capacita', stanza e potenza in
       nessuna tabella, e 5 di loro erano esclusi dalla pagina "almeno
       20 litri al giorno" pur dichiarandone 20, 21, 24, 25 e 30.

   DOVE AGISCE. Lo chiamano sia build.js (pagine statiche: e' quello che
   vede Google e che citano gli assistenti) sia app/boot.js (il negozio
   interattivo). Un solo posto, cosi' le due superfici non divergono.

   COME SI AGGIUNGE UNA VOCE. Solo se il fatto e' LO STESSO e l'unita' e'
   la stessa; se l'unita' cambia si scrive `scala`. Mai per indovinare:
   `hepaFilter: true` non diventa `hepa: 'H13'`, perche' il grado del
   filtro non lo sappiamo. Le voci qui sotto sono state verificate una
   per una sui prodotti veri, non dedotte dal nome della chiave.
   ============================================================ */

/* chiave orfana -> chiave buona. `to: null` significa "cancella":
   il dato c'e' gia' sotto la chiave buona e la riga era doppia. */
window.ATTR_ALIAS = {
  'robot-aspirapolvere': {
    suction: { to: 'pa' },
    dockType: { to: 'dock', valori: { 'omni': 'full', 'base semplice': 'charge' } },
    mopping: { to: 'mop', valori: { 'true': 'si' } },  // sappiamo che lava, non con che sistema
    mapping: { to: null },   // tutti e 5 hanno gia' lidar
    autoempty: { to: null }  // dockType dice la stessa cosa in modo piu' preciso
  },
  'deumidificatori': {
    capacityLday: { to: 'liters' }, tankL: { to: 'tank' }, areaMq: { to: 'area' },
    powerW: { to: 'power' }, continuousDrain: { to: 'drain' }, noiseDb: { to: 'noise' }
  },
  'materassi': { heightCm: { to: 'height' }, trialNights: { to: 'trial' } },
  'monitor-scrivania': { usbC: { to: 'usbc' }, usbCWatts: { to: 'usbcPower' } },
  'macchine-caffe': {
    milkFroth: { to: 'milk', valori: { 'no': 'none' } },
    waterTank: { to: 'tank', scala: 0.001 }   // era in millilitri in un campo in litri
  },
  'sedie-ergonomiche': {
    loadKg: { to: 'maxWeight' }, armrestsD: { to: 'armrests' },
    recline_deg: { to: 'recline', forza: true }  // i gradi dicono piu' di un si/no
  },
  'obiettivi-fotografici': { stabilization: { to: 'stabilized' } },
  'cuffie-bluetooth': {
    ipRating: { to: 'ip' }, waterRating: { to: 'ip' },
    batteryHours: { to: 'playHours' }, autonomy: { to: 'playHours' },
    autonomia: { to: null },   // valeva 'si': non dice quante ore, non aggiunge niente
    bluetooth: { to: 'bt' }, formato: { to: 'form' },
    rumore: { to: 'anc', valori: { 'si': true } }
  },
  'aspirapolvere-senza-filo': { hepaFilter: { to: 'hepa', valori: { 'true': 'si' } } }
};

/* stesso fatto, due grafie. Qui NON si traduce: si scrive una volta sola. */
window.ATTR_VALORI = {
  'robot-aspirapolvere': {
    mop: { 'vibration': 'vibrating' },
    dock: { 'all-in-one': 'full', 'empty-only': 'dust' }
  },
  'macchine-caffe': {
    milk: { 'manual': 'manuale', 'automatic': 'auto', 'automatico': 'auto', 'lattecrema': 'auto', 'caraffa': 'auto', 'nessuno': 'none', 'capsule': 'capsula' },
    type: { 'super-automatica': 'superautomatica' }
  },
  'cuffie-bluetooth': { form: { 'in-ear': 'inear' } },
  /* 16/12/2026: 'pelle sintetica' e 'pu' sono lo stesso rivestimento. `material` pesa
     solo sullo `score` (nessun `must` lo usa), quindi non toglieva nessuna sedia da una
     pagina: faceva pero' sfuggire la penalizzazione di -3 che una seduta in PU deve
     prendere su /guida/sedie-ergonomiche/in-rete-traspirante/, dove finiva alla pari di
     una in rete. 'pelle' da sola resta com'e': non sappiamo se e' vera o sintetica. */
  'sedie-ergonomiche': { material: { 'tessuto': 'fabric', 'pelle sintetica': 'pu' } },
  'incordature-tennis': { type: { 'poliestere': 'polyester', 'multifilamento': 'multifilament' } },
  /* 15/12/2026: lo `score` della superficie cerca 'hard' e 'clay' (data/verticals.js,
     facet superficie). Tre schede scrivevano la stessa superficie in italiano, e il
     risultato era che si penalizzavano da sole sulla LORO guida: 'cemento' prendeva -2
     su /guida/scarpe-tennis/per-cemento/ e 'terra' -3 su /per-terra-rossa/, invece di +4.
     Stesso fatto, altra lingua: qui si scrive una volta sola. */
  'scarpe-tennis': { surface: { 'cemento': 'hard', 'terra': 'clay', 'terra-rossa': 'clay', 'terra rossa': 'clay', 'all court': 'all-court', 'allcourt': 'all-court' } },
  /* 17/12/2026: la faccetta "calore" di data/verticals.js riconosce TRE valori
     (`ventilato`, `convezione`, `radiante`) e da' -1 a tutto il resto. In
     catalogo `heat` ne aveva otto: 7 `infrarossi`, 2 `carbonio`, 2 `olio`,
     1 `alogena`, 1 `ceramico`. Risultato: tredici stufe prendevano -1 in tutte
     e tre le guide del tipo di calore, compresa la LORO, e finivano in fondo a
     /guida/stufe-elettriche/alogene-e-infrarossi/ che e' esattamente la pagina
     che le descrive. Lo `score` riordina e non filtra, quindi non sparivano:
     peggio, comparivano ultime.
     Ogni corrispondenza e' letta dal titolo Amazon, non dedotta: i sette
     `infrarossi` e i due `carbonio` si chiamano tutti "stufa a infrarossi" in
     scheda, l'`alogena` e' il Tristar "Riscaldatore radiante" al quarzo, il
     `ceramico` e' il Bimar AMA05 che Amazon intitola "Termoventilatore da
     Bagno Ceramico". I due `olio` seguono gli altri radiatori a olio gia' in
     catalogo, classificati `convezione`, che e' il modo in cui scaldano. */
  'stufe-elettriche': { heat: { 'infrarossi': 'radiante', 'carbonio': 'radiante', 'alogena': 'radiante', 'olio': 'convezione', 'ceramico': 'ventilato' } },
  /* 20/12/2026: la faccetta "uso" di data/verticals.js conosce due valori di `tipo`,
     `scaldaletto` (va sotto il lenzuolo) e `plaid` (ti ci avvolgi sopra). In catalogo
     ne esisteva un terzo, `coperta`, su sei prodotti: cadevano fuori da TUTTE E DUE le
     opzioni, cioe' erano assenti sia da /guida/termocoperte/scaldaletto/ sia da
     /guida/termocoperte/da-divano/, che e' la pagina che le descrive.
     La corrispondenza e' letta, non dedotta: Get Trend si intitola "Plaid Elettrico per
     Divano e Letto", le due Beurer sono la linea HD (Heizdecke, la coperta che sta
     sopra, contro la linea UB che sta sotto), Medisana HB 675 e' "coperta termica XXL"
     200x150, e le due Mia&Coco sono in flanella e sherpa, materiali da plaid: nessuno
     dei sei e' uno scaldaletto. La grafia `una-piazza-mezza` e' lo stesso formato di
     `una-piazza-e-mezza` senza la "e": una sola scheda, e la differenza non si vede. */
  'termocoperte': { tipo: { 'coperta': 'plaid' }, formato: { 'una-piazza-mezza': 'una-piazza-e-mezza' } }
};

/* unita' sbagliate dentro la stessa chiave: una condizione, non un elenco di id,
   cosi' vale anche per i prodotti che entreranno domani. */
window.ATTR_UNITA = [
  { v: 'macchine-caffe', k: 'tank', se: x => x > 50, fai: x => x / 1000, nota: 'millilitri in un campo in litri (7 prodotti il 12/12)' },
  { v: 'cuffie-bluetooth', k: 'weight', se: x => x > 5, fai: x => x / 1000, nota: 'grammi in un campo in chili (1 prodotto il 12/12)' }
];

window.applyAttrNormalize = function () {
  const vuoto = x => x === undefined || x === null || x === '' || (typeof x === 'number' && isNaN(x));
  let spostati = 0, doppi = 0, valori = 0, unita = 0;
  (window.PRODUCTS || []).forEach(p => {
    const a = p.attrs; if (!a) return;
    const vid = p.vertical || p.v || p.verticalId;
    const alias = window.ATTR_ALIAS[vid]; if (alias) {
      Object.keys(alias).forEach(orf => {
        if (!(orf in a) || vuoto(a[orf])) { delete a[orf]; return; }
        const r = alias[orf];
        if (r.to === null) { delete a[orf]; doppi++; return; }
        let val = a[orf];
        if (r.valori && Object.prototype.hasOwnProperty.call(r.valori, String(val))) val = r.valori[String(val)];
        if (typeof r.scala === 'number' && typeof val === 'number') val = val * r.scala;
        if (vuoto(a[r.to]) || r.forza) { a[r.to] = val; spostati++; } else { doppi++; }
        delete a[orf];
      });
    }
    const vm = window.ATTR_VALORI[vid]; if (vm) {
      Object.keys(vm).forEach(k => {
        if (vuoto(a[k])) return;
        const m = vm[k];
        if (Object.prototype.hasOwnProperty.call(m, String(a[k]))) { a[k] = m[String(a[k])]; valori++; }
      });
    }
    window.ATTR_UNITA.forEach(u => {
      if (u.v !== vid) return;
      const x = a[u.k];
      if (typeof x === 'number' && !isNaN(x) && u.se(x)) { a[u.k] = u.fai(x); unita++; }
    });
  });
  window.ATTR_NORM_REPORT = { spostati: spostati, doppi: doppi, valori: valori, unita: unita };
  return window.ATTR_NORM_REPORT;
};
