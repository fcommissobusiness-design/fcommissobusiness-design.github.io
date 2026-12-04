/* ============================================================
   STELLE, RECENSIONI, CLASSIFICA BESTSELLER
   Letti dalle pagine amazon.it il 9 settembre 2026 (fetch diretto,
   nessun dato stimato). Dove un campo manca nella pagina resta null:
   bosch-psb-1800 e bialetti-gioia non mostrano la sezione Bestseller.
   Le stelle compaiono nel sito SOLO dove esiste questa riga.
   ============================================================ */
window.RATINGS = {
  'dreame-l10s-ultra': { rating: 4.4, reviews: 3512, bsr: 153, bsrCat: 'Casa e cucina', fetched: '2026-09-09' },
  'ecovacs-n20-pro': { rating: 4.2, reviews: 68, bsr: 451921, bsrCat: 'Casa e cucina', fetched: '2026-09-09' },
  'roborock-s8-maxv': { rating: 4.4, reviews: 1184, bsr: 153113, bsrCat: 'Casa e cucina', fetched: '2026-09-09' },
  'dreame-d10-plus': { rating: 4.3, reviews: 2077, bsr: 474, bsrCat: 'Casa e cucina', fetched: '2026-09-09' },
  'roborock-qrevo-s': { rating: 4.5, reviews: 419, bsr: 278380, bsrCat: 'Casa e cucina', fetched: '2026-09-09' },
  'sihoo-m18': { rating: 4.4, reviews: 15430, bsr: 6717, bsrCat: 'Casa e cucina', fetched: '2026-09-09' },
  'sihoo-doro-c300': { rating: 4.1, reviews: 1793, bsr: 17922, bsrCat: 'Casa e cucina', fetched: '2026-09-09' },
  'songmics-obn': { rating: 4.4, reviews: 7888, bsr: 320, bsrCat: 'Casa e cucina', fetched: '2026-09-09' },
  'diablo-v-basic': { rating: 3.9, reviews: 158, bsr: 97285, bsrCat: 'Casa e cucina', fetched: '2026-09-09' },
  'hbada-e3': { rating: 4.2, reviews: 1972, bsr: 13996, bsrCat: 'Casa e cucina', fetched: '2026-09-09' },
  'flexispot-bs11': { rating: 4.0, reviews: 1, bsr: 285571, bsrCat: 'Casa e cucina', fetched: '2026-09-09' },
  'marcapiuma-silver-22': { rating: 4.4, reviews: 13, bsr: 177565, bsrCat: 'Casa e cucina', fetched: '2026-09-09' },
  'baldiflex-zaffiro': { rating: 4.1, reviews: 1441, bsr: 19064, bsrCat: 'Casa e cucina', fetched: '2026-09-09' },
  'bosch-psb-1800': { rating: 4.5, reviews: 185, bsr: null, bsrCat: null, fetched: '2026-09-09' },
  'makita-dhp482z': { rating: 4.4, reviews: 4851, bsr: 6642, bsrCat: 'Fai da te', fetched: '2026-09-09' },
  'einhell-te-cd': { rating: 4.5, reviews: 435, bsr: 170864, bsrCat: 'Fai da te', fetched: '2026-09-09' },
  'bosch-gsb-18v-55': { rating: 4.5, reviews: 601, bsr: 54955, bsrCat: 'Fai da te', fetched: '2026-09-09' },
  'dewalt-dcd778': { rating: 4.4, reviews: 15, bsr: 596080, bsrCat: 'Fai da te', fetched: '2026-09-09' },
  'blackdecker-bdchd18': { rating: 4.2, reviews: 93, bsr: 7722, bsrCat: 'Fai da te', fetched: '2026-09-09' },
  'makita-hr2470': { rating: 4.8, reviews: 37, bsr: 107353, bsrCat: 'Fai da te', fetched: '2026-09-09' },
  'delonghi-dedica-ec685': { rating: 3.9, reviews: 11748, bsr: 273, bsrCat: 'Casa e cucina', fetched: '2026-09-09' },
  'nespresso-vertuo-pop': { rating: 3.9, reviews: 1836, bsr: 3351, bsrCat: 'Casa e cucina', fetched: '2026-09-09' },
  'delonghi-magnifica-s': { rating: 4.2, reviews: 49677, bsr: 1380, bsrCat: 'Casa e cucina', fetched: '2026-09-09' },
  'philips-3200-lattego': { rating: 4.0, reviews: 163, bsr: 790874, bsrCat: 'Casa e cucina', fetched: '2026-09-09' },
  'bialetti-gioia': { rating: 3.9, reviews: 618, bsr: null, bsrCat: null, fetched: '2026-09-09' },
  'gaggia-classic-evo': { rating: 4.1, reviews: 571, bsr: 27500, bsrCat: 'Casa e cucina', fetched: '2026-09-09' },
  'delonghi-rivelia': { rating: 4.3, reviews: 632, bsr: 5554, bsrCat: 'Casa e cucina', fetched: '2026-09-29' },
  'imou-aov-track-plus': { rating: 4.2, reviews: 60, bsr: null, bsrCat: null, fetched: '2026-10-19' },
  'imou-cell-3c': { rating: 3.7, reviews: 5, bsr: null, bsrCat: null, fetched: '2026-10-19' },
  'imou-cruiser-se-kit': { rating: 4.5, reviews: 205, bsr: null, bsrCat: null, fetched: '2026-10-19' },
  'imou-pet-pf1': { rating: 4.0, reviews: 5, bsr: null, bsrCat: null, fetched: '2026-10-19' },
  /* --- B2B ufficio-piccola-attivita: stelle/recensioni reali lette da amazon.it l'8 nov 2026
     (le righe rating/reviews nel blocco ASINS di catalog_meta.js erano inerte: applyCatalogMeta
     legge le stelle SOLO da qui, window.RATINGS). Valori dell'ASIN effettivamente linkato. --- */
  'brother-mfc-l2800dw': { rating: 4.5, reviews: 1102, bsr: null, bsrCat: null, fetched: '2026-11-08' },
  'canon-maxify-gx4050': { rating: 4.2, reviews: 305, bsr: null, bsrCat: null, fetched: '2026-11-08' },
  'apc-smart-ups-smt1500ic': { rating: 3.9, reviews: 51, bsr: null, bsrCat: null, fetched: '2026-11-08' },
  'synology-ds224plus': { rating: 4.6, reviews: 896, bsr: null, bsrCat: null, fetched: '2026-11-08' },
  'qnap-ts-464': { rating: 4.5, reviews: 240, bsr: null, bsrCat: null, fetched: '2026-11-08' },
  'brother-ads-1800w': { rating: 4.0, reviews: 190, bsr: null, bsrCat: null, fetched: '2026-11-08' },
  'fellowes-powershred-99ci': { rating: 4.4, reviews: 154, bsr: null, bsrCat: null, fetched: '2026-11-08' },
  'tplink-er605': { rating: 4.4, reviews: 7580, bsr: null, bsrCat: null, fetched: '2026-11-08' },
  'logitech-brio-500': { rating: 4.3, reviews: 1657, bsr: null, bsrCat: null, fetched: '2026-11-08' },
  'hp-officejet-pro-9120e': { rating: 4.0, reviews: 81, bsr: null, bsrCat: null, fetched: '2026-11-08' },
  'apc-back-ups-pro-br900gi': { rating: 4.0, reviews: 572, bsr: null, bsrCat: null, fetched: '2026-11-08' },
  'epson-workforce-ds-c330': { rating: 4.1, reviews: 283, bsr: null, bsrCat: null, fetched: '2026-11-08' },
  'bonsaii-c237-c': { rating: 4.7, reviews: 3288, bsr: null, bsrCat: null, fetched: '2026-11-08' },
  'ubiquiti-dream-router': { rating: 4.7, reviews: 173, bsr: null, bsrCat: null, fetched: '2026-11-08' }
};

