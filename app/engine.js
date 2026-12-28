/* ============================================================
   MOTORE DI RACCOMANDAZIONE - DETERMINISTICO, ZERO AI
   ------------------------------------------------------------
   Tre sole idee:

   1. FILTRI DURI  (must)   escludono prodotti incompatibili
   2. PUNTEGGI SOFT (score) riordinano quelli rimasti
   3. DOMANDA DINAMICA      la prossima domanda è quella che
                            cambia davvero la risposta finale

   Il punto 3 è la parte interessante: non chiediamo le domande
   in ordine fisso. Ad ogni passo simuliamo tutte le domande
   ancora aperte e scegliamo quella che produce il maggior
   numero di classifiche finali DIVERSE. Quando nessuna domanda
   cambierebbe più il podio, smettiamo di chiedere.
   ============================================================ */

const Engine = (function () {

  const BASE_WEIGHT = 2;      // quanto pesa la qualità editoriale di base
  const MAX_QUESTIONS = 6;

  function vertical(vid) {
    return window.VERTICALS.find(v => v.id === vid) || null;
  }

  /* I prodotti fuori catalogo restano nel database ma non entrano
     né in vetrina né nei consigli: consigliare qualcosa che non si può
     comprare è il modo più veloce di bruciare la fiducia. */
  /* poolFilter (05/12/26): filtro a livello di CATEGORIA, prima di ogni facet.
     Serve per i prodotti che stanno legittimamente in catalogo ma non sono
     sostituti di quello che la categoria promette, e che quindi non devono
     poter vincere una classifica "migliori X". Casi veri trovati in audit:
     un materassino da culla 50x90 vinceva /guida/materassi/sotto-200-euro/,
     e una racchetta junior da 25 pollici vinceva /guida/racchette-tennis/sotto-80-euro/.
     Il prodotto resta nel database, ha la sua scheda, è indicizzato e vendibile:
     esce solo dal motore di raccomandazione della categoria. Reversibile:
     basta togliere poolFilter dalla verticale. */
  function products(vid) {
    const v = vertical(vid);
    const pf = v && typeof v.poolFilter === 'function' ? v.poolFilter : null;
    /* p.twinOf: stesso prodotto gia' presente sotto un altro ASIN, vedi data/twins.js */
    return window.PRODUCTS.filter(p => p.v === vid && !p.unavailable && !p.twinOf && (!pf || pf(p)));
  }

  function allProducts(vid) {
    return window.PRODUCTS.filter(p => p.v === vid);
  }

  function product(pid) {
    return window.PRODUCTS.find(p => p.id === pid) || null;
  }

  function facet(v, fid) {
    return v.facets.find(f => f.id === fid) || null;
  }

  function option(v, fid, oid) {
    const f = facet(v, fid);
    if (!f) return null;
    return f.options.find(o => o.id === oid) || null;
  }

  /* Confidenza basata sul numero di recensioni Amazon: un prodotto quasi senza
     recensioni non deve finire in VETRINA come prima scelta. Senza riscontri
     reali il nostro voto editoriale e' una scommessa, e una scelta oscura
     danneggia la fiducia e la citabilita' presso le AI (che preferiscono il
     consenso). Penalizza LEGGERMENTE la qualita' di base; NON elimina: un
     prodotto di nicchia puo' ancora vincere se risponde a un bisogno specifico
     (filtri/punteggi delle risposte). Soglie morbide, nessun effetto >=100 rec. */
  function reviewConfidence(reviews) {
    const r = reviews || 0;
    if (r >= 100) return 1;
    if (r >= 50) return 0.97;
    if (r >= 20) return 0.93;
    if (r >= 5) return 0.88;
    return 0.80;
  }

  /* --- risposte: { facetId: optionId }. '__skip' = indifferente --- */
  function answeredOptions(v, answers) {
    const out = [];
    Object.keys(answers || {}).forEach(fid => {
      if (answers[fid] === '__skip') return;
      const o = option(v, fid, answers[fid]);
      if (o) out.push({ facetId: fid, opt: o });
    });
    return out;
  }

  /* ============ VALUTAZIONE ============ */
  function evaluate(v, answers) {
    const chosen = answeredOptions(v, answers);
    const pagina = !!(answers && answers.__pagina);
    const pool = products(v.id);

    const kept = [];
    const dropped = [];

    pool.forEach(p => {
      let killedBy = null;
      for (let i = 0; i < chosen.length; i++) {
        const o = chosen[i].opt;
        /* mustPagina (28/12/26): il vincolo che vale solo per la PAGINA guida,
           il cui titolo promette di piu' della risposta del questionario
           ("con batteria inclusa" contro "parto da zero"). */
        const m = (pagina && o.mustPagina) || o.must;
        if (m && !m(p)) { killedBy = o; break; }
      }
      if (killedBy) { dropped.push({ p: p, by: killedBy }); return; }

      let score = p.quality * BASE_WEIGHT * reviewConfidence(p.reviews);
      const contributions = [];
      chosen.forEach(c => {
        if (!c.opt.score) return;
        const pts = c.opt.score(p);
        if (pts) contributions.push({ reason: c.opt.reason, pts: pts });
        score += pts;
      });
      kept.push({ p: p, score: score, contributions: contributions });
    });

    /* tetto teorico, serve per la percentuale di compatibilità */
    let ceiling = 10 * BASE_WEIGHT;
    chosen.forEach(c => {
      if (!c.opt.score) return;
      let best = 0;
      pool.forEach(p => { const s = c.opt.score(p); if (s > best) best = s; });
      ceiling += best;
    });

    kept.forEach(r => {
      r.pct = Math.max(40, Math.min(99, Math.round((r.score / ceiling) * 100)));
    });

    kept.sort((a, b) => b.score - a.score || a.p.price - b.p.price);
    return { ranked: kept, dropped: dropped, ceiling: ceiling, answersUsed: chosen.length };
  }

  /* ============ DOMANDA SUCCESSIVA (la parte "dinamica") ============ */
  function podiumSignature(v, answers) {
    const r = evaluate(v, answers).ranked;
    return r.slice(0, 3).map(x => x.p.id).join('|') || 'VUOTO';
  }

  function discriminatingPower(v, fid, answers) {
    const f = facet(v, fid);
    const seen = {};
    let n = 0;
    f.options.forEach(o => {
      const trial = Object.assign({}, answers);
      trial[fid] = o.id;
      const sig = podiumSignature(v, trial);
      if (!seen[sig]) { seen[sig] = true; n++; }
    });
    return n;
  }

  function nextQuestion(v, answers) {
    const asked = Object.keys(answers || {});
    if (asked.length >= MAX_QUESTIONS) return null;

    let best = null;
    v.facets.forEach(f => {
      if (answers.hasOwnProperty(f.id)) return;
      if (!pertinente(f, answers)) return;
      const power = discriminatingPower(v, f.id, answers);
      if (power <= 1) return;                       // domanda inutile: non cambia nulla
      if (!best || power > best.power) best = { facet: f, power: power };
    });
    return best;
  }

  /* DOMANDE CHE NON C'ENTRANO PIU' (20/12/2026).
     Chi rispondeva "addosso sul divano o in poltrona" si sentiva chiedere
     subito dopo "Per che letto ti serve?" e poi "Dormite in due con gusti di
     caldo diversi?": due domande da letto a chi ha appena detto che non e'
     per il letto. Trovato da una revisione esterna rifacendo il questionario
     come un cliente, e riprodotto. Le facets non avevano alcun modo di
     dipendere dalle risposte precedenti: si ponevano tutte in fila.
     Ora una facet puo' dichiarare `soloSe(answers)`. Senza quel campo non
     cambia niente, quindi nessuna categoria si muove se non lo usa.
     ⚠ Vale SOLO per il questionario: la generazione delle guide passa da
     seoPages(), che legge v.facets per conto suo e non da qui. Cosi' nessuna
     URL gia' pubblicata cambia o sparisce. */
  function pertinente(f, answers) {
    if (!f || typeof f.soloSe !== 'function') return true;
    try { return !!f.soloSe(answers || {}); } catch (e) { return true; }
  }

  /* Variante per il survey della barra di ricerca, che deve porre un numero
     FISSO di domande (3-4). Prima cerca quella che cambia di più il risultato;
     se il catalogo è troppo piccolo perché una domanda sposti il podio,
     ripiega sulla prima ancora aperta invece di chiudere in anticipo. */
  function nextQuestionAlways(v, answers) {
    const best = nextQuestion(v, answers);
    if (best) return best;
    for (let i = 0; i < v.facets.length; i++) {
      const f = v.facets[i];
      if (answers.hasOwnProperty(f.id)) continue;
      if (!pertinente(f, answers)) continue;
      /* scartiamo le domande che non lascerebbero nessun prodotto in nessun caso */
      const alive = f.options.some(o => {
        const t = Object.assign({}, answers); t[f.id] = o.id;
        return evaluate(v, t).ranked.length > 0;
      });
      if (alive) return { facet: f, power: 1 };
    }
    return null;
  }

  /* quante domande restano potenzialmente utili (per la barra di avanzamento) */
  function remainingUseful(v, answers) {
    let n = 0;
    v.facets.forEach(f => {
      if (answers.hasOwnProperty(f.id)) return;
      if (!pertinente(f, answers)) return;
      if (discriminatingPower(v, f.id, answers) > 1) n++;
    });
    return n;
  }

  /* ============ RUOLI DEL PODIO ============ */
  function roles(ranked) {
    if (!ranked.length) return [];
    const out = [];
    const used = {};

    const best = ranked[0];
    out.push({ role: 'best', label: 'Migliore per te', icon: '🥇', r: best });
    used[best.p.id] = true;

    /* ====== QUALITA'/PREZZO NON VUOL DIRE "IL PIU' ECONOMICO" (21/12/2026) ====
       Questo ruolo prendeva il massimo di punteggio diviso radice del prezzo su
       TUTTA la classifica, senza nessun filtro. A chi chiedeva una sedia da
       ufficio con braccioli regolabili sotto 250 euro proponeva una SEDIA DA
       CAMERETTA rosa da 36,99: sessantanovesima su 82, con un contributo
       NEGATIVO sull'uso in ufficio e zero contributi positivi. Un prezzo basso
       alza il rapporto anche quando il prodotto non risponde a niente di quello
       che e' stato chiesto.
       Misurato su 251 combinazioni di risposte in tutte le categorie: 160, il
       64%, proponevano un'alternativa senza un solo punto a favore.
       Il ruolo "economico" qui sotto il suo guardrail ce l'aveva gia' dal
       19/12 (entro il 28% dal punteggio del primo): questo era rimasto indietro.
       Ora, per essere "qualita'/prezzo", un prodotto deve:
       1. non essere penalizzato su NIENTE di quello che la persona ha chiesto;
       2. avere almeno un punto a favore, quando una richiesta c'e' stata;
       3. restare entro una distanza onesta dal primo (meta' del suo punteggio).
       Se nessuno passa, il riquadro non si mostra: meglio una proposta in meno
       che una che tradisce la domanda. */
    let value = null;
    const haRichieste = ranked.some(r => (r.contributions || []).length);
    ranked.forEach(r => {
      if (used[r.p.id]) return;
      const contr = r.contributions || [];
      if (contr.some(c => c.pts < 0)) return;
      if (haRichieste && !contr.some(c => c.pts > 0)) return;
      if (r.score < best.score * 0.5) return;
      const ratio = r.score / Math.sqrt(r.p.price);
      if (!value || ratio > value.ratio) value = { ratio: ratio, r: r };
    });
    if (value) { out.push({ role: 'value', label: 'Miglior rapporto qualità/prezzo', icon: '💰', r: value.r }); used[value.r.p.id] = true; }

    /* economico: il più a buon mercato che resta decente (entro il 25% dal top).
       19/12/26: aggiunto il controllo che costi DAVVERO meno della prima scelta.
       Prima mancava, e quando il vincitore era anche il più economico della
       selezione il riquadro "Se vuoi spendere meno" proponeva qualcosa che
       costava uguale o di più. Chi legge si fida di quell'etichetta: se la
       smentiamo noi stessi, la pagina perde credibilità e il clic. Se nessuno
       costa meno del vincitore, il riquadro non si mostra: meglio tre proposte
       vere che quattro di cui una mente. */
    /* 21/12/26: anche qui vale la regola del ruolo qui sopra. Il filtro sul
       punteggio da solo non basta: in 30 combinazioni su 257 "Se vuoi spendere
       meno" proponeva un prodotto penalizzato proprio su cio' che era stato
       chiesto, fra cui un TOPPER offerto a chi cercava un materasso e la
       stessa sedia da cameretta. Un'alternativa a buon mercato resta
       un'alternativa: deve rispondere alla domanda, altrimenti e' solo un
       prezzo basso. */
    let cheap = null;
    ranked.forEach(r => {
      if (used[r.p.id]) return;
      if (r.score < best.score * 0.72) return;
      if (!(r.p.price < best.p.price)) return;
      const contr = r.contributions || [];
      if (contr.some(c => c.pts < 0)) return;
      if (haRichieste && !contr.some(c => c.pts > 0)) return;
      if (!cheap || r.p.price < cheap.p.price) cheap = r;
    });
    /* 19/12/26: "Se vuoi spendere meno" deve costare meno anche del riquadro
       qualità/prezzo, non solo del vincitore. Il value viene scelto per primo
       e tolto dai candidati, quindi quando era già lui il più economico il
       budget finiva per costare DI PIÙ: su 1.560 guide succedeva in 1.081,
       cioè nel 69% dei casi, e il lettore si trovava "spendi meno" sopra una
       cifra più alta di quella accanto. Se non c'è niente che costi davvero
       meno di entrambi, il riquadro non si mostra: tre proposte vere valgono
       più di quattro di cui una si contraddice da sola. */
    if (cheap && value && !(cheap.p.price < value.r.p.price)) cheap = null;
    if (cheap) out.push({ role: 'budget', label: 'Se vuoi spendere meno', icon: '💸', r: cheap });

    return out;
  }

  /* ============ STAGIONALITÀ ============
     La domanda di ogni categoria non è piatta nell'anno. Sapere quando
     sale serve a due cose: ordinare la vetrina e decidere quando
     pubblicare i contenuti (che hanno bisogno di mesi per posizionarsi). */
  const MESI = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];
  const MESI_LUNGHI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno',
    'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];

  function nowMonth() { return new Date().getMonth() + 1; }

  /* 2 = mese di picco, 1 = mese caldo, 0 = fuori stagione */
  function seasonLevel(v, month) {
    month = month || nowMonth();
    if (!v.season) return 0;
    if (v.season.peak.indexOf(month) >= 0) return 2;
    if (v.season.warm.indexOf(month) >= 0) return 1;
    return 0;
  }

  /* quanti mesi mancano al prossimo picco: dice cosa scrivere ADESSO */
  function monthsToPeak(v, month) {
    month = month || nowMonth();
    if (!v.season) return null;
    let best = 99;
    v.season.peak.forEach(p => {
      let d = p - month; if (d < 0) d += 12;
      if (d < best) best = d;
    });
    return best;
  }

  function nextPeakName(v, month) {
    month = month || nowMonth();
    const d = monthsToPeak(v, month);
    if (d === null) return null;
    return MESI_LUNGHI[((month - 1 + d) % 12)];
  }

  function inSeason(v) { return seasonLevel(v) === 2; }

  /* ============ ALBERO SEO A TRE LIVELLI ============
     L1  categoria                          /robot-aspirapolvere
     L2  categoria + 1 attributo            .../per-animali
     L3  categoria + budget + 1 attributo   .../sotto-300-euro-per-animali
     L4  categoria + budget + 2 attributi   .../sotto-600-euro-per-animali-per-tappeti

     La profondità è la difesa: le pagine L1 sono un bagno di sangue,
     le L3 e L4 hanno concorrenza quasi nulla e intenzione altissima. */
  const treeCache = {};

  function seoPages(v) {
    if (treeCache[v.id]) return treeCache[v.id];
    const pages = [];
    const seen = {};

    /* Le risposte di una pagina guida portano un segno NON enumerabile:
       evaluate() applica i mustPagina, e chi itera le chiavi (vincoli, link
       fra fasce) non lo vede. */
    function pag(a) { Object.defineProperty(a, '__pagina', { value: true, enumerable: false }); return a; }
    function push(slug, title, answers, facet, level) {
      if (seen[slug]) return;
      pag(answers);
      if (!evaluate(v, answers).ranked.length) return;   // niente pagina senza prodotti
      seen[slug] = true;
      pages.push({ slug: slug, title: title, answers: answers, intent: facet.seoIntent, level: level });
    }

    const budget = v.facets[0];
    const others = v.facets.slice(1);

    /* L2: un attributo solo */
    v.facets.forEach(f => {
      f.options.forEach(o => {
        if (!o.slug) return;
        const a = {}; a[f.id] = o.id;
        push(o.slug, o.seoTitle || (v.name + ' ' + o.label), a, f, 2);
      });
    });

    /* L3: budget x attributo */
    budget.options.forEach(bo => {
      if (!bo.slug || !bo.must) return;
      others.forEach(f => {
        f.options.forEach(o => {
          if (!o.slug || !o.seoTitle) return;
          const a = {}; a[budget.id] = bo.id; a[f.id] = o.id;
          push(bo.slug + '-' + o.slug, o.seoTitle + ' ' + bo.label.toLowerCase().replace('fino a', 'sotto i'), a, f, 3);
        });
      });
    });

    /* L4: budget x due attributi. Solo le coppie che restano popolate. */
    budget.options.forEach(bo => {
      if (!bo.slug || !bo.must) return;
      for (let i = 0; i < others.length; i++) {
        for (let j = i + 1; j < others.length; j++) {
          others[i].options.forEach(o1 => {
            if (!o1.slug || !o1.seoTitle) return;
            others[j].options.forEach(o2 => {
              if (!o2.slug || !o2.seoTitle) return;
              const a = {}; a[budget.id] = bo.id; a[others[i].id] = o1.id; a[others[j].id] = o2.id;
              pag(a);
              const r = evaluate(v, a).ranked;
              if (r.length < 2) return;                    // sotto 2 modelli la pagina è inutile
              /* La coda viene dallo slug, non dal seoTitle: il seoTitle ripete
                 il nome della categoria e produceva titoli come
                 "Migliori sedie ergonomiche ... sedie gaming ergonomiche". */
              const tail = deslug(o2.slug);
              push(bo.slug + '-' + o1.slug + '-' + o2.slug,
                o1.seoTitle + ' ' + tail + ' ' + bo.label.toLowerCase().replace('fino a', 'sotto i'),
                a, others[i], 4);
            });
          });
        }
      }
    });

    /* ---- DEDUPLICA: una pagina per ogni risposta DIVERSA ----
       Con 27 prodotti, generare tutte le combinazioni produceva 176 guide
       di cui il 95% mostrava gli stessi prodotti nello stesso ordine:
       contenuto quasi-duplicato che un motore di ricerca penalizza.
       Teniamo una sola pagina per ogni ordinamento distinto. A parità,
       vince il livello più basso, e fra due pagine dello stesso livello
       quella che parla di una CARATTERISTICA batte quella che parla solo
       di budget: "per animali" è una richiesta, "sotto 350 euro" un filtro. */
    const budgetSlugs = {};
    v.facets[0].options.forEach(o => { if (o.slug) budgetSlugs[o.slug] = true; });
    const gruppi = {};
    pages.forEach(pg => {
      const sig = evaluate(v, pg.answers).ranked.map(r => r.p.id).join('|');
      (gruppi[sig] = gruppi[sig] || []).push(pg);
    });
    const kept = [];
    Object.keys(gruppi).forEach(sig => {
      const g = gruppi[sig].slice().sort((a, b) =>
        (a.level - b.level) ||
        ((budgetSlugs[a.slug] ? 1 : 0) - (budgetSlugs[b.slug] ? 1 : 0)) ||
        (a.slug.length - b.slug.length));
      const win = g[0];
      win.absorbed = g.slice(1).map(x => x.slug);   // le richieste che questa pagina copre
      kept.push(win);
    });
    /* ordine stabile: per livello, poi per posizione originale */
    const ordine = {}; pages.forEach((pg, i) => { ordine[pg.slug] = i; });
    kept.sort((a, b) => (a.level - b.level) || (ordine[a.slug] - ordine[b.slug]));

    treeCache[v.id] = kept;
    return kept;
  }

  function seoPage(v, slug) {
    return seoPages(v).find(p => p.slug === slug) || null;
  }

  /* ============ RICERCA ============ */
  function search(q) {
    q = (q || '').toLowerCase().trim();
    if (q.length < 2) return [];
    const out = [];
    window.VERTICALS.forEach(v => {
      if ((v.name + ' ' + v.short).toLowerCase().indexOf(q) >= 0) out.push({ type: 'vertical', v: v, label: v.name });
      seoPages(v).forEach(pg => {
        if (pg.title.toLowerCase().indexOf(q) >= 0) out.push({ type: 'guide', v: v, pg: pg, label: pg.title });
      });
    });
    window.PRODUCTS.forEach(p => {
      if ((p.brand + ' ' + p.name).toLowerCase().indexOf(q) >= 0) out.push({ type: 'product', p: p, label: p.brand + ' ' + p.name });
    });
    return out.slice(0, 12);
  }

  /* ============ VETRINA ============
     Ordinamento della griglia. Il default tiene conto della stagione:
     a settembre le sedie da ufficio salgono, a marzo i trapani. */
  function shelf(filter, sort) {
    filter = filter || {};
    let list = window.PRODUCTS.filter(p => !p.unavailable);

    if (filter.dept && filter.dept !== 'all') {
      list = list.filter(p => vertical(p.v).dept === filter.dept);
    }
    if (filter.season) list = list.filter(p => seasonLevel(vertical(p.v)) === 2);
    if (filter.top) list = list.filter(p => p.quality >= 8.5);
    if (filter.cheap) list = list.filter(p => p.price <= 300);

    const key = {
      rilevanza: p => p.quality * 10 + seasonLevel(vertical(p.v)) * 6,
      prezzoasc: p => -p.price,
      prezzodesc: p => p.price,
      voto: p => p.quality
    }[sort || 'rilevanza'];

    list.sort((a, b) => key(b) - key(a) || a.price - b.price);
    return list;
  }

  /* ---- deslug: da slug a testo leggibile, con gli accenti rimessi ----
     Lo slug e' senza accenti per forza, perche' sta dentro un URL. Ma la coda
     dello slug finisce dentro il <title> delle guide a tre filtri, cioe' nella
     riga che Google stampa in SERP: uscivano titoli come "con piu testine" e
     "con sensore qualita aria", due errori di ortografia su decine di pagine.
     Qui le parole tornano accentate; lo slug e l'URL non cambiano. (08/12/26) */
  var ACC_SLUG = { piu: 'più', puo: 'può', perche: 'perché', gia: 'già', cosi: 'così',
    qualita: 'qualità', capacita: 'capacità', velocita: 'velocità', umidita: 'umidità',
    luminosita: 'luminosità', modalita: 'modalità', profondita: 'profondità',
    densita: 'densità', comodita: 'comodità', possibilita: 'possibilità',
    compatibilita: 'compatibilità', stabilita: 'stabilità', affidabilita: 'affidabilità',
    intensita: 'intensità', rigidita: 'rigidità', fluidita: 'fluidità', varieta: 'varietà',
    liberta: 'libertà', novita: 'novità', attivita: 'attività', priorita: 'priorità',
    quantita: 'quantità', difficolta: 'difficoltà', semplicita: 'semplicità',
    versatilita: 'versatilità', parita: 'parità', citta: 'città', meta: 'metà',
    perc: 'per cento', piu2: 'più' };
  /* 27/12/26: le sigle. Lo slug le scrive minuscole e la coda finiva cosi'
     nell'h1 e nel <title> di 45 guide: "hi res ldac", "con usb c", "full hd",
     "app wifi". Si correggono per frase intera, dalla piu' lunga. */
  var SIGLE_SLUG = [
    [/\bhi res ldac\b/g, 'Hi-Res con LDAC'], [/\bapp wifi\b/g, 'app e Wi-Fi'],
    [/\busb c\b/g, 'USB-C'], [/\bfull hd\b/g, 'Full HD'], [/\bqhd 2k\b/g, 'QHD 2K'],
    [/\bwifi\b/g, 'Wi-Fi'], [/\b4k\b/g, '4K'], [/\bqhd\b/g, 'QHD'], [/\bldac\b/g, 'LDAC'],
    [/\bmatassa 200m\b/g, 'matassa da 200 m'], [/\bset 12m\b/g, 'set da 12 m']
  ];
  function deslug(s) {
    var t = String(s || '').replace(/-/g, ' ').replace(/[a-z]+/g, function (w) { return ACC_SLUG[w] || w; });
    for (var i = 0; i < SIGLE_SLUG.length; i++) t = t.replace(SIGLE_SLUG[i][0], SIGLE_SLUG[i][1]);
    return t;
  }

  function depts() {
    const out = [];
    window.VERTICALS.forEach(v => { if (out.indexOf(v.dept) < 0) out.push(v.dept); });
    return out;
  }

  return {
    vertical: vertical, products: products, product: product,
    facet: facet, option: option,
    evaluate: evaluate, nextQuestion: nextQuestion, nextQuestionAlways: nextQuestionAlways,
    remainingUseful: remainingUseful,
    discriminatingPower: discriminatingPower, roles: roles,
    seoPages: seoPages, seoPage: seoPage, search: search,
    shelf: shelf, depts: depts, allProducts: allProducts,
    deslug: deslug,
    seasonLevel: seasonLevel, inSeason: inSeason, nowMonth: nowMonth,
    monthsToPeak: monthsToPeak, nextPeakName: nextPeakName, MESI: MESI, MESI_LUNGHI: MESI_LUNGHI,
    MAX_QUESTIONS: MAX_QUESTIONS
  };
})();
