/* ============================================================
   VETRINA - isole della pagina principale (PickForMe)
   ------------------------------------------------------------
   1. Ricerca categoria nella sidebar.
   2. Filtri generali (prezzo, marca) su tutte le file.
   3. CAROSELLI: lo scorrimento e' un'animazione CSS (@keyframes pfm-scroll
      in rightpick.css), non un ciclo JS che ricalcola la posizione ad ogni
      fotogramma. E' piu' robusto (parte anche se lo script e' in ritardo,
      non dipende da requestAnimationFrame che i browser rallentano nelle
      schede in secondo piano) e la pausa al passaggio del mouse e' pura CSS
      (.carousel:hover). Qui in JS: si duplicano le schede per il giro senza
      cuciture, si misura la larghezza per calcolare la durata, si aggiunge
      la pausa al TOCCO (mobile e desktop, non solo hover) e le frecce
      spostano avanti/indietro il tempo della stessa animazione (Web
      Animations API), senza sostituirla con un movimento manuale.
   4. Pagina Guide: filtro per categoria (mostra/nasconde le sezioni).
   ============================================================ */
(function () {
  /* FOTO PICCOLE (14/12/26). Le schede mostrano l'immagine in un riquadro di
     ~250-340px con object-fit:contain, che ingrandisce anche quando il file
     Amazon e' piu' piccolo del riquadro. Su stufe elettriche 10 foto su 14
     erano ingrandite, una da 94px a 253px: si vedeva. Amazon per quegli ASIN
     non ha un originale piu' grande, quindi non c'e' una foto migliore da
     chiedere: qui si smette di gonfiarle oltre 1,4x e si centrano nel
     riquadro, cosi' restano piccole ma nitide. */
  const CONTENITORI = '.pmedia,.winner-media,.pdp-media,.alt .m';
  function nonGonfiare(img) {
    if (!img.naturalWidth || img.dataset.pfmFit) return;
    const box = img.parentElement;
    if (!box) return;
    const largBox = box.clientWidth - 32;
    const max = Math.round(img.naturalWidth * 1.4);
    if (largBox > 0 && max < largBox) {
      img.style.maxWidth = max + 'px';
      img.style.maxHeight = Math.round(img.naturalHeight * 1.4) + 'px';
      img.style.placeSelf = 'center';
      img.style.margin = 'auto';
    }
    img.dataset.pfmFit = '1';
  }
  document.addEventListener('load', (e) => {
    const t = e.target;
    if (t && t.tagName === 'IMG' && t.closest && t.closest(CONTENITORI)) nonGonfiare(t);
  }, true);
  function passata() { document.querySelectorAll(CONTENITORI + ' > img').forEach(i => { if (i.complete) nonGonfiare(i); }); }
  if (document.readyState !== 'loading') passata(); else document.addEventListener('DOMContentLoaded', passata);
  addEventListener('load', passata);

  const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  /* --- menu hamburger (mobile): apre/chiude le voci del sito su tutte le pagine --- */
  (function () {
    const mnav = document.getElementById('mnav');
    const burger = document.querySelector('[data-navtoggle]');
    if (!mnav || !burger) return;
    document.addEventListener('click', e => {
      if (e.target.closest('[data-navtoggle]')) { const open = mnav.hidden; mnav.hidden = !open; burger.setAttribute('aria-expanded', String(open)); return; }
      if (!mnav.hidden && !e.target.closest('#mnav')) { mnav.hidden = true; burger.setAttribute('aria-expanded', 'false'); }
    });
  })();

  /* --- tracciamento clic sui link affiliati di brand (rete Awin, es. Imou):
     ogni clic su un deep-link awin1.com manda un evento GA4 "brand_click" con
     il prodotto (clickref) e la posizione (clickref2 = pdp/card/home...). Serve
     a confrontare la resa dei link brand rispetto ad Amazon. Delegato sul
     document, cosi' copre schede, griglie e home senza agganci per-elemento. --- */
  (function () {
    document.addEventListener('click', function (e) {
      const a = e.target.closest('a[href*="awin1.com"]');
      if (!a) return;
      try {
        const u = new URL(a.href);
        if (window.gtag) gtag('event', 'brand_click', {
          brand: 'imou',
          product_id: u.searchParams.get('clickref') || '',
          source: u.searchParams.get('clickref2') || '',
          location: location.pathname
        });
      } catch (x) { }
    }, true);
  })();

  /* --- filtri a fisarmonica su mobile: ogni sezione (.sblock) si apre/chiude
     col titolo, cosi' non allungano la pagina. Sopra i 900px restano aperti. --- */
  (function () {
    const mq = matchMedia('(max-width:900px)');
    const blocks = [].slice.call(document.querySelectorAll('.side .sblock'));
    if (!blocks.length) return;
    function apply() {
      blocks.forEach(b => {
        if (mq.matches) { b.classList.add('acc'); if (!b.classList.contains('acc-open')) b.classList.add('acc-closed'); }
        else { b.classList.remove('acc', 'acc-closed'); }
      });
    }
    apply();
    document.addEventListener('click', e => {
      const h = e.target.closest('.side .sblock.acc h3'); if (!h) return;
      const b = h.closest('.sblock'); b.classList.toggle('acc-closed'); b.classList.toggle('acc-open', !b.classList.contains('acc-closed'));
    });
    if (mq.addEventListener) mq.addEventListener('change', apply);
  })();

  /* --- ricerca categoria --- */
  const box = document.getElementById('catSearch'), out = document.getElementById('catSugg');
  const live = () => (window.VERTICALS || []).filter(v => !window.Engine || Engine.products(v.id).length > 0);
  if (box && out && window.VERTICALS) {
    box.addEventListener('input', () => {
      const t = norm(box.value.trim()); if (t.length < 2) { out.innerHTML = ''; return; }
      const hits = live().filter(v => norm(v.name + ' ' + v.singular + ' ' + (v.keywords || '')).indexOf(t) >= 0);
      out.innerHTML = hits.length ? hits.map(v => '<a href="/categoria/' + v.id + '/">' + v.name + '</a>').join('')
        : '<span class="miss">Questa categoria non è ancora presente. Copriamo: ' + live().map(v => v.name.toLowerCase()).join(', ') + '.</span>';
    });
  }

  /* --- ricerca categoria nella panoramica (mobile) + "mostra tutte" ---
     Su mobile la sidebar con la ricerca categoria e' nascosta e la griglia
     mostra solo le prime 8 categorie (meno scroll). Qui: un campo che filtra
     le tile per nome (con messaggio se non esiste) e un bottone per espanderle. */
  (function () {
    const grid = document.getElementById('ctiles');
    const inp = document.getElementById('catGridSearch');
    const miss = document.getElementById('catGridMiss');
    const more = document.getElementById('ctilesMore');
    if (!grid) return;
    const tiles = [].slice.call(grid.querySelectorAll('.ctile'));
    if (more) more.addEventListener('click', () => { grid.classList.add('expanded'); more.style.display = 'none'; });
    if (inp) inp.addEventListener('input', () => {
      const t = norm(inp.value.trim());
      if (!t) { grid.classList.remove('filtering'); tiles.forEach(c => { c.hidden = false; }); if (miss) miss.hidden = true; if (more && !grid.classList.contains('expanded')) more.style.display = ''; return; }
      grid.classList.add('filtering');
      if (more) more.style.display = 'none';
      let n = 0;
      tiles.forEach(c => { const ok = norm(c.getAttribute('data-cat') || '').indexOf(t) >= 0; c.hidden = !ok; if (ok) n++; });
      if (miss) { if (n) { miss.hidden = true; } else { miss.textContent = 'Questa categoria non è ancora presente. Copriamo: ' + tiles.map(c => { const b = c.querySelector('b'); return b ? b.textContent : ''; }).filter(Boolean).join(', ') + '.'; miss.hidden = false; } }
    });
  })();

  /* --- caroselli: scorrimento nativo, robusto ---
     La fila e' un contenitore che scorre in orizzontale (overflow-x). Le frecce
     scorrono davvero il contenitore (funzionano SEMPRE, anche con "riduci
     movimento" attivo). L'avanzamento automatico e' un timer che scorre di una
     scheda ogni ~3,2s e, arrivato in fondo, torna dolcemente all'inizio; si
     ferma appena tocchi, trascini o passi sopra la striscia, e riprende dopo un
     attimo. Con "riduci movimento" l'automatico resta spento ma frecce e
     trascinamento continuano a funzionare, cosi' il carosello non e' mai fermo
     per forza. Nessuna dipendenza da variabili CSS o animazioni. */
  const remeasure = [];
  function carousel(root) {
    const track = root.querySelector('.ctrack'); if (!track) return;
    if (!track.querySelector('.pcard')) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const step = () => { const c = track.querySelector('.pcard'); return c ? c.getBoundingClientRect().width + 16 : 240; };
    const nx = root.querySelector('.cnext'), pv = root.querySelector('.cprev');
    if (nx) nx.addEventListener('click', () => track.scrollBy({ left: step() * 1.2, behavior: 'smooth' }));
    if (pv) pv.addEventListener('click', () => track.scrollBy({ left: -step() * 1.2, behavior: 'smooth' }));

    /* RUOTA DEL MOUSE (14/12/26). Chrome, su un contenitore che scorre solo
       in orizzontale, converte la rotellina verticale in scorrimento laterale.
       Sulla home ci sono sette caroselli larghi ~2.700px: chi scorreva la
       pagina col puntatore al centro restava bloccato dentro il primo finche'
       non lo aveva percorso tutto. Qui la rotellina chiaramente verticale
       torna alla pagina, mentre il gesto laterale del trackpad continua a
       muovere la fila. */
    track.addEventListener('wheel', (e) => {
      if (e.ctrlKey) return;
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const unita = e.deltaMode === 1 ? 16 : (e.deltaMode === 2 ? window.innerHeight : 1);
      e.preventDefault();
      window.scrollBy(0, e.deltaY * unita);
    }, { passive: false });

    /* pausa: mouse sopra, dito/mouse premuto, o mentre si scorre a mano la fila.
       Vale sia da desktop che da mobile. */
    let paused = false, releaseTimer = null;
    const pause = () => { paused = true; clearTimeout(releaseTimer); };
    const resumeSoon = (ms) => { clearTimeout(releaseTimer); releaseTimer = setTimeout(() => { paused = false; }, ms || 1500); };
    root.addEventListener('mouseenter', pause);
    root.addEventListener('mouseleave', () => resumeSoon(300));
    root.addEventListener('pointerdown', pause);
    track.addEventListener('touchstart', pause, { passive: true });
    root.addEventListener('pointerup', () => resumeSoon());
    root.addEventListener('touchend', () => resumeSoon());
    track.addEventListener('scroll', () => { pause(); resumeSoon(); }, { passive: true });

    /* avanzamento automatico SEMPRE attivo (anche con "riduci movimento"):
       una scheda ogni 3s, si ferma appena l'utente interagisce (hover, dito,
       trascinamento, frecce) e riprende dopo un attimo. */
    {
      const timer = setInterval(() => {
        if (paused || document.visibilityState !== 'visible') return;
        const max = track.scrollWidth - track.clientWidth - 4;
        if (max <= 0) return;
        if (track.scrollLeft >= max) track.scrollTo({ left: 0, behavior: 'smooth' });
        else track.scrollBy({ left: step(), behavior: 'smooth' });
      }, 3000);
      root.__stop = () => clearInterval(timer);
    }
  }
  document.querySelectorAll('.carousel').forEach(carousel);

  /* --- filtri --- */
  const filt = document.getElementById('filters');
  if (filt) {
    const state = { price: null, brand: null };
    function apply() {
      let visible = 0;
      document.querySelectorAll('.pcard[data-price]').forEach(c => {
        const p = parseFloat(c.getAttribute('data-price')); const b = c.getAttribute('data-brand'); let ok = true;
        if (state.price) { const [lo, hi] = state.price.split('-').map(Number); ok = ok && p >= lo && (hi === 0 || p <= hi); }
        if (state.brand) ok = ok && b === state.brand;
        c.classList.toggle('hidden', !ok); if (ok) visible++;
      });
      document.querySelectorAll('[data-rail]').forEach(r => { r.classList.toggle('hidden', !r.querySelector('.pcard:not(.hidden)')); });
      filt.querySelectorAll('[data-f]').forEach(b => b.classList.toggle('on', state[b.getAttribute('data-f')] === b.getAttribute('data-v')));
      const n = document.getElementById('filtCount'); if (n) n.textContent = (state.price || state.brand) ? visible + ' prodotti corrispondono' : '';
      remeasure.forEach(m => m());
    }
    filt.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; const k = b.getAttribute('data-f'), v = b.getAttribute('data-v'); state[k] = state[k] === v ? null : v; apply(); });
  }

  /* --- filtro categorie nella pagina Guide --- */
  const gf = document.querySelector('[data-guidefilter]');
  if (gf) {
    gf.addEventListener('click', e => {
      const b = e.target.closest('button[data-cat]'); if (!b) return;
      const cat = b.getAttribute('data-cat');
      gf.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      document.querySelectorAll('.gsec[data-cat]').forEach(sec => {
        sec.hidden = !(cat === 'all' || sec.getAttribute('data-cat') === cat);
      });
    });
  }

  /* --- consenso cookie: le statistiche anonime (GA4) partono SOLO dopo l'accetto.
     Consent Mode e' gia' impostato su "denied" di default nell'head; qui aggiorniamo
     a "granted" se l'utente accetta. La scelta e' ricordata in localStorage. */
  try {
    const bar = document.getElementById('cookiebar');
    const grant = () => { try { if (typeof gtag === 'function') gtag('consent', 'update', { analytics_storage: 'granted' }); } catch (e) { } };
    const decide = (val) => { try { localStorage.setItem('pfm_consent', val); } catch (e) { } if (val === 'granted') grant(); if (bar) bar.hidden = true; };
    if (bar && !localStorage.getItem('pfm_consent')) {
      bar.hidden = false;
      const ok = document.getElementById('cookieOk');
      const no = document.getElementById('cookieNo');
      if (ok) ok.addEventListener('click', () => decide('granted'));
      if (no) no.addEventListener('click', () => decide('denied'));
    }
  } catch (e) { /* storage bloccato (es. navigazione privata): l'avviso resta nascosto */ }

  /* --- tracciamento clic verso Amazon per GA4. Ogni clic su un link amazon.it
     invia l'evento "amazon_click" (con l'ASIN se presente). gtag esiste solo se
     GA e' caricato, e il Consent Mode invia il dato solo dopo il consenso: se
     l'utente non ha accettato, l'evento non parte. E' il segnale pre-vendita. */
  document.addEventListener('click', function (e) {
    const a = e.target.closest ? e.target.closest('a[href*="amazon."]') : null;
    if (!a) return;
    try {
      if (typeof gtag !== 'function') return;
      const m = a.href.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})/) || a.href.match(/ASIN\.1=([A-Z0-9]{10})/);
      /* DA DOVE arriva il clic (19/12/26). Senza questo, un clic sull'alternativa
         economica e uno sulla prima scelta sono lo stesso evento, e la domanda
         che conta resta senza risposta: le alternative portano clic nuovi, o
         tolgono clic ai prodotti che rendono di piu'? Il valore sta su un
         contenitore marcato con data-pfm-pos in build.js, cosi' vale per ogni
         link dentro quel blocco e non c'e' da toccare i bottoni uno per uno.
         Chi non e' dentro nessun blocco marcato risulta 'altro'. */
      const box = a.closest ? a.closest('[data-pfm-pos]') : null;
      const pos = box ? (box.getAttribute('data-pfm-pos') || 'altro') : 'altro';
      gtag('event', 'amazon_click', { asin: m ? m[1] : '', link_url: a.href, page_path: location.pathname, placement: pos });
    } catch (err) { /* il clic prosegue comunque */ }
  }, true);

  /* --- ricerca prodotti (secondaria): per chi sa gia' cosa cerca. Cerca nel
     catalogo per nome/marca e mostra i risultati come link alle schede. Non
     sostituisce la ricerca guidata: e' un aiuto rapido. --- */
  (function () {
    const inp = document.getElementById('prodSearch'), out = document.getElementById('prodResults');
    if (!inp || !out || !window.PRODUCTS) return;
    const cat = window.VERTICALS ? Object.fromEntries(window.VERTICALS.map(v => [v.id, v.name])) : {};
    const items = window.PRODUCTS.filter(p => !p.unavailable).map(p => ({ id: p.id, t: norm(p.brand + ' ' + p.name), label: p.brand + ' ' + p.name, cat: cat[p.v] || '' }));
    inp.addEventListener('input', () => {
      const q = norm(inp.value.trim());
      if (q.length < 2) { out.hidden = true; out.innerHTML = ''; return; }
      const hits = items.filter(x => x.t.indexOf(q) >= 0).slice(0, 8);
      out.hidden = false;
      out.innerHTML = hits.length
        ? hits.map(x => '<a href="/prodotto/' + x.id + '/"><b>' + x.label + '</b><span>' + x.cat + '</span></a>').join('')
        : '<div class="qs-miss">Nessun prodotto con questo nome. Prova la ricerca guidata qui sopra: ti aiutiamo a scegliere.</div>';
    });
    document.addEventListener('click', e => { if (!e.target.closest('.quicksearch')) { out.hidden = true; } });
  })();

  /* --- lista "metti da parte" (carrello): l'utente accumula prodotti mentre
     sceglie e poi li apre tutti su Amazon in una volta (link col nostro tag).
     Stato in localStorage; niente dati sensibili, solo ASIN/nome/prezzo/foto. --- */
  (function () {
    const KEY = 'pfm_cart', TAG = 'pickforme26-21';
    /* NEL BROWSER SI SALVA SOLO L'ASIN (19/12/2026).
       Prima la lista conservava anche nome, prezzo e immagine presi dalla
       pagina in cui avevi premuto il +, e li rimostrava per sempre: chi
       aggiungeva un prodotto a 97,31 e tornava dopo un ribasso a 104,27 si
       ritrovava il vecchio numero nella sua lista, senza nessun modo di
       accorgersene. Succedeva anche ripremendo il +, perche' il codice vedeva
       l'ASIN gia' presente e si limitava ad aprire il pannello.
       Due problemi in uno: all'utente mostravamo un prezzo falso, e tenevamo
       contenuto Amazon parcheggiato nel browser a tempo indeterminato, mentre
       la licenza delle API ne limita la conservazione.
       Ora in localStorage c'e' soltanto l'identificativo, e nome, prezzo e
       immagine si rileggono a ogni apertura dalla pagina aperta in quel
       momento. Se il prodotto non e' in questa pagina si mostra solo il nome
       che il catalogo conosce, senza prezzo: meglio nessun numero che uno
       vecchio. */
    const get = () => {
      try {
        const grezzo = JSON.parse(localStorage.getItem(KEY) || '[]');
        /* le liste salvate prima di oggi hanno dentro anche prezzo e nome:
           si tiene solo l'asin e il resto si butta, senza far perdere la lista */
        const pulita = grezzo.map(x => (typeof x === 'string' ? { asin: x } : { asin: x && x.asin })).filter(x => x.asin);
        /* se la lista salvata conteneva ancora nome, prezzo o immagine, la si
           riscrive subito: non basta smettere di mostrarli, vanno tolti dal
           browser. Altrimenti restano li' finche' l'utente non tocca la lista,
           e magari non la tocca mai. */
        const daRipulire = grezzo.some(x => x && typeof x === 'object' && (x.name !== undefined || x.price !== undefined || x.img !== undefined));
        if (daRipulire) { try { localStorage.setItem(KEY, JSON.stringify(pulita)); } catch (e) { } }
        return pulita;
      } catch (e) { return []; }
    };
    const set = a => { try { localStorage.setItem(KEY, JSON.stringify(a.map(x => ({ asin: x.asin })))); } catch (e) { } };
    /* dati freschi: prima dalla pagina aperta adesso, poi dal catalogo */
    const datiDi = asin => {
      const el = document.querySelector('[data-asin="' + (window.CSS && CSS.escape ? CSS.escape(asin) : asin) + '"]');
      if (el) return { nome: el.getAttribute('data-name') || '', prezzo: el.getAttribute('data-price') || '', img: el.getAttribute('data-img') || '' };
      const p = (window.PRODUCTS || []).find(x => x.asin === asin);
      if (p) return { nome: ((p.brand || '') + ' ' + (p.name || '')).trim(), prezzo: '', img: p.img || '' };
      return { nome: '', prezzo: '', img: '' };
    };
    const amazonCartUrl = a => { if (!a.length) return '#'; let u = 'https://www.amazon.it/associates/addtocart?AssociateTag=' + TAG; a.forEach((it, i) => { u += '&ASIN.' + (i + 1) + '=' + encodeURIComponent(it.asin) + '&Quantity.' + (i + 1) + '=1'; }); return u; };

    const fab = document.createElement('button');
    fab.className = 'cartfab'; fab.type = 'button'; fab.hidden = true;
    fab.innerHTML = '<svg class="cartfab-i" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h2.2l2.2 12.2a1.5 1.5 0 0 0 1.5 1.2h8.9a1.5 1.5 0 0 0 1.5-1.2L21 7H5.3"/></svg><span class="cartfab-n">0</span>';
    const panel = document.createElement('div'); panel.className = 'cartpanel'; panel.hidden = true;
    document.body.appendChild(fab); document.body.appendChild(panel);

    const pulse = () => { fab.classList.add('pulse'); setTimeout(() => fab.classList.remove('pulse'), 600); };
    function render() {
      const a = get();
      fab.hidden = a.length === 0; fab.querySelector('.cartfab-n').textContent = a.length;
      if (a.length === 0) { panel.hidden = true; }
      panel.innerHTML = '<div class="cartpanel-h"><b>I tuoi prodotti</b><button data-cart-close type="button" aria-label="Chiudi">✕</button></div>' +
        (a.length ? '<div class="cartpanel-list">' + a.map(it => { const d = datiDi(it.asin); return '<div class="cart-item"><span class="cart-im">' + (d.img ? '<img src="' + d.img + '" alt="">' : '') + '</span><span class="cart-t">' + (d.nome || 'Prodotto') + (d.prezzo ? '<span class="cart-p">€' + Number(d.prezzo).toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</span>' : '') + '</span><button class="cart-x" data-cart-remove="' + it.asin + '" type="button" aria-label="Togli">✕</button></div>'; }).join('') + '</div>' +
          '<a class="cartpanel-go" href="' + amazonCartUrl(a) + '" target="_blank" rel="noopener nofollow sponsored">Apri i tuoi prodotti su Amazon</a>' +
          '<p class="cartpanel-note">Si aprono nel carrello Amazon. Confermi l\'acquisto direttamente lì.</p>' +
          '<button class="cartpanel-clear" data-cart-clear type="button">Svuota la lista</button>'
          : '<p class="cartpanel-empty">Metti da parte i prodotti che ti piacciono con il tasto +, poi aprili tutti insieme su Amazon.</p>');
    }
    function openPanel() { render(); panel.hidden = false; }

    document.addEventListener('click', e => {
      const add = e.target.closest('[data-cart]');
      if (add) {
        e.preventDefault();
        const el = add.closest('[data-asin]') || add;
        const asin = el.getAttribute('data-asin'); if (!asin) return;
        const a = get();
        if (a.some(x => x.asin === asin)) { openPanel(); return; }
        a.push({ asin: asin });   // solo l'identificativo: il resto si rilegge, vedi la nota su get()
        set(a); render(); pulse();
        return;
      }
      if (e.target.closest('[data-cart-open]')) { openPanel(); return; }
      if (e.target.closest('[data-resume-close]')) { const r = document.querySelector('.cartresume'); if (r) r.remove(); return; }
      if (e.target === fab || e.target.closest('.cartfab')) { openPanel(); return; }
      if (e.target.closest('[data-cart-close]')) { panel.hidden = true; return; }
      const rm = e.target.closest('[data-cart-remove]');
      if (rm) { set(get().filter(x => x.asin !== rm.getAttribute('data-cart-remove'))); render(); return; }
      if (e.target.closest('[data-cart-clear]')) { set([]); render(); return; }
    });
    render();

    /* --- ritorno sul sito con prodotti salvati: popup "Riprendi da dove hai
       lasciato" (una volta per sessione). La lista vive in localStorage, quindi
       persiste sullo stesso dispositivo/browser anche a sito chiuso e riaperto. */
    try {
      const a0 = get();
      if (a0.length && !sessionStorage.getItem('pfm_resume_seen')) {
        sessionStorage.setItem('pfm_resume_seen', '1');
        const rz = document.createElement('div'); rz.className = 'cartresume';
        rz.innerHTML = '<div class="cartresume-b"><b>Riprendi da dove hai lasciato</b><span>Hai ' + a0.length + (a0.length === 1 ? ' prodotto' : ' prodotti') + ' nella tua lista.</span></div><button class="cartresume-go" data-cart-open type="button">Vedi la lista</button><button class="cartresume-x" data-resume-close type="button" aria-label="Chiudi">✕</button>';
        document.body.appendChild(rz);
        setTimeout(() => { const r = document.querySelector('.cartresume'); if (r) r.remove(); }, 12000);
      }
    } catch (e) { }
  })();
})();