/* --- STUFE ELETTRICHE --- stelle/recensioni lette da amazon.it il 2026-11-23 */
Object.assign(window.RATINGS, {
  'dreo-atom-one-silenzioso-1500': { rating: 4.6, reviews: 11535, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'pro-breeze-ceramica-1800-oscillante': { rating: 4.4, reviews: 15387, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'rowenta-instant-comfort-compact': { rating: 4.3, reviews: 12949, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'dreo-riscaldatore-telecomando-termostato': { rating: 4.4, reviews: 11993, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'taurus-new-gobi-2000': { rating: 4.2, reviews: 2919, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'olimpia-splendid-caldo-pop-a': { rating: 4, reviews: 2591, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'philips-torre-5000-2000': { rating: 4.5, reviews: 2487, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'imetec-compact-air-2000': { rating: 4.4, reviews: 2120, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'delonghi-capsule-hfx30': { rating: 4.4, reviews: 4586, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'midea-nty15-verticale': { rating: 4.4, reviews: 1725, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'amazon-basics-ceramica-1800': { rating: 4.5, reviews: 1541, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'dreo-stufa-torre-2000-silenziosa': { rating: 4.4, reviews: 1506, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'orbegozo-fhr-3050-3000': { rating: 4.2, reviews: 1316, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'stufetta-1000-bagno-ptc': { rating: 4.5, reviews: 1267, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'gaiatop-mini-500': { rating: 4.5, reviews: 1063, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'ardes-sound-ar4p03-1500': { rating: 4.4, reviews: 865, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'midea-ceramico-2000-scrivania': { rating: 4.4, reviews: 1725, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'delonghi-trrs0920-olio-9': { rating: 4.5, reviews: 5122, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'vonhaus-olio-2500-11': { rating: 4.3, reviews: 4150, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'orbegozo-cv2300-convettore': { rating: 4.2, reviews: 3023, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'pro-breeze-olio-2500-11': { rating: 4.2, reviews: 2427, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'imetec-rapid-comfort-convettore': { rating: 4.1, reviews: 1990, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'dreo-oh310-olio-smart': { rating: 4.3, reviews: 1031, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'rowenta-vectissimo-convettore-2400': { rating: 4, reviews: 1131, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'delonghi-nano-trns0808-olio': { rating: 4.5, reviews: 3688, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'blumfeldt-infrarossi-2000-terra': { rating: 4.2, reviews: 882, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'olimpia-splendid-solaria-alogena': { rating: 4.1, reviews: 879, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'ardes-tizzo-carbonio-oscillante': { rating: 4.1, reviews: 868, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'kesser-infrarossi-2000-terra': { rating: 4.3, reviews: 748, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'dreo-parete-2000-oscillante': { rating: 4.4, reviews: 3116, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'olimpia-splendid-caldo-up-t-parete': { rating: 4, reviews: 1338, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'delonghi-capsule-desk-360': { rating: 4.4, reviews: 1579, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'delonghi-hvy1020-young': { rating: 4.3, reviews: 2614, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
});

/* --- UMIDIFICATORI --- stelle/recensioni amazon.it 2026-11-23 */
Object.assign(window.RATINGS, {
  'dreo-smart-4l-camera': { rating: 4.4, reviews: 29484, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'levoit-neoclassic-450s': { rating: 4.5, reviews: 20690, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'levoit-lv600s-6l': { rating: 4.4, reviews: 6519, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'levoit-classic-3l-25h': { rating: 4.4, reviews: 6519, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'levoit-4-5l-45h-caldo-freddo': { rating: 4.4, reviews: 6519, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'clarston-2l-camera': { rating: 4.4, reviews: 2664, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'megawise-3-5l-nebbia-fredda': { rating: 4.3, reviews: 1482, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'megawise-1-5l-piccolo': { rating: 4.2, reviews: 5304, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'aroeve-6l-igrometro': { rating: 4.4, reviews: 399, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'homvana-4l-bambini': { rating: 4.4, reviews: 18790, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'homvana-3-6l-bambini': { rating: 4.4, reviews: 18790, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'dreo-3l-bambini-26db': { rating: 4.4, reviews: 7674, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'megawise-topfill-3-5l-kids': { rating: 4.3, reviews: 4001, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'babymoov-hygro-plus': { rating: 4.1, reviews: 2575, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'bear-5l-topfill-28db': { rating: 4.2, reviews: 5149, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'bear-6l-topfill': { rating: 4.2, reviews: 5149, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'dreo-6l-camera': { rating: 4.3, reviews: 3984, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'megawise-topfill-3-5l-fredda': { rating: 4.4, reviews: 1093, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'livatro-3l-vapore-caldo': { rating: 4.3, reviews: 2456, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'cecotec-breezecare-3500-warm': { rating: 3.9, reviews: 1349, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'miko-nebbia-fresca-calda': { rating: 4.2, reviews: 1347, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'ac-infinity-cloudforge-t3': { rating: 4.3, reviews: 2453, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'ac-infinity-cloudforge-t7': { rating: 4.3, reviews: 2453, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'vivosun-5l-piante': { rating: 4.2, reviews: 1724, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'vivosun-9l-piante': { rating: 4.2, reviews: 1724, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'philips-3000-45mq': { rating: 4.2, reviews: 2287, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'philips-hu4803-nanocloud': { rating: 4, reviews: 1657, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'maxcio-2-5l-smart': { rating: 4.2, reviews: 889, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'xiaomi-humidifier-2-lite': { rating: 4.1, reviews: 334, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'vankaa-5l-bambini-topfill': { rating: 4.2, reviews: 330, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'raydrop-3l-camera': { rating: 4.5, reviews: 194, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
  'chivalz-6l-topfill': { rating: 4.5, reviews: 185, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-23' },
});

/* Termocoperte - stelle/recensioni lette da amazon.it il 26/11/2026 (ricerca diretta) */
Object.assign(window.RATINGS, {
  'imetec-scaldasonno-adapto-singolo-cotone': { rating: 4.6, reviews: 6541, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-26' },
  'imetec-scaldasonno-adapto-matrimoniale-lana': { rating: 4.6, reviews: 4551, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-26' },
  'imetec-scaldasonno-adapto-maxi-195x165': { rating: 4.7, reviews: 2073, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-26' },
  'medisana-hu-665-coprimaterasso': { rating: 4.2, reviews: 24808, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-26' },
  'innoliving-inn-767-scaldaletto': { rating: 4.3, reviews: 3019, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-26' },
  'tlgreen-scaldaletto-matrimoniale-100w': { rating: 4.3, reviews: 1459, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-26' },
  'redkey-scaldaletto-matrimoniale-7-temp': { rating: 4.2, reviews: 1195, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-26' },
  'cecotec-thermalunder-doppio': { rating: 4.4, reviews: 180, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-26' },
  'imetec-caldoplaid-velvet-square': { rating: 4.5, reviews: 2599, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-26' },
  'imetec-caldoplaid-elegance-180x140': { rating: 4.6, reviews: 1542, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-26' },
  'beurer-termocoperta-waffle': { rating: 4.4, reviews: 141, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-26' },
  'coperta-riscaldante-matrimoniale-130x160': { rating: 4.4, reviews: 851, bsr: null, bsrCat: 'Casa e cucina', fetched: '2026-11-26' },
});

Object.assign(window.RATINGS, {
 "ecoflow-river-2": {
  "rating": 4.4,
  "reviews": 1404,
  "bsr": null,
  "bsrCat": "Fai da te",
  "fetched": "2026-11-30"
 },
 "ecoflow-river-2-max": {
  "rating": 4.4,
  "reviews": 115,
  "bsr": null,
  "bsrCat": "Fai da te",
  "fetched": "2026-11-30"
 },
 "ecoflow-river-2-pro": {
  "rating": 4.6,
  "reviews": 195,
  "bsr": null,
  "bsrCat": "Fai da te",
  "fetched": "2026-11-30"
 },
 "ecoflow-delta-3-classic": {
  "rating": 4.6,
  "reviews": 176,
  "bsr": null,
  "bsrCat": "Fai da te",
  "fetched": "2026-11-30"
 },
 "ecoflow-delta-3-plus": {
  "rating": 4.7,
  "reviews": 249,
  "bsr": null,
  "bsrCat": "Fai da te",
  "fetched": "2026-11-30"
 },
 "ecoflow-delta-3-max": {
  "rating": 4.4,
  "reviews": 39,
  "bsr": null,
  "bsrCat": "Fai da te",
  "fetched": "2026-11-30"
 },
 "jackery-explorer-240-v2": {
  "rating": 4.4,
  "reviews": 67,
  "bsr": null,
  "bsrCat": "Fai da te",
  "fetched": "2026-11-30"
 },
 "jackery-explorer-500-v2": {
  "rating": 4.3,
  "reviews": 58,
  "bsr": null,
  "bsrCat": "Fai da te",
  "fetched": "2026-11-30"
 },
 "jackery-explorer-1000-v2": {
  "rating": 4.7,
  "reviews": 421,
  "bsr": null,
  "bsrCat": "Fai da te",
  "fetched": "2026-11-30"
 },
 "bluetti-elite-10-mini": {
  "rating": 4.5,
  "reviews": 58,
  "bsr": null,
  "bsrCat": "Fai da te",
  "fetched": "2026-11-30"
 },
 "bluetti-elite-100-v2": {
  "rating": 4.6,
  "reviews": 430,
  "bsr": null,
  "bsrCat": "Fai da te",
  "fetched": "2026-11-30"
 },
 "bluetti-elite-200-v2": {
  "rating": 4.8,
  "reviews": 260,
  "bsr": null,
  "bsrCat": "Fai da te",
  "fetched": "2026-11-30"
 },
 "bluetti-elite-300": {
  "rating": 4.2,
  "reviews": 47,
  "bsr": null,
  "bsrCat": "Fai da te",
  "fetched": "2026-11-30"
 },
 "fossibot-f1800": {
  "rating": 4.4,
  "reviews": 253,
  "bsr": null,
  "bsrCat": "Fai da te",
  "fetched": "2026-11-30"
 },
 "fossibot-f2400": {
  "rating": 4.4,
  "reviews": 290,
  "bsr": null,
  "bsrCat": "Fai da te",
  "fetched": "2026-11-30"
 },
 "fossibot-f3000": {
  "rating": 4.4,
  "reviews": 83,
  "bsr": null,
  "bsrCat": "Fai da te",
  "fetched": "2026-11-30"
 },
 "aferiy-p010-512wh": {
  "rating": 4.6,
  "reviews": 179,
  "bsr": null,
  "bsrCat": "Fai da te",
  "fetched": "2026-11-30"
 },
 "aferiy-p180-1024wh": {
  "rating": 4.6,
  "reviews": 48,
  "bsr": null,
  "bsrCat": "Fai da te",
  "fetched": "2026-11-30"
 },
 "aferiy-800w-solare": {
  "rating": 4.6,
  "reviews": 179,
  "bsr": null,
  "bsrCat": "Fai da te",
  "fetched": "2026-11-30"
 },
 "allpowers-r600": {
  "rating": 4,
  "reviews": 72,
  "bsr": null,
  "bsrCat": "Fai da te",
  "fetched": "2026-11-30"
 },
 "vtoman-jump-100": {
  "rating": 4.6,
  "reviews": 19,
  "bsr": null,
  "bsrCat": "Fai da te",
  "fetched": "2026-11-30"
 },
 "vtoman-jump-2200": {
  "rating": 4.1,
  "reviews": 64,
  "bsr": null,
  "bsrCat": "Fai da te",
  "fetched": "2026-11-30"
 },
 "dyness-300w-256wh": {
  "rating": 4.4,
  "reviews": 97,
  "bsr": null,
  "bsrCat": "Fai da te",
  "fetched": "2026-11-30"
 },
 "allwei-300w-266wh": {
  "rating": 4.4,
  "reviews": 18,
  "bsr": null,
  "bsrCat": "Fai da te",
  "fetched": "2026-11-30"
 },
 "marbero-88wh": {
  "rating": 4,
  "reviews": 7719,
  "bsr": null,
  "bsrCat": "Fai da te",
  "fetched": "2026-11-30"
 },
 "technaxx-tx-205": {
  "rating": 4,
  "reviews": 177,
  "bsr": null,
  "bsrCat": "Fai da te",
  "fetched": "2026-11-30"
 },
 "jackery-explorer-1000-v2-solare": {
  "rating": 4.6,
  "reviews": 105,
  "bsr": null,
  "bsrCat": "Fai da te",
  "fetched": "2026-11-30"
 }
});
