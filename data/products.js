/* ============================================================
   DATABASE PRODOTTI (dati di esempio per il prototipo)
   ------------------------------------------------------------
   ATTENZIONE: prezzi e specifiche sono PLAUSIBILI MA NON VERIFICATI.
   Servono a dimostrare il funzionamento del motore, non a consigliare.
   In produzione ogni riga va compilata da scheda tecnica + test reali
   e versionata con data di ultima verifica (campo `checked`).
   ============================================================ */

window.PRODUCTS = [

  /* ---------- ROBOT ASPIRAPOLVERE ---------- */
  {
    id: 'roborock-q7-max', v: 'robot-aspirapolvere', brand: 'Roborock', name: 'Q7 Max',
    price: 299, quality: 8.4, checked: '2026-08-20',
    tagline: 'Il cavallo di battaglia sotto i 300 euro',
    attrs: { pa: 4200, battery: 180, mop: 'passive', dock: 'none', lidar: true, height: 9.6, bin: 470, carpetLift: true, petBrush: true },
    pros: ['Aspirazione da fascia superiore', 'Lidar preciso, mappe multipiano', 'Spazzola in gomma antigroviglio'],
    cons: ['Il lavaggio è un panno trascinato, non lava davvero', 'Niente stazione autosvuotante'],
    buyIf: "Hai 60-120 m², animali in casa e vuoi la migliore aspirazione sotto i 300 €.",
    avoidIf: 'Il tuo problema vero è lavare il pavimento, non aspirare.'
  },
  {
    id: 'dreame-l10s-ultra', v: 'robot-aspirapolvere', brand: 'Dreame', name: 'L10s Ultra',
    price: 549, quality: 9.0, checked: '2026-08-20',
    tagline: 'Stazione completa senza arrivare al prezzo top',
    attrs: { pa: 10000, battery: 210, mop: 'rotating', dock: 'full', lidar: true, height: 9.7, bin: 350, carpetLift: true, petBrush: true },
    pros: ['Doppio panno rotante che lava sul serio', 'Stazione: svuota, lava e asciuga i panni', 'Solleva i panni sui tappeti'],
    cons: ['La stazione è grande e va collegata vicino a una presa', 'Manutenzione periodica del serbatoio sporco'],
    buyIf: 'Vuoi il pacchetto completo aspira + lava + stazione senza spendere oltre 600 €.',
    avoidIf: 'Hai un monolocale o non hai spazio per una base ingombrante.'
  },
  {
    id: 'ecovacs-n20-pro', v: 'robot-aspirapolvere', brand: 'Ecovacs', name: 'Deebot N20 Pro',
    price: 269, quality: 7.9, checked: '2026-08-20',
    tagline: 'Entry level con stazione di svuotamento',
    attrs: { pa: 8000, battery: 300, mop: 'vibrating', dock: 'dust', lidar: true, height: 10.3, bin: 420, carpetLift: false, petBrush: true },
    pros: ['Potenza dichiarata molto alta per il prezzo', 'Stazione autosvuotante inclusa', 'App matura'],
    cons: ['Non solleva il panno sui tappeti', 'Corpo un po alto, passa male sotto i mobili bassi'],
    buyIf: 'Vuoi la stazione autosvuotante spendendo meno di 300 €.',
    avoidIf: 'Hai molti tappeti e useresti spesso la funzione lavaggio.'
  },
  {
    id: 'roborock-s8-maxv', v: 'robot-aspirapolvere', brand: 'Roborock', name: 'S8 MaxV Ultra',
    price: 1099, quality: 9.4, checked: '2026-08-20',
    tagline: 'Il riferimento assoluto, a un prezzo da riferimento assoluto',
    attrs: { pa: 10000, battery: 180, mop: 'rotating', dock: 'full', lidar: true, height: 9.85, bin: 270, carpetLift: true, petBrush: true },
    pros: ['Riconoscimento ostacoli il migliore della categoria', 'Braccetto laterale per bordi e angoli', 'Stazione con acqua calda e asciugatura'],
    cons: ['Costa quanto tre robot decenti', 'Contenitore polvere piccolo a bordo'],
    buyIf: 'Vuoi il massimo e il budget non è il vincolo principale.',
    avoidIf: 'Cerchi il miglior rapporto qualità/prezzo: qui paghi molto le ultime raffinatezze.'
  },
  {
    id: 'xiaomi-e10', v: 'robot-aspirapolvere', brand: 'Xiaomi', name: 'Robot Vacuum E10',
    price: 149, quality: 6.8, checked: '2026-08-20',
    tagline: 'Il minimo sindacale che funziona',
    attrs: { pa: 4000, battery: 130, mop: 'passive', dock: 'none', lidar: false, height: 8.1, bin: 400, carpetLift: false, petBrush: false },
    pros: ['Prezzo bassissimo', 'Molto basso, passa sotto i mobili', 'Aspirazione dignitosa'],
    cons: ['Navigazione a giroscopio: gira a caso rispetto al lidar', 'Spazzola a setole, i capelli si attorcigliano'],
    buyIf: 'Hai un appartamento piccolo e regolare e vuoi spendere il minimo.',
    avoidIf: 'Hai più stanze, animali o vuoi mappe e stanze virtuali.'
  },
  {
    id: 'roomba-combo-j7', v: 'robot-aspirapolvere', brand: 'iRobot', name: 'Roomba Combo j7+',
    price: 599, quality: 8.3, checked: '2026-08-20',
    tagline: 'Il più bravo a evitare i disastri',
    attrs: { pa: 3000, battery: 75, mop: 'passive', dock: 'dust', lidar: false, height: 8.7, bin: 400, carpetLift: true, petBrush: true },
    pros: ['Riconoscimento escrementi animali con garanzia iRobot', 'Panno che si solleva sul tetto sui tappeti', 'Doppia spazzola in gomma ottima sui peli'],
    cons: ['Autonomia bassa, 75 minuti', 'Navigazione a telecamera meno precisa del lidar'],
    buyIf: 'Hai un cane o un gatto e la tua paura numero uno è che il robot spalmi qualcosa.',
    avoidIf: 'Hai una casa grande: con 75 minuti di autonomia fa troppe ricariche.'
  },
  {
    id: 'dreame-d10-plus', v: 'robot-aspirapolvere', brand: 'Dreame', name: 'D10 Plus',
    price: 279, quality: 8.1, checked: '2026-08-20',
    tagline: 'Stazione autosvuotante al prezzo di un robot base',
    attrs: { pa: 6000, battery: 170, mop: 'vibrating', dock: 'dust', lidar: true, height: 9.7, bin: 570, carpetLift: false, petBrush: true },
    pros: ['Sacchetto da 2,5 L: lo tocchi una volta ogni due mesi', 'Lidar con mappatura multipiano', 'Autonomia lunga'],
    cons: ['Il modulo lavaggio è basilare', 'Base rumorosa durante lo svuotamento'],
    buyIf: 'Vuoi dimenticarti del robot per settimane senza spendere oltre 300 €.',
    avoidIf: 'Il lavaggio del pavimento è la funzione che ti interessa di più.'
  },
  {
    id: 'roborock-qrevo-s', v: 'robot-aspirapolvere', brand: 'Roborock', name: 'Qrevo S',
    price: 649, quality: 8.9, checked: '2026-08-20',
    tagline: 'Il compromesso intelligente della fascia alta',
    attrs: { pa: 7000, battery: 190, mop: 'rotating', dock: 'full', lidar: true, height: 9.65, bin: 270, carpetLift: true, petBrush: true },
    pros: ['Panni rotanti con sollevamento da 10 mm', 'Stazione con lavaggio panni ad acqua calda', 'Spazzola antigroviglio molto efficace'],
    cons: ['Riconoscimento ostacoli inferiore ai top di gamma', 'Prezzo che sconfina nel territorio premium'],
    buyIf: 'Vuoi il 90% del top di gamma a poco più della metà del prezzo.',
    avoidIf: 'Puoi stare sotto i 550 €: la differenza reale con la fascia inferiore è sottile.'
  },

  /* ---------- SEDIE ERGONOMICHE ---------- */
  {
    id: 'sihoo-m18', v: 'sedie-ergonomiche', brand: 'Sihoo', name: 'M18',
    price: 159, quality: 7.2, checked: '2026-08-20',
    tagline: "L'ergonomica vera più economica che consiglierei",
    attrs: { lumbar: 'adj', headrest: true, armrests: 2, maxWeight: 150, hMin: 160, hMax: 185, material: 'mesh', recline: 120, footrest: false },
    pros: ['Supporto lombare regolabile, raro a questo prezzo', 'Schienale in rete traspirante', 'Portata dichiarata 150 kg'],
    cons: ['Braccioli solo su e giù', 'Imbottitura seduta sottile dopo 6 ore'],
    buyIf: 'Passi 4-6 ore seduto e vuoi il salto di qualità dalla sedia da 60 €.',
    avoidIf: 'Stai seduto 8+ ore al giorno o sei sopra 1,85 m.'
  },
  {
    id: 'sihoo-doro-c300', v: 'sedie-ergonomiche', brand: 'Sihoo', name: 'Doro C300',
    price: 349, quality: 8.7, checked: '2026-08-20',
    tagline: 'Il miglior rapporto qualità/prezzo della categoria',
    attrs: { lumbar: 'dynamic', headrest: true, armrests: 3, maxWeight: 150, hMin: 160, hMax: 195, material: 'mesh', recline: 128, footrest: false },
    pros: ['Lombare dinamico che segue la schiena mentre ti reclini', 'Braccioli 3D morbidi', 'Costruzione solida, alluminio sulla base'],
    cons: ['Montaggio lungo, circa 40 minuti', 'Estetica ingombrante in un salotto'],
    buyIf: 'Lavori 8 ore al giorno da seduto e hai problemi lombari.',
    avoidIf: 'Ti serve una sedia occasionale: qui paghi ergonomia che non useresti.'
  },
  {
    id: 'songmics-obn', v: 'sedie-ergonomiche', brand: 'Songmics', name: 'OBN Basic',
    price: 129, quality: 6.6, checked: '2026-08-20',
    tagline: 'Sedia da scrivania onesta, non una vera ergonomica',
    attrs: { lumbar: 'fixed', headrest: false, armrests: 2, maxWeight: 120, hMin: 155, hMax: 180, material: 'fabric', recline: 110, footrest: false },
    pros: ['Prezzo contenuto', 'Montaggio semplice', 'Ingombro ridotto'],
    cons: ['Lombare fisso non regolabile', 'Niente poggiatesta', 'Portata 120 kg'],
    buyIf: 'Ti serve una sedia decente per poche ore al giorno.',
    avoidIf: 'Hai mal di schiena o stai seduto più di 4 ore.'
  },
  {
    id: 'hbada-e3', v: 'sedie-ergonomiche', brand: 'Hbada', name: 'E3 Pro',
    price: 249, quality: 8.0, checked: '2026-09-08',
    tagline: 'Regolabile in ogni punto, braccioli 6D',
    attrs: { lumbar: 'dynamic', headrest: true, armrests: 6, maxWeight: 130, hMin: 160, hMax: 188, material: 'mesh', recline: 135, footrest: false },
    pros: ['Supporto lombare dinamico a 3 zone', 'Braccioli 6D, i più regolabili del gruppo', 'Testiera 4D e reclinazione fino a 135°'],
    cons: ['Portata 130 kg', 'Rete della seduta rigida i primi giorni'],
    buyIf: 'Vuoi regolare ogni singola parte finché non trovi la posizione giusta.',
    avoidIf: 'Sei sopra i 110 kg o cerchi la massima solidità.'
  },
  {
    id: 'herman-miller-sayl', v: 'sedie-ergonomiche', brand: 'Herman Miller', name: 'Sayl',
    price: 799, quality: 9.1, checked: '2026-08-20',
    tagline: 'Qualità costruttiva di un altro pianeta',
    attrs: { lumbar: 'dynamic', headrest: false, armrests: 3, maxWeight: 160, hMin: 155, hMax: 195, material: 'mesh', recline: 125, footrest: false },
    pros: ['Garanzia 12 anni', 'Schienale elastomerico che si adatta senza regolazioni', 'Occupa poco spazio visivo'],
    cons: ['Nessun poggiatesta disponibile su questo modello', 'Prezzo fuori scala rispetto alla concorrenza'],
    buyIf: 'Vuoi comprare una sedia sola per i prossimi dieci anni.',
    avoidIf: 'Il poggiatesta è per te irrinunciabile.'
  },
  {
    id: 'diablo-v-basic', v: 'sedie-ergonomiche', brand: 'Diablo', name: 'V-Basic',
    price: 269, quality: 7.4, checked: '2026-08-20',
    tagline: 'Impostazione gaming, seduta avvolgente',
    attrs: { lumbar: 'adj', headrest: true, armrests: 3, maxWeight: 150, hMin: 165, hMax: 195, material: 'pu', recline: 160, footrest: false },
    pros: ['Si reclina fino a 160°, quasi a letto', 'Cuscini lombare e cervicale inclusi', 'Struttura robusta'],
    cons: ['Ecopelle: caldissima in estate', 'Ergonomia da lavoro inferiore a una mesh pari prezzo'],
    buyIf: 'Vuoi una postazione gaming e ti piace la seduta avvolgente.',
    avoidIf: 'Ci lavori 8 ore al giorno e sudi facilmente.'
  },
  {
    id: 'flexispot-bs11', v: 'sedie-ergonomiche', brand: 'Flexispot', name: 'ErgoX Pro',
    price: 399, quality: 8.5, checked: '2026-09-08',
    tagline: 'Costruita per le corporature importanti',
    attrs: { lumbar: 'adj', headrest: true, armrests: 7, maxWeight: 250, hMin: 165, hMax: 200, material: 'mesh', recline: 130, footrest: false },
    pros: ['Portata 250 kg, la più alta del gruppo', 'Altezza regolabile su 12 livelli, adatta oltre 1,90 m', 'Braccioli 7D, lombare 5D e poggiatesta 4D'],
    cons: ['Molto ingombrante', 'Sovradimensionata sotto 1,75 m'],
    buyIf: 'Sei alto oltre 1,85 m o sopra i 110 kg.',
    avoidIf: 'Hai una scrivania piccola o una corporatura media.'
  },

  /* ---------- MATERASSI ---------- */
  {
    id: 'emma-original', v: 'materassi', brand: 'Emma', name: 'Original',
    price: 349, quality: 8.6, checked: '2026-08-20',
    tagline: 'Il memory di riferimento in Italia',
    attrs: { type: 'memory', firmness: 6, cooling: 6, motion: 9, edge: 6, height: 25, maxKg: 110, trial: 100 },
    pros: ['Isolamento del movimento eccellente in coppia', 'Accoglienza equilibrata, adatta a quasi tutti', 'Prova lunga con reso'],
    cons: ['Trattiene un po di calore', 'Bordi cedevoli se ti siedi sul bordo'],
    buyIf: 'Dormi di fianco o in posizione mista e condividi il letto.',
    avoidIf: 'Sudi molto di notte o superi i 110 kg.'
  },
  {
    id: 'marcapiuma-silver-22', v: 'materassi', brand: 'Marcapiuma', name: 'Memory Silver H3 Taglie Forti',
    price: 279, quality: 8.0, checked: '2026-09-08',
    tagline: 'Memory italiano rigido, pensato per corporature importanti',
    attrs: { widthCm: 160, type: 'memory', firmness: 8, cooling: 5, motion: 8, edge: 7, height: 21, maxKg: 130, trial: 0 },
    pros: ['Portanza H3 rigida, tiene bene le corporature importanti', 'Dispositivo medico ortopedico certificato', 'Rivestimento sfoderabile e antiacaro'],
    cons: ['Nessun periodo di prova esteso', 'Il più caldo del gruppo'],
    buyIf: 'Dormi sulla schiena, pesi oltre 95 kg e vuoi un memory davvero sostenuto.',
    avoidIf: 'Dormi di fianco o sei leggero: lo troveresti troppo duro.'
  },
  {
    id: 'dormeo-memosan', v: 'materassi', brand: 'Dormeo', name: 'Memosan',
    price: 199, quality: 6.9, checked: '2026-08-20',
    tagline: 'Entry level, per stanze degli ospiti',
    attrs: { type: 'memory', firmness: 5, cooling: 4, motion: 7, edge: 4, height: 18, maxKg: 90, trial: 0 },
    pros: ['Prezzo basso', 'Leggero da maneggiare', 'Accoglienza morbida'],
    cons: ['18 cm di spessore sono pochi', 'Portata limitata', 'Bordi molto deboli'],
    buyIf: 'Ti serve un materasso per la camera degli ospiti o un uso saltuario.',
    avoidIf: 'È il materasso su cui dormirai ogni notte per anni.'
  },
  {
    id: 'emma-hybrid-premium', v: 'materassi', brand: 'Emma', name: 'Hybrid Premium',
    price: 649, quality: 9.0, checked: '2026-08-20',
    tagline: 'Molle insacchettate più memory, il compromesso migliore',
    attrs: { type: 'ibrido', firmness: 7, cooling: 8, motion: 8, edge: 9, height: 25, maxKg: 130, trial: 100 },
    pros: ['Molle insacchettate: sostegno e traspirazione', 'Bordi rinforzati, ci si siede senza affondare', 'Regge bene le corporature importanti'],
    cons: ['Prezzo alto', 'Pesante da girare da soli'],
    buyIf: 'Sei sopra i 95 kg, soffri il caldo o hai problemi di schiena.',
    avoidIf: 'Cerchi la sensazione avvolgente tipica del memory puro.'
  },
  {
    id: 'baldiflex-zaffiro', v: 'materassi', brand: 'Baldiflex', name: 'Emporio Duck Memory',
    price: 229, quality: 7.4, checked: '2026-09-08',
    tagline: 'Morbido ed economico, 25 cm di spessore',
    attrs: { widthCm: 160, type: 'memory', firmness: 4, cooling: 5, motion: 8, edge: 5, height: 25, maxKg: 100, trial: 30 },
    pros: ['Accoglienza morbida, buono per chi dorme di fianco', 'Prezzo aggressivo per 25 cm di spessore', 'Rivestimento Aloe Vera sfoderabile'],
    cons: ['Troppo morbido per chi dorme prono', 'Sostegno lombare limitato'],
    buyIf: 'Dormi di fianco, sei leggero e vuoi spendere poco.',
    avoidIf: 'Dormi a pancia in giù o pesi oltre 95 kg.'
  },
  {
    id: 'perdormire-cool-blue', v: 'materassi', brand: 'Perdormire', name: 'Cool Blue',
    price: 549, quality: 8.4, checked: '2026-08-20',
    tagline: 'Pensato per chi ha sempre caldo',
    attrs: { type: 'ibrido', firmness: 6, cooling: 9, motion: 8, edge: 7, height: 24, maxKg: 120, trial: 60 },
    pros: ['La migliore dissipazione del calore del gruppo', 'Rigidità media, adatta a più posizioni', 'Buon sostegno dei bordi'],
    cons: ['Costa più di un memory equivalente', 'Sensazione meno avvolgente'],
    buyIf: 'Ti svegli sudato e hai già scartato i memory per questo motivo.',
    avoidIf: 'Il caldo non è un tuo problema: pagheresti una funzione inutile.'
  },

  /* ---------- UTENSILI ELETTRICI ---------- */
  {
    id: 'bosch-psb-1800', v: 'utensili-elettrici', brand: 'Bosch', name: 'PSB 1800 LI-2',
    price: 89, quality: 7.1, checked: '2026-08-20',
    tagline: 'Il trapano di casa, con batteria inclusa',
    attrs: { torque: 38, volts: 18, percussion: true, sds: false, brushless: false, batteryIncl: true, weight: 1.4, eco: 'Bosch Home' },
    pros: ['Batteria e caricatore inclusi', 'Percussione per forare il muro', 'Leggero e maneggevole'],
    cons: ['Motore con spazzole, meno efficiente', 'Coppia bassa per lavori impegnativi'],
    buyIf: 'Ti serve un trapano per la casa e parti da zero.',
    avoidIf: 'Devi forare cemento armato o lavorarci tutti i giorni.'
  },
  {
    id: 'makita-dhp482z', v: 'utensili-elettrici', brand: 'Makita', name: 'DHP482Z',
    price: 129, quality: 8.5, checked: '2026-08-20',
    tagline: 'Solo corpo macchina, per chi ha già le batterie',
    attrs: { torque: 62, volts: 18, percussion: true, sds: false, brushless: false, batteryIncl: false, weight: 1.6, eco: 'Makita LXT' },
    pros: ['Coppia 62 Nm, molto sopra la media domestica', 'Affidabilità Makita', 'Ecosistema LXT enorme'],
    cons: ['Batteria e caricatore NON inclusi', 'Non brushless'],
    buyIf: 'Hai già batterie Makita LXT in casa.',
    avoidIf: 'È il tuo primo utensile: dovresti comprare tutto a parte.'
  },
  {
    id: 'einhell-te-cd', v: 'utensili-elettrici', brand: 'Einhell', name: 'TE-CD 18/2',
    price: 69, quality: 6.7, checked: '2026-08-20',
    tagline: 'Il più economico che vale la pena, ma è solo corpo',
    attrs: { torque: 44, volts: 18, percussion: true, sds: false, brushless: false, batteryIncl: false, weight: 1.3, eco: 'Einhell Power X' },
    pros: ['Prezzo minimo del gruppo', 'Molto leggero, 1,3 kg', 'Ecosistema Power X-Change ampio e economico'],
    cons: ['Versione Li-Solo: batteria e caricabatteria non inclusi', 'Qualità costruttiva sotto Bosch e Makita'],
    buyIf: 'Hai già una batteria Power X-Change e ti serve un secondo utensile.',
    avoidIf: 'Prevedi un uso regolare o lavori su materiali duri.'
  },
  {
    id: 'bosch-gsb-18v-55', v: 'utensili-elettrici', brand: 'Bosch Professional', name: 'GSB 18V-55',
    price: 179, quality: 8.8, checked: '2026-08-20',
    tagline: 'Brushless professionale in formato compatto',
    attrs: { torque: 55, volts: 18, percussion: true, sds: false, brushless: true, batteryIncl: false, weight: 1.0, eco: 'Bosch Professional' },
    pros: ['Motore brushless: più autonomia e durata', 'Solo 1 kg, entra ovunque', 'Linea Professional, non hobby'],
    cons: ['Venduto senza batteria', 'Batterie Professional più care'],
    buyIf: 'Ci lavori spesso, hai già batterie Bosch Professional e vuoi un utensile che duri anni.',
    avoidIf: 'Lo useresti tre volte all anno.'
  },
  {
    id: 'dewalt-dcd778', v: 'utensili-elettrici', brand: 'DeWalt', name: 'DCD778N',
    price: 159, quality: 8.4, checked: '2026-08-20',
    tagline: 'La coppia più alta del gruppo, solo corpo',
    attrs: { torque: 65, volts: 18, percussion: true, sds: false, brushless: true, batteryIncl: false, weight: 1.2, eco: 'DeWalt XR' },
    pros: ['Coppia 65 Nm, la più alta tra i trapani qui', 'Motore brushless della linea XR', 'Buon equilibrio tra potenza e peso'],
    cons: ['Sigla N: venduto senza batteria', 'Ecosistema meno diffuso in Italia'],
    buyIf: 'Vuoi la coppia più alta e hai già batterie DeWalt XR.',
    avoidIf: 'Hai già investito in un altro ecosistema di batterie.'
  },
  {
    id: 'blackdecker-bdchd18', v: 'utensili-elettrici', brand: 'Black+Decker', name: 'BDCHD18',
    price: 79, quality: 6.4, checked: '2026-08-20',
    tagline: 'Kit tuttofare da cassetto',
    attrs: { torque: 30, volts: 18, percussion: true, sds: false, brushless: false, batteryIncl: true, weight: 1.5, eco: 'Black+Decker 18V' },
    pros: ['Spesso venduto con set di punte e accessori', 'Prezzo basso', 'Semplice da usare'],
    cons: ['Coppia 30 Nm, la più bassa', 'Materiali plastici'],
    buyIf: 'Vuoi il minimo indispensabile in casa e non hai nulla.',
    avoidIf: 'Devi forare muri portanti o serrare viti lunghe nel legno.'
  },
  {
    id: 'makita-hr2470', v: 'utensili-elettrici', brand: 'Makita', name: 'HR2470',
    price: 189, quality: 8.9, checked: '2026-08-20',
    tagline: 'Tassellatore SDS: categoria diversa, non un trapano',
    attrs: { torque: 0, volts: 0, percussion: true, sds: true, brushless: false, batteryIncl: false, weight: 2.9, eco: 'Rete elettrica' },
    pros: ['SDS-Plus: fora il cemento armato senza fatica', 'Tre funzioni: foratura, percussione, scalpello', 'Costruzione indistruttibile'],
    cons: ['Pesante, 2,9 kg', 'A filo, serve la presa', 'Non è un avvitatore'],
    buyIf: 'Devi forare cemento armato o pietra, non cartongesso.',
    avoidIf: 'Ti serve avvitare: questo non è lo strumento giusto.'
  },

  /* ---------- MACCHINE DA CAFFÈ ---------- */
  {
    id: 'delonghi-dedica-ec685', v: 'macchine-caffe', brand: "De'Longhi", name: 'Dedica EC685',
    price: 179, quality: 8.0, checked: '2026-08-20',
    tagline: 'Manuale strettissima, per chi ha poco spazio',
    attrs: { type: 'manuale', grinder: false, milk: 'pannarello', tank: 1.1, costPerCup: 0.18, minutes: 3, width: 15 },
    pros: ['Larga solo 15 cm', 'Ottimo espresso con macinato buono', 'Riscaldamento rapido'],
    cons: ['Niente macinacaffè integrato', 'Il montalatte richiede pratica'],
    buyIf: 'Hai un piano cucina stretto e ti piace preparare il caffè a mano.',
    avoidIf: 'Vuoi premere un pulsante e avere il cappuccino pronto.'
  },
  {
    id: 'nespresso-vertuo-pop', v: 'macchine-caffe', brand: 'Nespresso', name: 'Vertuo Pop',
    price: 99, quality: 7.0, checked: '2026-08-20',
    tagline: 'Zero pensieri, costo per tazza alto',
    attrs: { type: 'capsule', grinder: false, milk: 'none', tank: 0.6, costPerCup: 0.55, minutes: 1, width: 14 },
    pros: ['Un pulsante e basta', 'Ingombro minimo', 'Prezzo di ingresso basso'],
    cons: ['0,55 € a tazza: il più caro nel lungo periodo', 'Capsule proprietarie, poca scelta'],
    buyIf: 'Bevi 1-2 caffè al giorno e vuoi zero manutenzione.',
    avoidIf: 'Bevete in tanti in casa: il costo capsule diventa insostenibile.'
  },
  {
    id: 'delonghi-magnifica-s', v: 'macchine-caffe', brand: "De'Longhi", name: 'Magnifica S ECAM',
    price: 329, quality: 8.6, checked: '2026-08-20',
    tagline: 'Automatica con macine, il passaggio ai chicchi',
    attrs: { type: 'automatica', grinder: true, milk: 'pannarello', tank: 1.8, costPerCup: 0.14, minutes: 1, width: 24 },
    pros: ['Macina in grani: 0,14 € a tazza', 'Serbatoio grande da 1,8 L', 'Affidabilità collaudata'],
    cons: ['Montalatte manuale con lancia', 'Manutenzione periodica del gruppo infusore'],
    buyIf: 'Bevete 3+ caffè al giorno e volete abbattere il costo per tazza.',
    avoidIf: 'Volete cappuccini automatici senza toccare nulla.'
  },
  {
    id: 'philips-3200-lattego', v: 'macchine-caffe', brand: 'Philips', name: '3200 LatteGo',
    price: 545.94, quality: 8.8, checked: '2026-09-29',
    tagline: 'Cappuccino automatico, pulizia in 15 secondi',
    attrs: { type: 'automatica', grinder: true, milk: 'auto', tank: 1.8, costPerCup: 0.14, minutes: 1, width: 25 },
    pros: ['Sistema LatteGo: due pezzi, niente tubicini', 'Cappuccino con un tasto', 'Macine in ceramica'],
    cons: ['Ingombro importante', 'Prezzo sopra la Magnifica per la sola parte latte'],
    buyIf: 'In casa bevete cappuccini regolarmente e nessuno vuole montare il latte a mano.',
    avoidIf: 'Bevete solo espresso: paghereste il gruppo latte per niente.'
  },
  {
    id: 'bialetti-gioia', v: 'macchine-caffe', brand: 'Bialetti', name: 'Gioia',
    price: 69, quality: 6.2, checked: '2026-08-20',
    tagline: 'Capsule economiche, macchina essenziale',
    attrs: { type: 'capsule', grinder: false, milk: 'none', tank: 0.5, costPerCup: 0.25, minutes: 1, width: 13 },
    pros: ['La più economica', 'Capsule Bialetti sotto i 0,25 €', 'Minuscola'],
    cons: ['Costruzione plasticosa', 'Serbatoio da 0,5 L da riempire spesso'],
    buyIf: 'Vuoi il caffè in capsule spendendo il minimo possibile.',
    avoidIf: 'Cerchi un espresso di livello o bevi molti caffè.'
  },
  {
    id: 'gaggia-classic-evo', v: 'macchine-caffe', brand: 'Gaggia', name: 'Classic Evo Pro',
    price: 469, quality: 9.0, checked: '2026-08-20',
    tagline: 'Per chi vuole imparare a fare espresso sul serio',
    attrs: { type: 'manuale', grinder: false, milk: 'pannarello', tank: 2.1, costPerCup: 0.14, minutes: 5, width: 24 },
    pros: ['Gruppo E61 commerciale, caldaia in ottone', 'Modificabile e riparabile per anni', 'Portafiltro professionale da 58 mm'],
    cons: ['Serve un macinacaffè a parte, altri 150-250 €', 'Curva di apprendimento ripida'],
    buyIf: "L'espresso è un hobby e ti va di dedicargli tempo.",
    avoidIf: 'Vuoi il caffè pronto in 30 secondi senza pensarci.'
  },
  {
    id: 'delonghi-rivelia', v: 'macchine-caffe', brand: "De'Longhi", name: 'Rivelia',
    price: 551.06, quality: 9.1, checked: '2026-09-29',
    tagline: 'Rivelia: automatica a chicchi con due contenitori intercambiabili',
    attrs: { type: 'automatica', grinder: true, milk: 'auto', tank: 1.4, costPerCup: 0.14, minutes: 1, width: 24 },
    pros: ['Rivelia macina i chicchi al momento, con due contenitori intercambiabili (es. normale e decaffeinato)', 'Display touch a colori e profili utente', 'Caraffa latte automatica lavabile in lavastoviglie'],
    cons: ['Prezzo alto', 'Serbatoio acqua da 1,4 L, più piccolo della Magnifica', 'Non usa capsule: funziona solo con caffè in grani'],
    buyIf: "Volete il massimo dell'automatico e più tipi di caffè in casa.",
    avoidIf: 'Ti basta il cappuccino automatico: la Philips 3200 LatteGo lo fa, con meno ricette e senza il secondo contenitore di chicchi.'
  },

  /* ---------- SICUREZZA CASA SMART (brand Imou) ----------
     Catalogo partner: link primario via Awin (store.imou.com), link
     secondario Amazon.it dove disponibile. Prodotti selezionati fra i 55
     dello shop ufficiale Imou IT, bilanciati per budget e scenario d'uso. */
  {
    id: 'imou-aov-dual', v: 'sicurezza-casa-smart', brand: 'Imou', name: 'AOV Dual 3K',
    asin: 'B0H8PLP5PN', rating: 4.3, reviews: 128,
    img: '/assets/imou/aov-dual.jpg',
    price: 149.99, quality: 8.6, checked: '2026-10-11',
    tagline: 'Doppia lente e SIM 4G: la copri anche se internet casa cade',
    attrs: { wifi: true, tipo: 'camera_esterno', posizione: 'esterno', quattroG: true, batteria: true, solare: true, lenti: 2, mp: '5+5', zoom: 'no', notte: 'colore', storage: 'cloud+local', width: 11 },
    pros: ['Due obiettivi affiancati che coprono un angolo largo senza zone cieche', 'SIM 4G integrata: continua a funzionare anche se il router di casa va giù', 'Si può alimentare con pannello solare opzionale, zero cavi'],
    cons: ['Serve una SIM 4G aggiuntiva per sfruttare la ridondanza (costo a parte)', "Non supporta ONVIF: non la integri in un NVR di terze parti"],
    buyIf: "Vuoi sorvegliare un ingresso o un giardino senza dipendere solo dal Wi-Fi di casa.",
    avoidIf: "Hai già Wi-Fi stabile fin lì: paghi il 4G che non useresti mai.",
    imouUrl: 'https://store.imou.com/it-it/products/aov-dual'
  },
  {
    id: 'imou-aov-air', v: 'sicurezza-casa-smart', brand: 'Imou', name: 'AOV Air 5MP',
    unavailable: 'In attesa di arrivo su Amazon Italia: oggi si trova solo via shop ufficiale Imou.',
    img: '/assets/imou/aov-air.jpg',
    price: 46.99, quality: 7.8, checked: '2026-10-11',
    tagline: 'La 4G più economica del catalogo Imou',
    attrs: { tipo: 'camera_esterno', posizione: 'esterno', quattroG: true, batteria: true, solare: true, lenti: 1, mp: '5', zoom: 'no', notte: 'colore', storage: 'cloud+local', width: 11 },
    pros: ['Meno di 50 euro con 4G integrato: raro trovarlo a questo prezzo', 'Si attacca con pannello solare opzionale, zero cavi', 'Visione notturna a colori (non solo bianco e nero)'],
    cons: ["Risoluzione 5MP singola: ampio quello che inquadra una lente sola, non tutto l'angolo", "Non supporta ONVIF né NVR terzi"],
    buyIf: "Vuoi mettere una telecamera dove non c'è né Wi-Fi né corrente, spendendo poco.",
    avoidIf: "Devi coprire un'area ampia: una singola lente non basta.",
    imouUrl: 'https://store.imou.com/it-it/products/aov-air-5mp-3k'
  },
  {
    id: 'imou-aov-pt', v: 'sicurezza-casa-smart', brand: 'Imou', name: 'AOV PT 3K',
    unavailable: 'In attesa di arrivo su Amazon Italia: oggi si trova solo via shop ufficiale Imou.',
    img: '/assets/imou/aov-pt.jpg',
    price: 119.99, quality: 8.3, checked: '2026-10-11',
    tagline: 'Si gira da sola per seguire chi passa',
    attrs: { tipo: 'camera_esterno', posizione: 'esterno', quattroG: true, batteria: true, solare: true, lenti: 1, mp: '5', zoom: 'si', notte: 'colore', storage: 'cloud+local', pt: true, width: 12 },
    pros: ['Motorizzata: si ruota da sola per inseguire persone e veicoli in movimento', 'Zoom digitale per avvicinare chi è lontano senza perdere la scena', '4G e Wi-Fi dual band, va dove vuoi tu'],
    cons: ['Fare la panoramica consuma più batteria', 'Il meccanismo è una parte in più che può guastarsi nel tempo'],
    buyIf: "Vuoi inseguire chi entra nel cortile invece di coprirlo con due telecamere fisse.",
    avoidIf: "Ti basta sorvegliare un punto preciso (porta d'ingresso, box auto): una fissa costa meno.",
    imouUrl: 'https://store.imou.com/it-it/products/aov-it'
  },
  {
    id: 'imou-aov-track-plus', v: 'sicurezza-casa-smart', brand: 'Imou', name: 'AOV Track Plus',
    img: '/assets/imou/aov-track-plus.jpg',
    price: 89.99, quality: 8.1, checked: '2026-10-11',
    tagline: 'Due lenti e tracking automatico sotto i 90 euro',
    attrs: { wifi: true, tipo: 'camera_esterno', posizione: 'esterno', quattroG: false, batteria: true, solare: true, lenti: 2, mp: '6', zoom: 'si', notte: 'colore', storage: 'cloud+local', width: 11 },
    pros: ['Doppia lente con tracking automatico: segue chi si muove nell\'inquadratura', 'Pannello solare opzionale: una volta montata la dimentichi', 'Rapporto qualità-prezzo molto buono per il doppio sensore'],
    cons: ['Solo Wi-Fi, niente SIM 4G: serve copertura dove la metti', 'Compatibile con app Imou, non con sistemi terzi (ONVIF assente)'],
    buyIf: "Vuoi il tracking automatico con Wi-Fi casa e un budget sotto i 100 euro.",
    avoidIf: "Il Wi-Fi non arriva fin lì: ti serve una AOV Dual con il 4G.",
    imouUrl: 'https://store.imou.com/it-it/products/aov-track-plus-6mp-8mp'
  },
  {
    id: 'imou-cell-3c', v: 'sicurezza-casa-smart', brand: 'Imou', name: 'Cell 3C',
    img: '/assets/imou/cell-3c.jpg',
    price: 39.99, quality: 7.5, checked: '2026-10-11',
    tagline: 'Wireless al 100%: niente cavi, niente presa, niente foro nel muro',
    attrs: { tipo: 'camera_universale', posizione: 'universale', quattroG: false, batteria: true, solare: false, lenti: 1, mp: '5', zoom: 'no', notte: 'colore', storage: 'cloud+local', width: 7 },
    pros: ["Davvero senza cavi: funziona solo a batteria, la ricarichi quando serve", 'Piccola e leggera, si piazza praticamente ovunque', 'Prezzo entry level: ne compri due senza spendere 100 euro'],
    cons: ['Batteria va ricaricata ogni 2-4 mesi a seconda di quanto viene attivata', 'Niente pannello solare in questo modello'],
    buyIf: "Vuoi mettere una telecamera in un posto senza prese, per poco tempo o come dissuasore.",
    avoidIf: "Ti serve registrazione continua: la batteria non regge.",
    imouUrl: 'https://store.imou.com/it-it/products/cell-3c-100-wireless-3mp-2k'
  },
  {
    id: 'imou-cruiser-se-kit', v: 'sicurezza-casa-smart', brand: 'Imou', name: 'Cruiser SE+ Kit (2 pz)',
    img: '/assets/imou/cruiser-se-kit.jpg',
    price: 105.99, quality: 7.9, checked: '2026-10-11',
    tagline: 'Due telecamere in un colpo per coprire casa',
    attrs: { wifi: true, tipo: 'camera_esterno', posizione: 'esterno', quattroG: false, batteria: false, solare: false, lenti: 1, mp: '5', zoom: 'no', notte: 'colore', storage: 'cloud+local', width: 10, kitPz: 2 },
    pros: ['Due telecamere nella stessa confezione a circa 50 euro l\'una', 'Visione notturna a colori con faretto incorporato', 'Resistenti a pioggia e sole prolungato'],
    cons: ['Alimentazione a filo: serve una presa vicino a ciascuna', 'Niente batteria né 4G: solo cablate su Wi-Fi casa'],
    buyIf: "Devi coprire due punti della casa (davanti + retro) con il minimo esborso.",
    avoidIf: "Non hai presa di corrente a portata: queste vanno collegate.",
    imouUrl: 'https://store.imou.com/it-it/products/2pcs-cruiser-se-4mp-kit'
  },
  {
    id: 'imou-bullet-3', v: 'sicurezza-casa-smart', brand: 'Imou', name: 'Bullet 3',
    asin: 'B08BY1C655', rating: 4.3, reviews: 2800,
    img: '/assets/imou/bullet-3.jpg',
    price: 54.99, quality: 7.6, checked: '2026-10-11',
    tagline: 'Il classico bullet esterno di Imou, bene su Amazon da anni',
    attrs: { wifi: true, tipo: 'camera_esterno', posizione: 'esterno', quattroG: false, batteria: false, solare: false, lenti: 1, mp: '5', zoom: 'no', notte: 'colore', storage: 'cloud+local', width: 8 },
    pros: ['Modello storico Imou con quasi tremila recensioni Amazon', 'Impermeabile IP67: pioggia e polvere non la fermano', 'Notte a colori con faretto incorporato, non il solito bianco e nero sgranato'],
    cons: ['Serve corrente a filo (nessuna versione a batteria)', "Angolo di visione singolo: se vuoi coprire 180° ne servono due"],
    buyIf: "Vuoi una bullet esterna solida di un brand noto senza spendere oltre 60 euro.",
    avoidIf: "Hai bisogno di 4G o batteria: cerca nella serie AOV.",
    imouUrl: 'https://store.imou.com/it-it/products/imou-bullet-2c-outdoor-wifi-surveillance-security-smart-camera-waterproof'
  },
  {
    id: 'imou-bulb-cam', v: 'sicurezza-casa-smart', brand: 'Imou', name: 'Bulb Cam',
    unavailable: 'In attesa di arrivo su Amazon Italia: oggi si trova solo via shop ufficiale Imou.',
    img: '/assets/imou/bulb-cam.jpg',
    price: 39.99, quality: 7.4, checked: '2026-10-11',
    tagline: 'Telecamera dentro una lampadina a vite',
    attrs: { tipo: 'camera_interno', posizione: 'interno', quattroG: false, batteria: false, solare: false, lenti: 1, mp: '5', zoom: 'no', notte: 'colore', storage: 'cloud+local', width: 7 },
    pros: ["Si avvita in un portalampada normale (E26/E27): zero montaggio, zero cavi aggiuntivi", "Fa anche luce: a tutti gli effetti è una lampadina smart con dentro una camera", 'Si nasconde a vista: nessuno capisce che è una telecamera'],
    cons: ["Il posizionamento dipende dalla lampada: se la lampada punta in alto, la camera guarda in alto", "Angolo di visione limitato dall'orientamento della lampada"],
    buyIf: "Vuoi una telecamera invisibile in un ingresso o corridoio dove c'è già una lampada.",
    avoidIf: "La lampada è in un punto scomodo per inquadrare quello che vuoi vedere.",
    imouUrl: 'https://store.imou.com/it-it/products/bulb-cam'
  },
  {
    id: 'imou-pet-pf1', v: 'sicurezza-casa-smart', brand: 'Imou', name: 'Pet PF1',
    img: '/assets/imou/pet-pf1.jpg',
    price: 99.99, quality: 7.7, checked: '2026-10-11',
    tagline: 'Dispenser cibo per gatti con telecamera 360°',
    attrs: { wifi: true, tipo: 'dispenser_animali', posizione: 'interno', quattroG: false, batteria: false, solare: false, lenti: 1, mp: '4', zoom: 'no', notte: 'colore', storage: 'cloud', width: 20, serbatoio: '4L' },
    pros: ['Due funzioni in uno: distribuisce il cibo e ti fa guardare il gatto quando sei fuori', 'Serbatoio da 4 litri: 2-3 settimane di autonomia per un gatto medio', 'Vista 360° della stanza, non solo la ciotola'],
    cons: ["Solo per crocchette (non cibo umido)", "Funziona solo con corrente a filo"],
    buyIf: "Lavori fuori casa e vuoi controllare che il gatto mangi e stia bene.",
    avoidIf: "Hai cani grandi o più animali che litigano al cibo: non è pensato per quello.",
    imouUrl: 'https://store.imou.com/it-it/products/distributore-intelligente-per-animali-pf1'
  },
  {
    id: 'imou-cruiser-dual-kit', v: 'sicurezza-casa-smart', brand: 'Imou', name: 'Cruiser Dual Kit (2 pz)',
    unavailable: 'In attesa di arrivo su Amazon Italia: oggi si trova solo via shop ufficiale Imou.',
    img: '/assets/imou/cruiser-dual-kit.jpg',
    price: 151.99, quality: 8.4, checked: '2026-10-11',
    tagline: 'Due telecamere doppia-lente per coprire tutta la casa',
    attrs: { tipo: 'camera_esterno', posizione: 'esterno', quattroG: false, batteria: false, solare: false, lenti: 2, mp: '5+3', zoom: 'si', notte: 'colore', storage: 'cloud+local', width: 11, kitPz: 2 },
    pros: ['Due telecamere a doppia lente: campo visivo largo e dettaglio sui soggetti vicini', 'Il kit da due costa meno di comprarle separate', 'Visione notturna a colori con faretti'],
    cons: ['Vanno alimentate a filo (serve corrente a entrambe le postazioni)', "Niente SIM 4G: dove non c'è Wi-Fi non funzionano"],
    buyIf: "Vuoi la copertura ampia della doppia lente su due punti di casa.",
    avoidIf: "Ti serve mobilità o batteria: queste restano fisse e cablate.",
    imouUrl: 'https://store.imou.com/it-it/products/kit-duale-cruiser-2-pezzi-5mp-3mp-3mp-3mp'
  },

  /* ============================ UFFICIO PICCOLA ATTIVITA' (B2B seed) ============================
     Prodotti selezionati per piccole PMI, partite IVA e home office.
     ASIN non ancora popolati: l'agente giornaliero (crescita-quotidiana) li aggancia
     a Amazon via PA-API nella prossima run, poi aggiorna anche img/price/rating. */

  { id: 'brother-mfc-l2800dw', v: 'ufficio-piccola-attivita', brand: 'Brother', name: 'MFC-L2800DW',
    price: 229.00, quality: 8.3, checked: '2026-10-13',
    tagline: 'Multifunzione laser bianco e nero che dura anni senza farti pensare',
    attrs: { tipo: 'stampante', tecnologia: 'laser', colore: false, duplex: true, adf: true, wifi: true, workload: 'medium' },
    pros: ['Toner da 3000 pagine di serie: cost-per-page basso sul lungo', 'ADF per scansioni multipagina senza stare dietro al vetro', 'Driver stabile per Mac e Windows, zero sorprese ad ogni aggiornamento'],
    cons: ['Solo bianco e nero: se ti serve stampare brochure a colori, guarda altrove', 'Rumore in stampa non pensato per open space silenzioso'],
    buyIf: 'Stampi fatture, contratti, documenti in b/n ogni giorno e vuoi dimenticarti del toner per mesi.',
    avoidIf: 'Ti serve il colore o stampi meno di 50 pagine al mese: una inkjet costa meno.' },

  { id: 'hp-officejet-pro-9120e', v: 'ufficio-piccola-attivita', brand: 'HP', name: 'OfficeJet Pro 9120e',
    price: 189.00, quality: 7.9, checked: '2026-10-13',
    tagline: 'Multifunzione a colori per chi stampa poco ma vuole qualità\' buona',
    attrs: { tipo: 'stampante', tecnologia: 'inkjet', colore: true, duplex: true, adf: true, wifi: true, workload: 'light' },
    pros: ['Stampa a colori senza passare al laser costoso', 'Instant Ink opzionale: cartucce consegnate quando servono', 'Scanner fronte-retro automatico'],
    cons: ['Cost-per-page a colori più\' alto del laser se stampi tanto', 'Richiede connessione cloud HP per sfruttare tutto'],
    buyIf: 'Stampi occasionalmente foto, grafici, documenti a colori per clienti.',
    avoidIf: 'Stampi 500 pagine al mese: il laser ti conviene subito.' },

  { id: 'canon-maxify-gx4050', v: 'ufficio-piccola-attivita', brand: 'Canon', name: 'MAXIFY GX4050',
    price: 429.00, quality: 8.4, checked: '2026-10-13',
    tagline: 'Multifunzione a serbatoio: paghi di più\' oggi, risparmi tanto in inchiostro',
    attrs: { tipo: 'stampante', tecnologia: 'ink-tank', colore: true, duplex: true, adf: true, wifi: true, workload: 'heavy' },
    pros: ['Serbatoi d\'inchiostro ricaricabili: migliaia di pagine prima di ricomprare', 'Costo per pagina tra i più\' bassi sul mercato', 'ADF e fronte-retro inclusi'],
    cons: ['Investimento iniziale alto rispetto alle cartucce classiche', 'Ingombra più\' di una multifunzione standard'],
    buyIf: 'Ufficio piccolo che stampa quotidianamente e vuole smettere di spendere in cartucce.',
    avoidIf: 'Stampi raramente: non ammortizzi l\'investimento iniziale.' },

  { id: 'apc-back-ups-pro-br900gi', v: 'ufficio-piccola-attivita', brand: 'APC', name: 'Back-UPS Pro BR900GI',
    price: 189.00, quality: 8.5, checked: '2026-10-13',
    tagline: 'Gruppo di continuita\' per postazione singola o NAS piccolo',
    attrs: { tipo: 'ups', vaWatt: '900VA/540W', autonomia: '15min', uscite: 6, workload: 'light' },
    pros: ['Marchio di riferimento mondiale per UPS, assistenza seria', 'Protezione contro sbalzi e fulmini, non solo blackout', 'Software di spegnimento automatico incluso'],
    cons: ['540W reali: non alimenta un rack con più\' server', 'Batteria da sostituire ogni 3-5 anni (costo a parte)'],
    buyIf: 'Hai un NAS, un desktop critico o un modem/router che non devono mai spegnersi.',
    avoidIf: 'Devi proteggere un rack con 3+ server: ti serve un UPS da 1500VA minimo.' },

  { id: 'apc-smart-ups-smt1500ic', v: 'ufficio-piccola-attivita', brand: 'APC', name: 'Smart-UPS SMT1500IC',
    price: 679.00, quality: 9.0, checked: '2026-10-13',
    tagline: 'UPS line-interactive per piccolo server room o rack ufficio',
    attrs: { tipo: 'ups', vaWatt: '1500VA/1000W', autonomia: '20min', uscite: 8, workload: 'heavy', managed: true },
    pros: ['Line-interactive con AVR: regola la tensione senza passare in batteria', 'Scheda di rete opzionale per monitoraggio remoto', 'Compatibile VMware/Hyper-V per shutdown pulito'],
    cons: ['Fascia prezzo medio-alta', 'Ventola rumorosa sotto carico: non in sala riunioni'],
    buyIf: 'Hai server, switch e NAS in un piccolo rack e serve shutdown automatico su tutta la fila.',
    avoidIf: 'Serve solo per un PC: paghi funzioni che non useresti.' },

  { id: 'synology-ds224plus', v: 'ufficio-piccola-attivita', brand: 'Synology', name: 'DiskStation DS224+',
    price: 319.00, quality: 9.1, checked: '2026-10-13',
    tagline: 'NAS 2 bay che si installa in un pomeriggio e serve 5-15 persone',
    attrs: { tipo: 'nas', bays: 2, ram: '2GB', workload: 'medium' },
    pros: ['DSM e\' il sistema operativo NAS più\' maturo in commercio', 'App ufficiali per backup Mac/PC, hosting documenti, VPN, Docker', 'Supporto software 5+ anni dal lancio modello'],
    cons: ['CPU Intel Celeron: va bene fino a 10-15 utenti, non per editing video pesante', 'Dischi da comprare separati (metti RAID 1 per sicurezza)'],
    buyIf: 'Vuoi un server file condiviso in ufficio senza assumere un sistemista.',
    avoidIf: 'Ti serve storage per studio video 4K multi-utente: punta a modelli più\' potenti.' },

  { id: 'qnap-ts-464', v: 'ufficio-piccola-attivita', brand: 'QNAP', name: 'TS-464',
    price: 579.00, quality: 8.6, checked: '2026-10-13',
    tagline: 'NAS 4 bay con porte 2.5GbE: per uffici che devono crescere',
    attrs: { tipo: 'nas', bays: 4, ram: '4GB', workload: 'heavy', mgE: '2.5' },
    pros: ['Due porte 2.5GbE: velocità\' di rete dove conta', 'Slot NVMe per cache SSD, utile sotto carico', 'Virtualizzazione container e VM supportata'],
    cons: ['QTS meno user-friendly di DSM Synology all\'inizio', 'Serve switch 2.5GbE per sfruttare la banda'],
    buyIf: 'Vuoi 4 dischi in RAID e banda vera per 10+ utenti.',
    avoidIf: 'Non hai mai gestito un NAS: Synology e\' più\' semplice.' },

  { id: 'brother-ads-1800w', v: 'ufficio-piccola-attivita', brand: 'Brother', name: 'ADS-1800W',
    price: 289.00, quality: 8.7, checked: '2026-10-13',
    tagline: 'Scanner documenti compatto Wi-Fi: digitalizza 1000 pagine in un\'ora',
    attrs: { tipo: 'scanner', duplex: true, adf: 20, wifi: true, speed: '30ppm' },
    pros: ['ADF da 20 fogli con fronte-retro automatico', 'Scansione diretta a cloud/email senza PC', 'Driver OCR incluso: PDF ricercabili dal primo giorno'],
    cons: ['Non scansiona libri rilegati o foto fragili (solo fogli sciolti)', 'Pulizia rulli richiesta ogni 1000 pagine'],
    buyIf: 'Vuoi archiviare contratti, fatture, documenti cliente in digitale senza stampante multifunzione dedicata.',
    avoidIf: 'Scansioni solo 10 pagine al mese: lo scanner della multifunzione basta.' },

  { id: 'epson-workforce-ds-c330', v: 'ufficio-piccola-attivita', brand: 'Epson', name: 'WorkForce DS-C330',
    price: 349.00, quality: 8.4, checked: '2026-10-13',
    tagline: 'Scanner documenti A4 compatto per uffici con tanta carta',
    attrs: { tipo: 'scanner', duplex: true, adf: 20, wifi: true, speed: '35ppm' },
    pros: ['35 pagine al minuto fronte-retro: più\' veloce del Brother equivalente', 'Rilevamento automatico pagine doppie prelevate', 'Software Document Capture Pro incluso'],
    cons: ['Software Epson a volte lento al primo avvio', 'Alimentatore esterno ingombra sulla scrivania'],
    buyIf: 'Studio commercialista, legale o consulenza con alti volumi di scansione quotidiana.',
    avoidIf: 'Scansioni occasionali: il Brother ADS-1800W costa meno a parità\' di qualità\'.' },

  { id: 'fellowes-powershred-99ci', v: 'ufficio-piccola-attivita', brand: 'Fellowes', name: 'Powershred 99Ci',
    price: 379.00, quality: 8.6, checked: '2026-10-13',
    tagline: 'Distruggidocumenti micro-cut GDPR compliant per studi professionali',
    attrs: { tipo: 'shredder', livello: 'P-4', foglio: 18, cestino: 34, workload: 'medium' },
    pros: ['Taglio micro-cut livello P-4: compliant GDPR per dati sensibili', '18 fogli per passata, cestino 34 litri', 'SilentShred: tacitamente adatto a stanza condivisa'],
    cons: ['Investimento alto per singola scrivania', 'Micro-cut genera cestino pieno in fretta'],
    buyIf: 'Tratti dati sensibili (studio medico, legale, risorse umane) e devi distruggere documenti ogni giorno.',
    avoidIf: 'Distruggi 10 fogli a settimana: un modello cross-cut da 50 euro basta.' },

  { id: 'bonsaii-c237-c', v: 'ufficio-piccola-attivita', brand: 'Bonsaii', name: 'C237-C',
    price: 169.00, quality: 7.8, checked: '2026-10-13',
    tagline: 'Distruggidocumenti cross-cut per piccolo ufficio o home office',
    attrs: { tipo: 'shredder', livello: 'P-4', foglio: 14, cestino: 23, workload: 'light' },
    pros: ['Cross-cut P-4 a un terzo del prezzo dei top di gamma', '60 minuti di runtime continuo', 'Taglia graffette e carte di credito'],
    cons: ['Meccanica meno robusta dei Fellowes nel lungo periodo', 'Rumoroso durante l\'uso'],
    buyIf: 'Partita IVA o home office con volumi medi di documenti da distruggere.',
    avoidIf: 'Studio con 10+ persone che distruggono quotidianamente: va in crisi.' },

  { id: 'ubiquiti-dream-router', v: 'ufficio-piccola-attivita', brand: 'Ubiquiti', name: 'UniFi Dream Router',
    price: 229.00, quality: 8.9, checked: '2026-10-13',
    tagline: 'Router aziendale di ingresso: scala quando l\'ufficio cresce',
    attrs: { tipo: 'router', wifi: 'WiFi 6', ethernet: 4, workload: 'medium', managed: true },
    pros: ['Interfaccia UniFi: aggiungi access point e switch senza cambiare sistema', 'VPN WireGuard e Teleport integrate (smart working sicuro)', 'Statistiche di rete serie, non da router consumer'],
    cons: ['Prima configurazione richiede 1-2 ore di studio', 'Firmware da aggiornare manualmente ogni tanto'],
    buyIf: 'Ufficio che vuole gestione centralizzata di Wi-Fi e sicurezza, senza passare al listino business IT.',
    avoidIf: 'Vuoi plug and play: prendi un router consumer top di gamma e basta.' },

  { id: 'tplink-er605', v: 'ufficio-piccola-attivita', brand: 'TP-Link', name: 'Omada ER605',
    price: 59.00, quality: 7.9, checked: '2026-10-13',
    tagline: 'Router aziendale economico con VPN e load balancing',
    attrs: { tipo: 'router', wifi: 'nessuno', ethernet: 5, workload: 'medium', managed: true },
    pros: ['Supporta due connessioni WAN in load balancing o failover', 'VPN OpenVPN, IPsec, PPTP integrata', 'Prezzo imbattibile per le funzioni offerte'],
    cons: ['Non ha Wi-Fi: serve access point separato', 'Interfaccia Omada meno curata di UniFi'],
    buyIf: 'Hai due connessioni Internet (fibra + 4G backup) e vuoi fallback automatico.',
    avoidIf: 'Hai una sola connessione e serve Wi-Fi integrato: non e\' il prodotto giusto.' },

  { id: 'logitech-brio-500', v: 'ufficio-piccola-attivita', brand: 'Logitech', name: 'Brio 500',
    price: 149.00, quality: 8.7, checked: '2026-10-13',
    tagline: 'Webcam 1080p per videochiamate di lavoro che fai sul serio',
    attrs: { tipo: 'webcam', risoluzione: '1080p', autofocus: true, mic: true, workload: 'medium' },
    pros: ['Autofocus veloce e inquadratura automatica centrata sul viso', 'Microfoni dual con riduzione rumore', 'Montaggio sopra il monitor stabile anche con monitor sottili'],
    cons: ['1080p (non 4K): a questo prezzo ci sono alternative 4K', 'Richiede app Logi Options+ per sfruttare tutto'],
    buyIf: 'Fai videochiamate quotidiane con clienti e vuoi apparire bene senza studiare illuminazione.',
    avoidIf: 'Fai streaming professionale su YouTube/Twitch: punta a webcam 4K dedicate.' },

  { id: 'jabra-evolve2-65', v: 'ufficio-piccola-attivita', brand: 'Jabra', name: 'Evolve2 65',
    price: 249.00, quality: 8.9, checked: '2026-10-13',
    tagline: 'Cuffie wireless professionali: 37 ore di autonomia, microfono asta',
    attrs: { tipo: 'headset', wireless: true, autonomia: 37, mic: 'boom', anc: false, workload: 'heavy' },
    pros: ['Microfono a asta pieghevole: la voce arriva pulita come al telefono fisso', '37 ore di autonomia reale: una ricarica a settimana', 'Certificate per Microsoft Teams, Zoom, Google Meet'],
    cons: ['No noise cancelling attivo (c\'e\' su Evolve2 75 più\' caro)', 'Design professionale, non piacciono a chi vuole cuffie neutre'],
    buyIf: 'Fai 3+ ore di call al giorno e vuoi che il cliente dall\'altra parte senta ogni parola.',
    avoidIf: 'Usi le cuffie soprattutto per musica: suono bilanciato per voce, non per basso.' }
];

/* ---------- STUFE ELETTRICHE (aggiunte 2026-11-23, dati reali amazon.it) ---------- */
window.PRODUCTS.push(
  {
    id: 'dreo-atom-one-silenzioso-1500', v: 'stufe-elettriche', brand: 'Dreo', name: 'Termoventilatore Silenzioso 1500W (34 dB)',
    price: 50, quality: 9, checked: '2026-11-23',
    tagline: '34 dB dichiarati: il termoventilatore che puoi tenere acceso di notte',
    attrs: { power: 1500, heat: 'ventilato', noise: 34, thermostat: true, ecoMode: true, timer: true, remote: false, oscillation: false, tipOver: true, overheat: true, bagno: false, wallMount: false },
    pros: ['34 dB dichiarati: è la differenza fra tenerlo acceso in camera e doverlo spegnere per dormire', 'Termostato digitale che corregge in continuo: niente sbalzi caldo-freddo durante la notte', 'Timer e modalità eco per non scaldare a vuoto fino al mattino'],
    cons: ['1500 W bastano fino a una ventina di metri quadri, non per una zona giorno aperta', 'È comunque aria in movimento: l\'ambiente si asciuga un po\' più che con un radiatore'],
    buyIf: 'Lo vuoi in camera o nello studio e il rumore è la cosa che ti ha fatto scartare gli altri.',
    avoidIf: 'Devi scaldare una taverna o un ambiente grande: lì servono più watt o la convezione.'
  },
  {
    id: 'pro-breeze-ceramica-1800-oscillante', v: 'stufe-elettriche', brand: 'Pro Breeze', name: 'Stufetta Ceramica 1800W Oscillante',
    price: 45, quality: 8.6, checked: '2026-11-23',
    tagline: 'Oscilla e distribuisce il caldo nella stanza, invece di puntarlo addosso',
    attrs: { power: 1800, heat: 'ventilato', noise: null, thermostat: false, ecoMode: true, timer: false, remote: false, oscillation: true, tipOver: false, overheat: false, bagno: true, wallMount: false },
    pros: ['Oscillazione: il caldo arriva in tutta la stanza, non solo a chi gli sta davanti', 'Ceramica: pochi minuti e l\'ambiente cambia, senza l\'attesa di un radiatore', 'Dichiarata adatta al bagno, dove un termoventilatore lavora poco e subito'],
    cons: ['1800 W coprono una stanza media: in una zona giorno aperta non ce la fa', 'Il soffio della ventola si sente: di notte in camera può dare fastidio'],
    buyIf: 'Vuoi caldo immediato e ben distribuito nella stanza che stai usando, non in tutta la casa.',
    avoidIf: 'Ti serve il silenzio per dormire, o devi scaldare un ambiente grande.'
  },
  {
    id: 'rowenta-instant-comfort-compact', v: 'stufe-elettriche', brand: 'Rowenta', name: 'Instant Comfort Compact',
    price: 41, quality: 8.2, checked: '2026-11-23',
    tagline: 'Compatto ed essenziale: scalda appena lo accendi',
    attrs: { power: null, heat: 'ventilato', noise: null, thermostat: false, ecoMode: false, timer: false, remote: false, oscillation: false, tipOver: false, overheat: false, bagno: false, wallMount: false },
    pros: ['Si prende con una mano e si sposta da una stanza all\'altra senza pensarci', 'Caldo percepibile pochi secondi dopo l\'accensione', 'Due livelli per dosare caldo e consumo nelle giornate meno fredde'],
    cons: ['Nessun termostato e nessun timer: la gestione è tutta manuale', 'Potenza massima non dichiarata in scheda: per una stanza grande va verificata'],
    buyIf: 'Ti serve caldo subito in bagno o in un angolo di casa, e niente più di questo.',
    avoidIf: 'Vuoi impostare una temperatura e lasciarlo lavorare da solo.'
  },
  {
    id: 'dreo-riscaldatore-telecomando-termostato', v: 'stufe-elettriche', brand: 'Dreo', name: 'Riscaldatore con Telecomando e Termostato',
    price: 110, quality: 8.5, checked: '2026-11-23',
    tagline: 'Si governa dal divano: telecomando, termostato, tre modalità',
    attrs: { power: null, heat: 'ventilato', noise: null, thermostat: true, ecoMode: false, timer: false, remote: true, oscillation: false, tipOver: true, overheat: true, bagno: false, wallMount: false },
    pros: ['Termostato vero: imposti i gradi e li mantiene, senza i picchi di una stufetta che va a strappi', 'Telecomando: la temperatura si cambia da dove sei seduto', 'Si spegne se lo ribalti o se si surriscalda: conta con bambini e animali in giro'],
    cons: ['Costa più di una stufetta base, e il comodo del telecomando è la differenza che paghi', 'Aria calda: in un ambiente aperto o molto grande non basta'],
    buyIf: 'Vuoi impostare la temperatura una volta e dimenticartene, senza alzarti.',
    avoidIf: 'Lo accenderai due sere all\'anno: qui il sovrapprezzo non rientra.'
  },
  {
    id: 'taurus-new-gobi-2000', v: 'stufe-elettriche', brand: 'Taurus', name: 'New Gobi 2000W',
    price: 24, quality: 7.6, checked: '2026-11-23',
    tagline: "Due potenze, un termostato e nient'altro: la spesa minima che funziona",
    attrs: { power: 2000, heat: 'ventilato', noise: null, thermostat: true, ecoMode: false, timer: false, remote: false, oscillation: false, tipOver: false, overheat: true, bagno: false, wallMount: false },
    pros: ["Duemila watt con due potenze e termostato in un corpo minuscolo", "Scalda un bagno piccolo in pochi minuti", "Protezione contro il surriscaldamento", "Maniglia per spostarlo fra le stanze"],
    cons: ["La ventola non spinge lontano: il caldo resta davanti all'apparecchio", "Costruzione essenziale, niente timer né telecomando", "Meglio collegarlo a una presa a muro dedicata e in buone condizioni"],
    buyIf: "Ti serve calore immediato in un bagno o in una stanza piccola, spendendo il minimo indispensabile.",
    avoidIf: "Vuoi comandi digitali, timer, silenziosità, o devi scaldare un ambiente medio o grande."},
  {
    id: 'olimpia-splendid-caldo-pop-a', v: 'stufe-elettriche', brand: 'Olimpia Splendid', name: 'Caldo Pop A 2000W',
    price: 18, quality: 7.4, checked: '2026-11-23',
    tagline: "Un chilo, duemila watt, due impostazioni: la stufetta di scorta",
    attrs: { power: 2000, heat: 'ventilato', noise: null, thermostat: false, ecoMode: false, timer: false, remote: false, oscillation: false, tipOver: false, overheat: false, bagno: false, wallMount: false },
    pros: ["Pesa un chilo: lo sposti da una stanza all'altra senza fatica","Due impostazioni di calore e duemila watt per scaldare in fretta un ambiente piccolo","Comandi manuali, niente da configurare: si accende e funziona","Marchio italiano con una lunga esperienza nel settore del clima"],
    cons: ["Nessun termostato: non mantiene una temperatura, resta alla potenza che hai scelto","La scheda non dichiara protezione antiribaltamento ne' antisurriscaldamento: non va lasciato acceso senza sorveglianza, tantomeno in bagno","Niente timer: si spegne solo a mano"],
    buyIf: "Vuoi una stufetta di riserva da tirare fuori all'occorrenza, leggera e senza nulla da imparare.",
    avoidIf: "La vuoi accesa per ore in automatico, o in bagno: qui mancano termostato, timer e protezioni dichiarate."
  },
  {
    id: 'philips-torre-5000-2000', v: 'stufe-elettriche', brand: 'Philips', name: 'Termoventilatore a Torre Serie 5000',
    price: 73, quality: 8.7, checked: '2026-11-23',
    tagline: 'A torre e oscillante: 2000 W distribuiti, 40 dB dichiarati',
    attrs: { power: 2000, heat: 'ventilato', noise: 40, thermostat: false, ecoMode: true, timer: false, remote: true, oscillation: true, tipOver: false, overheat: false, bagno: false, wallMount: false },
    pros: ['Formato a torre: occupa pochissimo spazio a terra e non va appoggiato su un mobile', 'Oscillazione a 60 gradi: distribuisce il caldo nella stanza invece di concentrarlo', 'Telecomando, quattro modalità e cinque funzioni di sicurezza dichiarate'],
    cons: ['Costa più di un termoventilatore tradizionale, a pari potenza', 'Display e modalità non servono a chi vuole solo accendere e spegnere'],
    buyIf: 'Vuoi un apparecchio ordinato nel soggiorno, che distribuisca il caldo e si comandi da seduto.',
    avoidIf: 'Ti basta scaldare in fretta e non vuoi pagare display e comandi.'
  },
  {
    id: 'imetec-compact-air-2000', v: 'stufe-elettriche', brand: 'Imetec', name: 'Compact Air 2000W',
    price: 29, quality: 7.9, checked: '2026-11-23',
    tagline: "Compatto, duemila watt e quattro piedini che non scivolano",
    attrs: { power: 2000, heat: 'ventilato', noise: null, thermostat: false, ecoMode: false, timer: false, remote: false, oscillation: false, tipOver: false, overheat: true, bagno: false, wallMount: false },
    pros: ["Duemila watt in un corpo molto compatto: bagno caldo in pochi minuti", "Quattro piedini antiscivolo: sta stabile anche su una mensola", "Niente odore di nuovo nelle prime accensioni, secondo chi lo usa", "Leggero da spostare"],
    cons: ["La manopola gradua poco: tende a lavorare a tutto o niente", "Nessun fissaggio a parete", "Getto d'aria percettibile, e sul rumore le opinioni si dividono"],
    buyIf: "Vuoi un compatto che scaldi subito un bagno o una stanza piccola, di un marchio italiano reperibile.",
    avoidIf: "Cerchi una regolazione fine della temperatura, comandi digitali o il montaggio a muro."},
  {
    id: 'delonghi-capsule-hfx30', v: 'stufe-elettriche', brand: 'De\'Longhi', name: 'Capsule HFX30 da tavolo',
    price: 35, quality: 8.1, checked: '2026-11-23',
    tagline: 'Il mini da tavolo: caldo addosso, non in tutta la stanza',
    attrs: { power: null, heat: 'ventilato', noise: null, thermostat: false, ecoMode: false, timer: false, remote: false, oscillation: false, tipOver: false, overheat: false, bagno: false, wallMount: false },
    pros: ['Formato minuscolo: sta su una scrivania o su una mensola del bagno senza intralciare', 'Ceramica: caldo percepibile subito, senza l\'attesa di un radiatore', 'Scalda te e non l\'ambiente: per un\'ora di lavoro alla scrivania è la via meno dispendiosa'],
    cons: ['È riscaldamento personale: non alza la temperatura di una stanza', 'Potenza non dichiarata in scheda'],
    buyIf: 'Vuoi caldo immediato vicino a te, alla scrivania o in bagno.',
    avoidIf: 'Devi scaldare l\'ambiente: serve un apparecchio di un\'altra taglia.'
  },
  {
    id: 'midea-nty15-verticale', v: 'stufe-elettriche', brand: 'Midea', name: 'NTY15 Verticale PTC',
    price: 21, quality: 7.7, checked: '2026-11-23',
    tagline: "Verticale sottile in ceramica, con termostato che lavora da solo",
    attrs: { power: 1500, heat: 'ventilato', noise: null, thermostat: true, ecoMode: true, timer: false, remote: false, oscillation: false, tipOver: false, overheat: false, bagno: false, wallMount: false },
    pros: ["Verticale sottile: sta in un angolo senza ingombrare", "Ceramica da 1500 W su due livelli, calore immediato ma dosabile", "Termostato che gestisce accensioni e stacchi da solo", "Modalità solo ventola, utile d'estate"],
    cons: ["Piedini in plastica che scivolano sulle piastrelle", "Odore di nuovo nelle prime accensioni", "Niente telecomando né comandi digitali"],
    buyIf: "Vuoi un verticale ceramico discreto per bagno, camera o studio, che si autoregoli col termostato.",
    avoidIf: "Cerchi funzioni smart, telecomando, o un apparecchio stabile su pavimenti molto lisci."},
  {
    id: 'amazon-basics-ceramica-1800', v: 'stufe-elettriche', brand: 'Amazon Basics', name: 'Termoventilatore Ceramico 1800W',
    price: 21, quality: 7.8, checked: '2026-11-23',
    tagline: "Millottocento watt, termostato e oscillazione: il minimo sindacale fatto bene",
    attrs: { power: 1800, heat: 'ventilato', noise: null, thermostat: true, ecoMode: false, timer: false, remote: false, oscillation: false, tipOver: false, overheat: false, bagno: false, wallMount: false },
    pros: ["Termostato regolabile e oscillazione, raro a questo livello di spesa", "Millottocento watt: bagno o stanza piccola in pochi minuti", "Costruzione percepita meglio della media delle stufette economiche", "Compatto e facile da sistemare"],
    cons: ["La spia resta accesa con la spina inserita e non segnala se sta scaldando", "Non pensato per stanze grandi", "Materiali e assistenza basici"],
    buyIf: "Vuoi il massimo caldo per la spesa minima, con termostato e oscillazione, in una stanza piccola.",
    avoidIf: "Dai valore all'assistenza di un marchio specializzato o cerchi comandi digitali e timer."},
  {
    id: 'dreo-stufa-torre-2000-silenziosa', v: 'stufe-elettriche', brand: 'Dreo', name: 'Stufa a Torre 2000W Silenziosa',
    price: 114, quality: 8.6, checked: '2026-11-23',
    tagline: 'Torre alta 23", silenziosa e con telecomando',
    attrs: { power: 2000, heat: 'ventilato', noise: null, thermostat: true, ecoMode: true, timer: true, remote: true, oscillation: true, tipOver: false, overheat: false, bagno: false, wallMount: false },
    pros: ['Formato a torre alto che scalda meglio una stanza intera', 'Silenziosa e con telecomando', '4,4 stelle su oltre 1.500 recensioni'],
    cons: ['Ingombro in altezza', 'Prezzo medio-alto'],
    buyIf: 'Vuoi una torre che scaldi uniformemente una camera o un soggiorno restando silenziosa.',
    avoidIf: 'Hai poco spazio o cerchi la spesa minima.'
  },
  {
    id: 'orbegozo-fhr-3050-3000', v: 'stufe-elettriche', brand: 'Orbegozo', name: 'FHR 3050 A 3000W',
    price: 58, quality: 7.5, checked: '2026-11-23',
    tagline: "Tremila watt per riempire di caldo un garage o una taverna fredda",
    summary: "E' la piu' potente del gruppo: tremila watt di aria calda su resistenza ceramica, pensati per locali che partono da freddo e che una stufetta normale non riesce a smuovere, come un garage, una taverna o un laboratorio. Si regola con due potenze e basta: niente termostato, niente timer, niente telecomando. Va presa per quello che e', un generatore di caldo immediato da accendere quando serve e spegnere subito dopo, perche' a pieno regime assorbe parecchio e si fa sentire.",
    attrs: { power: 3000, heat: 'ventilato', noise: null, thermostat: false, ecoMode: false, timer: false, remote: false, oscillation: false, tipOver: false, overheat: true, bagno: false, wallMount: false },
    pros: ["Tremila watt: scalda in fretta anche ambienti ampi e partiti da freddo", "Resistenza ceramica con due livelli di potenza", "Spegnimento automatico in caso di surriscaldamento"],
    cons: ["A pieno regime assorbe molto: tenerla accesa a lungo si vede in bolletta", "Niente termostato, timer o telecomando: si regola solo a mano", "Alla massima potenza la ventola e' rumorosa", "La scheda non dichiara la protezione anti-ribaltamento"],
    buyIf: "Devi scaldare in fretta un garage, una taverna o una stanza grande e fredda, e ti serve soprattutto potenza.",
    avoidIf: "La stanza e' piccola, oppure vuoi tenerla accesa a lungo tenendo d'occhio il consumo."
  },
  {
    id: 'stufetta-1000-bagno-ptc', v: 'stufe-elettriche', brand: 'PTC', name: 'Stufetta da Bagno 1000W',
    price: 28, quality: 7.6, checked: '2026-11-23',
    tagline: "Mille watt in formato minuscolo, con la sicurezza anti-ribaltamento",
    attrs: { power: 1000, heat: 'ventilato', noise: null, thermostat: false, ecoMode: true, timer: false, remote: false, oscillation: false, tipOver: true, overheat: true, bagno: true, wallMount: false },
    pros: ["Scalda molto da vicino nonostante l'ingombro minimo", "Protezione anti-ribaltamento e contro il surriscaldamento", "Mille watt: assorbimento contenuto rispetto ai duemila", "Rumore tipo rumore bianco, poco invadente"],
    cons: ["Davvero minuscola: a distanza il calore si perde", "Mille watt non bastano oltre i dieci metri quadri", "Cavo corto e marchio generico senza assistenza"],
    buyIf: "Vuoi caldo rapido e ravvicinato in un bagno o in uno spazio piccolissimo, con la sicurezza anti-ribaltamento.",
    avoidIf: "Devi scaldare una stanza oltre i dieci metri quadri o stare lontano dall'apparecchio."},
  {
    id: 'gaiatop-mini-500', v: 'stufe-elettriche', brand: 'Gaiatop', name: 'Mini Termoventilatore 500W',
    price: 27, quality: 7.7, checked: '2026-11-23',
    tagline: 'Mini da scrivania: 500W, caldo subito sotto il tavolo',
    attrs: { power: 500, heat: 'ventilato', noise: null, thermostat: false, ecoMode: true, timer: false, remote: false, oscillation: false, tipOver: true, overheat: true, bagno: false, wallMount: false },
    pros: ['Piccolissimo da scrivania, caldo immediato sulle gambe', '500W: consumo bassissimo per riscaldamento personale', '4,5 stelle su oltre 1.000 recensioni'],
    cons: ['500W scaldano solo chi è vicino, non la stanza', 'Oscillazione e termostato assenti o basici'],
    buyIf: 'Lavori alla scrivania e vuoi un caldo immediato e a basso consumo vicino a te.',
    avoidIf: 'Vuoi scaldare l\'ambiente e non solo te stesso.'
  },
  {
    id: 'ardes-sound-ar4p03-1500', v: 'stufe-elettriche', brand: 'Ardes', name: 'Sound AR4P03 Ceramico 1500W',
    price: 41, quality: 7.8, checked: '2026-11-23',
    tagline: 'Ceramico italiano a basso consumo, equilibrato',
    attrs: { power: 1500, heat: 'ventilato', noise: null, thermostat: true, ecoMode: true, timer: false, remote: false, oscillation: false, tipOver: true, overheat: false, bagno: false, wallMount: false },
    pros: ['Ceramica a basso consumo, marchio italiano Ardes', '1500W adatti a camera e studio', '4,4 stelle su oltre 800 recensioni'],
    cons: ['Comandi essenziali', 'Niente telecomando'],
    buyIf: 'Vuoi un ceramico italiano equilibrato per camera o studio a buon prezzo.',
    avoidIf: 'Cerchi telecomando o display.'
  },
  {
    id: 'midea-ceramico-2000-scrivania', v: 'stufe-elettriche', brand: 'Midea', name: 'Termoventilatore Ceramico 2000W da Scrivania',
    price: 24, quality: 7.7, checked: '2026-11-23',
    tagline: "Ceramico da appoggio con duemila watt e flusso orientabile",
    attrs: { power: 2000, heat: 'ventilato', noise: null, thermostat: false, ecoMode: true, timer: false, remote: false, oscillation: false, tipOver: false, overheat: false, bagno: false, wallMount: false },
    pros: ["Duemila watt in formato da appoggio: calore deciso e immediato", "Flusso orientabile di lato, comodo sotto la scrivania", "Discreto abbastanza per lavorarci accanto", "Modalità solo ventola per i mesi caldi"],
    cons: ["Scivola sui piani lisci: piedini in plastica", "Duemila watt chiedono una presa a muro dedicata", "Comandi basici, nessun termostato programmabile"],
    buyIf: "Vuoi scaldare in fretta la tua postazione e un po' la stanza attorno, con un apparecchio da appoggiare.",
    avoidIf: "Cerchi comandi digitali, un termostato che si autoregoli, o il silenzio assoluto mentre lavori."},
  {
    id: 'delonghi-trrs0920-olio-9', v: 'stufe-elettriche', brand: 'De\'Longhi', name: 'TRRS0920 Radiatore a Olio 9 Elementi',
    price: 88, quality: 8.8, checked: '2026-11-23',
    tagline: 'Caldo a olio su nove elementi: costante e completamente silenzioso',
    attrs: { power: 2000, heat: 'convezione', noise: null, thermostat: false, ecoMode: true, timer: false, remote: false, oscillation: false, tipOver: false, overheat: false, bagno: false, wallMount: false },
    pros: ['Nessuna ventola: silenzio totale e niente polvere sollevata, l\'unica categoria adatta a dormirci accanto', 'L\'olio continua a cedere calore anche dopo lo spegnimento, quindi la stanza non si raffredda di colpo', 'Duemila watt su nove elementi: la taglia giusta per una camera o un soggiorno di dimensioni normali'],
    cons: ['Scalda per gradi: dall\'accensione servono diversi minuti prima di sentire la differenza', 'Pesante: con le ruote si sposta, ma non lo prendi in mano'],
    buyIf: 'Devi tenerlo acceso a lungo in una stanza e il silenzio conta più della velocità.',
    avoidIf: 'Ti serve caldo in trenta secondi per dieci minuti: lì vince un termoventilatore.'
  },
  {
    id: 'vonhaus-olio-2500-11', v: 'stufe-elettriche', brand: 'VonHaus', name: 'Radiatore a Olio 2500W 11 Elementi',
    price: 85, quality: 8.3, checked: '2026-11-23',
    tagline: "Undici elementi a olio e un programmatore che lo accende al posto tuo",
    attrs: { power: 2500, heat: 'convezione', noise: null, thermostat: true, ecoMode: true, timer: true, remote: false, oscillation: false, tipOver: false, overheat: false, bagno: false, wallMount: false },
    pros: ["Programmatore a 24 ore: si accende e si spegne da solo nelle fasce che scegli", "Caldo a olio silenzioso e uniforme, senza aria soffiata", "Tre livelli di potenza e rotelle per spostarlo", "Compatto per essere un undici elementi"],
    cons: ["Avvio graduale: non dà caldo nei primi minuti", "Grande e pesante", "In stanze molto ampie non arriva in temperatura", "Manopola del termostato poco leggibile"],
    buyIf: "Vuoi un caldo costante e silenzioso in una stanza dove passi diverse ore, programmato per fasce.",
    avoidIf: "Ti serve calore immediato, hai poco spazio, o devi scaldare un locale molto grande."},
  {
    id: 'orbegozo-cv2300-convettore', v: 'stufe-elettriche', brand: 'Orbegozo', name: 'CV 2300 Termoconvettore 2000W',
    price: 33, quality: 7.7, checked: '2026-11-23',
    tagline: 'Convettore semplice: caldo diffuso e silenzioso, spendendo poco',
    attrs: { power: 2000, heat: 'convezione', noise: null, thermostat: true, ecoMode: false, timer: false, remote: false, oscillation: false, tipOver: false, overheat: true, bagno: false, wallMount: false },
    pros: ['Convezione naturale: nessuna ventola, quindi silenzio e niente polvere sollevata', 'Tre livelli di potenza per dosare caldo e consumo', 'Protezione contro il surriscaldamento su un apparecchio pensato per restare acceso'],
    cons: ['Più lento di un termoventilatore a cambiare la temperatura della stanza', 'Termostato meccanico: regola per approssimazione, non per gradi'],
    buyIf: 'Vuoi un caldo diffuso e silenzioso in una stanza, spendendo il meno possibile.',
    avoidIf: 'Ti serve caldo immediato, o devi coprire un ambiente molto grande.'
  },
  {
    id: 'pro-breeze-olio-2500-11', v: 'stufe-elettriche', brand: 'Pro Breeze', name: 'Radiatore a Olio 2500W 11 Elementi',
    price: 117, quality: 8.1, checked: '2026-11-23',
    tagline: 'Undici elementi e 2500 W: il caldo a olio per una stanza grande',
    attrs: { power: 2500, heat: 'convezione', noise: null, thermostat: true, ecoMode: false, timer: true, remote: false, oscillation: false, tipOver: false, overheat: false, bagno: false, wallMount: false },
    pros: ['Undici elementi e 2500 W: la taglia giusta per una stanza grande o una zona giorno', 'Silenzio totale e niente polvere sollevata: nessuna ventola in funzione', 'Timer programmabile su un apparecchio nato per restare acceso a lungo'],
    cons: ['Pesante e ingombrante: lo si posiziona una volta e si lascia lì', 'Avvio graduale: servono diversi minuti prima di sentire la stanza cambiare'],
    buyIf: 'Devi scaldare a lungo una stanza grande e vuoi silenzio assoluto.',
    avoidIf: 'Ti serve caldo in pochi secondi o un apparecchio da spostare spesso.'
  },
  {
    id: 'imetec-rapid-comfort-convettore', v: 'stufe-elettriche', brand: 'Imetec', name: 'Rapid Comfort Termoconvettore 2000W',
    price: 70, quality: 8, checked: '2026-11-23',
    tagline: 'Convettore italiano con risparmio dichiarato fino al 40%',
    attrs: { power: 2000, heat: 'convezione', noise: null, thermostat: false, ecoMode: true, timer: false, remote: false, oscillation: false, tipOver: false, overheat: false, bagno: false, wallMount: false },
    pros: ['Convezione silenziosa, marchio italiano Imetec', 'Risparmio energetico dichiarato fino al 40%', '4,1 stelle su quasi 2.000 recensioni'],
    cons: ['Il risparmio dichiarato è del produttore, da verificare nell\'uso', 'Scalda meno in fretta di un termoventilatore'],
    buyIf: 'Vuoi un convettore italiano silenzioso con attenzione ai consumi.',
    avoidIf: 'Ti serve caldo istantaneo.'
  },
  {
    id: 'dreo-oh310-olio-smart', v: 'stufe-elettriche', brand: 'Dreo', name: 'OH310 Radiatore a Olio Smart 2000W',
    price: 140, quality: 8.4, checked: '2026-11-23',
    tagline: 'Radiatore a olio con app e termostato: olio che diventa smart',
    attrs: { power: 2000, heat: 'convezione', noise: null, thermostat: false, ecoMode: true, timer: true, remote: true, oscillation: false, tipOver: false, overheat: true, bagno: false, wallMount: false },
    pros: ['Caldo a olio costante e silenzioso con controllo da app e termostato', 'Risparmio energetico grazie alla gestione intelligente', '4,3 stelle su oltre 1.000 recensioni'],
    cons: ['Prezzo superiore a un olio tradizionale', 'Pesante, avvio graduale'],
    buyIf: 'Vuoi il caldo costante e silenzioso dell\'olio ma gestito da app e termostato.',
    avoidIf: 'Non ti servono le funzioni smart e vuoi spendere meno.'
  },
  {
    id: 'rowenta-vectissimo-convettore-2400', v: 'stufe-elettriche', brand: 'Rowenta', name: 'Vectissimo Turbo Termoconvettore 2400W',
    price: 87, quality: 7.9, checked: '2026-11-23',
    tagline: "Convettore di marca con una spinta turbo per i primi minuti",
    attrs: { power: 2400, heat: 'convezione', noise: null, thermostat: false, ecoMode: false, timer: false, remote: false, oscillation: false, tipOver: false, overheat: false, bagno: false, wallMount: false },
    pros: ["2400 W con funzione turbo: accorcia l'attesa all'avvio", "Calore uniforme per convezione, silenzioso alla potenza intermedia", "Leggero e maneggevole, si sposta anche da caldo", "Marchio diffuso con assistenza raggiungibile"],
    cons: ["A piena potenza incide parecchio in bolletta", "Termostato meccanico, nessun comando digitale", "Qualche segnalazione di aria poco calda o di ronzio del circuito", "Odore di plastica nelle prime accensioni"],
    buyIf: "Vuoi un convettore silenzioso di marca per una stanza media o grande, con una spinta rapida all'accensione.",
    avoidIf: "Cerchi comandi digitali, la spesa minima, o un apparecchio da tenere a piena potenza per ore."},
  {
    id: 'delonghi-nano-trns0808-olio', v: 'stufe-elettriche', brand: 'De\'Longhi', name: 'Serie Nano TRNS0808M Radiatore a Olio 8 Elementi',
    price: 104, quality: 8.5, checked: '2026-11-23',
    tagline: 'Il caldo a olio in formato compatto, per stanze dove lo spazio è poco',
    attrs: { power: null, heat: 'convezione', noise: null, thermostat: false, ecoMode: false, timer: false, remote: false, oscillation: false, tipOver: false, overheat: false, bagno: false, wallMount: false },
    pros: ['Silenzioso come tutti i radiatori a olio: nessuna ventola, nessuna polvere sollevata', 'Formato compatto: entra dove un radiatore a olio normale non ci sta', 'Il calore accumulato continua a diffondersi anche dopo lo spegnimento'],
    cons: ['Scalda per gradi: non è il caldo immediato di un termoventilatore', 'Taglia da stanza piccola o media: su un ambiente grande resta corto'],
    buyIf: 'Vuoi il silenzio e la costanza dell\'olio ma hai poco spazio a disposizione.',
    avoidIf: 'Devi scaldare un ambiente grande, o ti serve caldo nell\'immediato.'
  },
  {
    id: 'blumfeldt-infrarossi-2000-terra', v: 'stufe-elettriche', brand: 'Blumfeldt', name: 'Stufa a Infrarossi 2000W da Terra',
    price: 150, quality: 7.8, checked: '2026-11-23',
    tagline: 'Infrarossi da terra: caldo addosso come il sole, anche fuori',
    attrs: { power: 2000, heat: 'radiante', noise: null, thermostat: false, ecoMode: false, timer: false, remote: true, oscillation: false, tipOver: false, overheat: false, bagno: false, wallMount: false },
    pros: ['Caldo radiante immediato puntato addosso, utile anche su balcone o veranda', 'Non asciuga l\'aria come un termoventilatore', '4,2 stelle su oltre 800 recensioni'],
    cons: ['Scalda chi è davanti, non l\'intera stanza', 'La luce rossa può dare fastidio di sera'],
    buyIf: 'Vuoi caldo immediato addosso in un punto preciso, anche in spazi aperti o semiaperti.',
    avoidIf: 'Devi scaldare uniformemente una stanza chiusa.'
  },
  {
    id: 'olimpia-splendid-solaria-alogena', v: 'stufe-elettriche', brand: 'Olimpia Splendid', name: 'Solaria Evo S Alogena 1200W',
    price: 35, quality: 7.6, checked: '2026-11-23',
    tagline: 'Alogena classica, caldo istantaneo a prezzo piccolo',
    attrs: { power: 1200, heat: 'radiante', noise: null, thermostat: false, ecoMode: false, timer: false, remote: false, oscillation: true, tipOver: false, overheat: false, bagno: false, wallMount: false },
    pros: ['Caldo radiante immediato appena accesa', 'Marchio italiano, prezzo molto contenuto', '4,1 stelle su oltre 800 recensioni'],
    cons: ['Scalda solo nella direzione in cui è puntata', 'Luce arancione intensa'],
    buyIf: 'Vuoi caldo istantaneo e mirato spendendo poco, per scaldarti velocemente addosso.',
    avoidIf: 'Vuoi scaldare la stanza o un caldo diffuso.'
  },
  {
    id: 'ardes-tizzo-carbonio-oscillante', v: 'stufe-elettriche', brand: 'Ardes', name: 'Tizzo Stufa al Carbonio Oscillante 900W',
    price: 38, quality: 7.7, checked: '2026-11-23',
    tagline: 'Fibra di carbonio oscillante: caldo radiante dolce che si muove',
    attrs: { power: 900, heat: 'radiante', noise: null, thermostat: false, ecoMode: false, timer: false, remote: false, oscillation: true, tipOver: false, overheat: false, bagno: false, wallMount: false },
    pros: ['Fibra di carbonio: caldo radiante più dolce e luce meno intensa dell\'alogena', 'Oscillazione: distribuisce il caldo su un\'area più ampia', '4,1 stelle su oltre 800 recensioni'],
    cons: ['900W: riscaldamento di zona, non dell\'intera stanza', 'Resta un radiante direzionale'],
    buyIf: 'Vuoi un caldo radiante dolce e oscillante per una zona del salotto.',
    avoidIf: 'Devi scaldare uniformemente tutta la stanza.'
  },
  {
    id: 'kesser-infrarossi-2000-terra', v: 'stufe-elettriche', brand: 'Kesser', name: 'Riscaldamento Radiante a Infrarossi 2000W',
    price: 63, quality: 7.5, checked: '2026-11-23',
    tagline: 'Infrarossi da terra regolabile, per interni e spazi aperti',
    attrs: { power: 2000, heat: 'radiante', noise: null, thermostat: false, ecoMode: false, timer: false, remote: false, oscillation: false, tipOver: false, overheat: false, bagno: false, wallMount: false },
    pros: ['Caldo radiante immediato, regolabile, anche per esterni coperti', 'Non asciuga l\'aria', '4,3 stelle su oltre 700 recensioni'],
    cons: ['Scalda in modo direzionale', 'Luce rossa di sera'],
    buyIf: 'Vuoi caldo radiante immediato e regolabile per terrazzo, veranda o angolo del soggiorno.',
    avoidIf: 'Cerchi un caldo diffuso per tutta la stanza.'
  },
  {
    id: 'dreo-parete-2000-oscillante', v: 'stufe-elettriche', brand: 'Dreo', name: 'Termoventilatore da Parete 2000W Oscillante',
    price: 102, quality: 8.5, checked: '2026-11-23',
    tagline: "Si monta a muro e oscilla: in bagno libera tutto il pavimento",
    attrs: { power: 2000, heat: 'ventilato', noise: null, thermostat: true, ecoMode: false, timer: true, remote: true, oscillation: true, tipOver: false, overheat: false, bagno: true, wallMount: true },
    pros: ["Montaggio a parete: pavimento libero e distanza dall'acqua in bagno", "Oscillazione su 30 gradi: il calore non resta puntato", "Programmazione giornaliera e settimanale, telecomando incluso", "Dima e livella nella confezione"],
    cons: ["Va installato: quattro fori nel muro", "Duemila watt si sentono in bolletta se tenuto a piena potenza", "Il controllo da fuori casa passa dall'app del produttore", "In bagni molto piccoli e freddi qualcuno lo accende ben prima di usarlo"],
    buyIf: "Vuoi un apparecchio fisso per il bagno o per una stanza dove il pavimento deve restare libero.",
    avoidIf: "Non puoi o non vuoi forare la parete, o ti serve poterlo spostare fra le stanze."},
  {
    id: 'olimpia-splendid-caldo-up-t-parete', v: 'stufe-elettriche', brand: 'Olimpia Splendid', name: 'Caldo Up T WiFi da Parete',
    price: 70, quality: 7.9, checked: '2026-11-23',
    tagline: 'Ceramico da parete WiFi, comandi da app',
    attrs: { power: 2000, heat: 'ventilato', noise: null, thermostat: false, ecoMode: false, timer: true, remote: true, oscillation: false, tipOver: false, overheat: false, bagno: false, wallMount: true },
    pros: ['Da parete con WiFi: comandi da smartphone', 'Ceramico, marchio italiano', '4,0 stelle su oltre 1.300 recensioni'],
    cons: ['Installazione a muro necessaria', 'La connessione WiFi va configurata'],
    buyIf: 'Vuoi un termoventilatore fisso a parete gestibile da app, anche in bagno.',
    avoidIf: 'Non vuoi installarlo o non ti interessa il WiFi.'
  },
  {
    id: 'delonghi-capsule-desk-360', v: 'stufe-elettriche', brand: 'De\'Longhi', name: 'Capsule Desk 360W',
    price: 55, quality: 8, checked: '2026-11-23',
    tagline: 'Il mini da scrivania firmato De\'Longhi, 39 dB',
    attrs: { power: 360, heat: 'ventilato', noise: 39, thermostat: true, ecoMode: false, timer: false, remote: false, oscillation: false, tipOver: false, overheat: false, bagno: false, wallMount: false },
    pros: ['Formato Capsule piccolissimo da scrivania, 39 dB silenzioso', '360W: consumo minimo per il caldo personale', '4,4 stelle su oltre 1.500 recensioni'],
    cons: ['360W scaldano solo chi è vicino', 'Non scalda la stanza'],
    buyIf: 'Vuoi un mini silenzioso e di marca per il caldo personale sotto la scrivania.',
    avoidIf: 'Vuoi scaldare l\'ambiente.'
  },
  {
    id: 'delonghi-hvy1020-young', v: 'stufe-elettriche', brand: 'De\'Longhi', name: 'HVY1020 Young Verticale',
    price: 23, quality: 7.9, checked: '2026-11-23',
    tagline: "Verticale, leggero e pensato per il bagno, di un marchio che si trova",
    attrs: { power: 2000, heat: 'ventilato', noise: null, thermostat: false, ecoMode: false, timer: false, remote: false, oscillation: false, tipOver: false, overheat: false, bagno: false, wallMount: false },
    pros: ["Leggero e verticale: occupa pochissimo spazio", "Protezione antigoccia e funzione antigelo, pensate per il bagno", "Porta in temperatura un bagno piccolo molto in fretta", "Marchio diffuso, assistenza facile da raggiungere"],
    cons: ["Comandi minimi: solo la manopola", "Scocca liscia, scomoda da afferrare per spostarlo", "Opinioni contrastanti su rumore e durata nel tempo"],
    buyIf: "Vuoi un verticale leggero di un marchio diffuso per il bagno o una stanza piccola, spendendo poco.",
    avoidIf: "Cerchi termostato digitale, timer o telecomando, oppure il silenzio in camera da letto."},
);

/* ---------- UMIDIFICATORI (aggiunti 2026-11-23, dati reali amazon.it) ---------- */
window.PRODUCTS.push(
  {
    id: 'dreo-smart-4l-camera', v: 'umidificatori', brand: 'Dreo', name: 'Umidificatore Smart 4L da Camera',
    price: 54, quality: 8.9, checked: '2026-11-23',
    tagline: 'Imposti l\'umidità e ci pensa lui: igrometro, telecomando, luce notturna',
    attrs: { tank: 4, type: 'ultrasuoni', mq: null, noise: null, autonomy: 32, humidistat: true, warmMist: false, topFill: false, aroma: false, nightLight: true, autoOff: false, remote: true },
    pros: ['L\'igrometro tiene l\'umidità al valore che hai impostato: non ti devi alzare per cambiare livello', 'Fino a 32 ore dichiarate di autonomia: lo riempi una volta e non ci pensi fino al giorno dopo', 'Telecomando e luce notturna: si gestisce dal letto senza accendere la lampada'],
    cons: ['Nebbia fredda a ultrasuoni: con acqua dura lascia una polvere bianca sottile sui mobili intorno', 'Quattro litri sono tanti per una camera e pochi per una zona giorno aperta'],
    buyIf: 'Lo tieni in camera e vuoi che si regoli da solo, senza pensarci la notte.',
    avoidIf: 'Hai acqua molto calcarea e non hai voglia di comprare acqua demineralizzata.'
  },
  {
    id: 'levoit-neoclassic-450s', v: 'umidificatori', brand: 'Levoit', name: 'NeoClassic 450S Smart 4,2L',
    price: 48, quality: 8.8, checked: '2026-11-23',
    tagline: 'Nebbia calda d\'inverno, fredda nelle mezze stagioni, 21 dB dichiarati',
    attrs: { tank: 4.2, type: 'ibrido', mq: null, noise: 21, autonomy: 42, humidistat: false, warmMist: true, topFill: true, aroma: false, nightLight: false, autoOff: false, remote: true },
    pros: ['Nebbia calda e fredda: d\'inverno non ti raffredda la camera, nelle mezze stagioni consumi meno', '21 dB e 42 ore dichiarate: pensato per restare accanto al letto tutta la notte', 'Riempimento dall\'alto e comando da app o telecomando: niente serbatoio da smontare'],
    cons: ['La parte che scalda l\'acqua va decalcificata con regolarità, altrimenti la resa cala', 'Se non userai mai la nebbia calda, stai pagando metà dell\'apparecchio'],
    buyIf: 'Lo userai in camera per tutta la stagione fredda e vuoi nebbia calda senza rumore.',
    avoidIf: 'Ti serve solo alzare un po\' l\'umidità in una stanza piccola e il resto è superfluo.'
  },
  {
    id: 'levoit-lv600s-6l', v: 'umidificatori', brand: 'Levoit', name: 'LV600S 6L Caldo e Freddo',
    price: 80, quality: 8.6, checked: '2026-11-23',
    tagline: 'Sei litri per una stanza grande: lo riempi e te ne dimentichi',
    attrs: { tank: 6, type: 'ibrido', mq: 70, noise: null, autonomy: null, humidistat: false, warmMist: true, topFill: true, aroma: true, nightLight: false, autoOff: false, remote: true },
    pros: ['Sei litri: in un ambiente grande copre la giornata senza rabbocchi', 'Nebbia calda e fredda, utile d\'inverno per non raffreddare la stanza', 'Riempimento dall\'alto: niente serbatoio da smontare e portare al rubinetto'],
    cons: ['Ingombrante: va a terra o su un mobile basso, non su un comodino', 'In una camera piccola paghi una capacità che non userai'],
    buyIf: 'Devi umidificare un soggiorno o una stanza grande senza rabboccare ogni poche ore.',
    avoidIf: 'Ti serve un apparecchio discreto da comodino.'
  },
  {
    id: 'levoit-classic-3l-25h', v: 'umidificatori', brand: 'Levoit', name: 'Umidificatore 3L 25H',
    price: 38, quality: 8.4, checked: '2026-11-23',
    tagline: 'Tre litri, 25 ore dichiarate, luce notturna e oli essenziali',
    attrs: { tank: 3, type: 'ultrasuoni', mq: null, noise: 28, autonomy: 25, humidistat: false, warmMist: false, topFill: false, aroma: true, nightLight: false, autoOff: false, remote: false },
    pros: ['Venticinque ore dichiarate con tre litri: lo riempi la sera e copre la notte e il giorno dopo', '28 dB dichiarati: abbastanza silenzioso da restare sul comodino', 'Luce notturna e vaschetta per gli oli essenziali, utili proprio in camera'],
    cons: ['Niente igrometro: imposti l\'intensità a mano e resta quella', 'Nebbia fredda a ultrasuoni: con acqua dura può lasciare la polvere bianca sui mobili'],
    buyIf: 'Ti basta un buon ultrasuoni da camera e non ti serve che decida da solo.',
    avoidIf: 'Vuoi impostare una percentuale di umidità e lasciare fare all\'apparecchio.'
  },
  {
    id: 'levoit-4-5l-45h-caldo-freddo', v: 'umidificatori', brand: 'Levoit', name: 'Umidificatore 4,5L 45H Caldo e Freddo',
    price: 80, quality: 8.5, checked: '2026-11-23',
    tagline: "Caldo e freddo, e due giorni interi fra un rabbocco e l'altro",
    attrs: { tank: 4.5, type: 'ibrido', mq: 40, noise: 26, autonomy: 45, humidistat: false, warmMist: true, topFill: false, aroma: false, nightLight: false, autoOff: false, remote: false },
    pros: ["Fino a 45 ore dichiarate: due giorni tra un rabbocco e l'altro", "Caldo e freddo nello stesso apparecchio", "Display con l'umidità della stanza", "26 dB dichiarati, compatibile con la camera da letto"],
    cons: ["Ingombrante rispetto a un modello da comodino", "La nebbia calda alza i consumi se usata sempre", "Lavaggio mensile necessario, e non è il più comodo da pulire"],
    buyIf: "Vuoi autonomia lunga davvero e la possibilità di scegliere fra vapore caldo e freddo in una stanza media o grande.",
    avoidIf: "Hai poco spazio sul mobile, o cerchi la spesa minima e ti basta la nebbia fredda."},
  {
    id: 'clarston-2l-camera', v: 'umidificatori', brand: 'Clarston', name: 'Umidificatore 2L Nebbia Fredda',
    price: 36, quality: 7.9, checked: '2026-11-23',
    tagline: "Due litri da comodino, con il carico dall'alto",
    attrs: { tank: 2, type: 'ultrasuoni', mq: null, noise: 24, autonomy: 25, humidistat: false, warmMist: false, topFill: true, aroma: false, nightLight: true, autoOff: false, remote: false },
    pros: ["Carico dall'alto anche in formato compatto", "24 dB dichiarati: adatto al comodino", "Luce regolabile, utile come lucina notturna", "Ingombro minimo"],
    cons: ["Due litri: rabbocchi frequenti", "Non adatto ad ambienti grandi", "Funzioni essenziali, nessuna regolazione automatica"],
    buyIf: "Vuoi un apparecchio piccolo e silenzioso per la camera da letto, facile da riempire.",
    avoidIf: "Devi trattare una stanza grande o vuoi autonomia lunga senza rabbocchi."},
  {
    id: 'megawise-3-5l-nebbia-fredda', v: 'umidificatori', brand: 'MegaWise', name: 'Umidificatore 3,5L Nebbia Fredda',
    price: 51, quality: 7.9, checked: '2026-11-23',
    tagline: "Tre litri e mezzo silenziosi, con l'apertura larga che semplifica la pulizia",
    attrs: { tank: 3.5, type: 'ultrasuoni', mq: null, noise: 24, autonomy: null, humidistat: false, warmMist: false, topFill: false, aroma: true, nightLight: true, autoOff: false, remote: false },
    pros: ["Apertura larga: riempimento e pulizia interna semplici", "24 dB dichiarati, adatto alla camera", "Spegnimento automatico a serbatoio vuoto", "Luci colorate disattivabili"],
    cons: ["La luce scorre fra i colori, non si blocca su uno", "Niente igrometro automatico", "Vanno usati oli essenziali veri, non essenze nell'acqua"],
    buyIf: "Vuoi capienza media e silenzio per la camera, con un apparecchio facile da riempire e da pulire dentro.",
    avoidIf: "Cerchi la regolazione automatica, la nebbia calda, o una luce fissabile su un colore per la notte."},
  {
    id: 'megawise-1-5l-piccolo', v: 'umidificatori', brand: 'MegaWise', name: 'Umidificatore 1,5L da Comodino',
    price: 22, quality: 7.6, checked: '2026-11-23',
    tagline: "Un litro e mezzo da comodino, per chi vuole solo l'essenziale",
    attrs: { tank: 1.5, type: 'ultrasuoni', mq: null, noise: 25, autonomy: 10, humidistat: false, warmMist: false, topFill: false, aroma: true, nightLight: false, autoOff: false, remote: false },
    pros: ["Silenzioso al punto da dimenticarlo accanto al letto", "I due livelli di nebbia sono realmente diversi fra loro", "Si spegne da solo quando il serbatoio è vuoto", "Occupa lo spazio di una bottiglia"],
    cons: ["Un litro e mezzo significa rabbocchi frequenti", "Non adatto a stanze oltre i pochi metri quadri", "Cavo fisso: va portato tutto al lavandino per riempirlo"],
    buyIf: "Vuoi umidificare lo spazio attorno al letto o alla scrivania spendendo il meno possibile.",
    avoidIf: "Devi trattare una stanza media o grande, o non vuoi rabboccare quasi ogni giorno."},
  {
    id: 'aroeve-6l-igrometro', v: 'umidificatori', brand: 'AROEVE', name: 'Umidificatore 6L con Igrometro',
    price: 49, quality: 8.1, checked: '2026-11-23',
    tagline: '6 litri, igrometro, riempimento dall\'alto: tanto a poco',
    attrs: { tank: 6, type: 'ultrasuoni', mq: null, noise: 25, autonomy: 60, humidistat: true, warmMist: false, topFill: true, aroma: true, nightLight: false, autoOff: false, remote: false },
    pros: ['6L con riempimento dall\'alto e igrometro per regolarsi da solo', 'Lunga autonomia per ambienti grandi', '4,4 stelle, prezzo aggressivo per la dotazione'],
    cons: ['Marchio meno noto dei leader', 'Recensioni meno numerose dei best seller'],
    buyIf: 'Vuoi tanta capacità, riempimento comodo e igrometro spendendo poco.',
    avoidIf: 'Preferisci un marchio molto diffuso con tantissime recensioni.'
  },
  {
    id: 'homvana-4l-bambini', v: 'umidificatori', brand: 'Homvana', name: 'Umidificatore 4L Bambini',
    price: 43, quality: 8.4, checked: '2026-11-23',
    tagline: "Quattro litri per la cameretta, con il getto che punta in alto",
    attrs: { tank: 4, type: 'ultrasuoni', mq: null, noise: null, autonomy: 40, humidistat: false, warmMist: false, topFill: false, aroma: true, nightLight: false, autoOff: false, remote: false },
    pros: ["Quattro litri: una notte piena, con rabbocco possibile ad apparecchio accesso", "Getto diretto verso l'alto: non lascia aloni di umidità sui mobili vicini", "Modalità notte quasi muta e luce disattivabile", "Vaschetta per gli oli essenziali"],
    cons: ["Nessun igrometro: l'intensità la scegli tu, non si adatta da sola", "Il calcare va tenuto a bada con pulizie regolari, anche usando acqua trattata", "Svuotarlo bene richiede un po' di pazienza"],
    buyIf: "Ti serve un apparecchio silenzioso per la cameretta, che copra la notte senza rabbocchi e con una lucina che puoi togliere.",
    avoidIf: "Vuoi la nebbia calda, la regolazione automatica dell'umidità, oppure hai acqua molto calcarea e non hai voglia di manutenzione frequente."},
  {
    id: 'homvana-3-6l-bambini', v: 'umidificatori', brand: 'Homvana', name: 'Umidificatore 3,6L Bambini',
    price: 34, quality: 8.2, checked: '2026-11-23',
    tagline: "La sorella da 3,6 litri: stessa idea, qualche euro in meno",
    attrs: { tank: 3.6, type: 'ultrasuoni', mq: null, noise: 23, autonomy: 36, humidistat: false, warmMist: false, topFill: false, aroma: false, nightLight: true, autoOff: false, remote: false },
    pros: ["23 dB dichiarati: si tiene in camera senza accorgersene", "Luce notturna a colori, utile come compagnia per i più piccoli", "Si rabbocca senza spegnerlo", "Costa meno della versione da quattro litri"],
    cons: ["Mezzo litro in meno si sente se lo usi al massimo", "Niente igrometro automatico", "Pulizia frequente obbligatoria contro il calcare"],
    buyIf: "Vuoi l'impostazione della sorella più grande spendendo meno, e ti bastano tre litri e mezzo per coprire la notte.",
    avoidIf: "Tieni l'apparecchio spesso al massimo, oppure cerchi la regolazione automatica dell'umidità."},
  {
    id: 'dreo-3l-bambini-26db', v: 'umidificatori', brand: 'Dreo', name: 'Umidificatore 3L Bambini 26 dB',
    price: 36, quality: 8.3, checked: '2026-11-23',
    tagline: '26 dB e igrometro: pensato per la cameretta',
    attrs: { tank: 3, type: 'ultrasuoni', mq: null, noise: 26, autonomy: 30, humidistat: true, warmMist: false, topFill: false, aroma: true, nightLight: false, autoOff: false, remote: false },
    pros: ['26 dB dichiarati: si tiene accanto a una culla senza coprire il respiro del bambino', 'L\'igrometro regola la nebbia da solo e mantiene l\'umidità nella forchetta giusta', 'Vano per gli oli essenziali, se ti serve anche come diffusore'],
    cons: ['Tre litri: in una stanza grande l\'autonomia si accorcia molto', 'Nebbia fredda: con acqua dura serve acqua demineralizzata per evitare la polvere bianca'],
    buyIf: 'Lo metti in una cameretta e il silenzio viene prima di tutto il resto.',
    avoidIf: 'Devi umidificare un soggiorno, o vuoi lunga autonomia senza rabbocchi.'
  },
  {
    id: 'megawise-topfill-3-5l-kids', v: 'umidificatori', brand: 'MegaWise', name: 'Top Fill 3,5L con Luce Notturna',
    price: 60, quality: 7.8, checked: '2026-11-23',
    tagline: "Si riempie dall'alto e fa luce: pensato per la cameretta",
    attrs: { tank: 3.5, type: 'ultrasuoni', mq: null, noise: null, autonomy: null, humidistat: false, warmMist: false, topFill: true, aroma: true, nightLight: true, autoOff: false, remote: false },
    pros: ["Riempimento dall'alto, senza capovolgere il serbatoio", "Tre litri e mezzo: copre la notte", "Luce notturna colorata, gradita nelle camere dei bambini", "Vaschetta per gli oli essenziali"],
    cons: ["La luce scorre fra i colori e non si blocca su uno solo", "Niente igrometro automatico", "Qualche esemplare difettoso tra le segnalazioni, con sostituzione in garanzia"],
    buyIf: "Cerchi un umidificatore per la cameretta facile da riempire, con una luce che faccia compagnia.",
    avoidIf: "Vuoi il buio completo di notte, o la regolazione automatica dell'umidità."},
  {
    id: 'babymoov-hygro-plus', v: 'umidificatori', brand: 'Babymoov', name: 'Hygro Plus Digitale',
    price: 66, quality: 8, checked: '2026-11-23',
    tagline: 'Igrometro digitale e nebbia calda, da un marchio che fa prodotti per neonati',
    attrs: { tank: null, type: 'ultrasuoni', mq: null, noise: null, autonomy: null, humidistat: true, warmMist: false, topFill: false, aroma: true, nightLight: true, autoOff: false, remote: false },
    pros: ['Igrometro digitale: imposti l\'umidità e la mantiene senza controlli manuali', 'Nebbia calda e fredda: d\'inverno non raffredda la cameretta che stai scaldando', 'Luce notturna integrata, pratica in una stanza di bambini'],
    cons: ['Serbatoio contenuto: in una stanza grande chiede rabbocchi frequenti', 'Costa più di un ultrasuoni semplice di pari capacità'],
    buyIf: 'Lo metti in una cameretta e vuoi regolazione automatica e nebbia calda.',
    avoidIf: 'Cerchi la capacità massima o la spesa minima.'
  },
  {
    id: 'bear-5l-topfill-28db', v: 'umidificatori', brand: 'Bear', name: 'Umidificatore 5L Top Fill 28 dB',
    price: 44, quality: 8.1, checked: '2026-11-23',
    tagline: "Cinque litri che si riempiono dall'alto, senza capovolgere niente",
    attrs: { tank: 5, type: 'ultrasuoni', mq: null, noise: 28, autonomy: 35, humidistat: false, warmMist: false, topFill: true, aroma: false, nightLight: false, autoOff: true, remote: false },
    pros: ["Riempimento dall'alto: si versa e basta", "Cinque litri con dosaggio a rotella e serbatoio trasparente", "28 dB dichiarati, pensato per restare accesso di notte", "Spegnimento automatico quando l'acqua finisce"],
    cons: ["Niente igrometro: nessuna regolazione automatica", "Gli oli essenziali si sentono appena", "Ingombro superiore a un modello da comodino"],
    buyIf: "Vuoi capienza e un riempimento comodo per una stanza media, restando silenzioso di notte.",
    avoidIf: "Cerchi un modello mini da comodino, la regolazione automatica, o soprattutto un diffusore di oli essenziali."},
  {
    id: 'bear-6l-topfill', v: 'umidificatori', brand: 'Bear', name: 'Umidificatore 6L Top Fill 28 dB',
    price: 44, quality: 8.1, checked: '2026-11-23',
    tagline: "Sei litri per una stanza grande, carico dall'alto",
    attrs: { tank: 6, type: 'ultrasuoni', mq: null, noise: 28, autonomy: 35, humidistat: false, warmMist: false, topFill: true, aroma: true, nightLight: false, autoOff: false, remote: false },
    pros: ["Sei litri: autonomia oltre la singola notte", "Carico dall'alto, nessun serbatoio da capovolgere", "28 dB dichiarati e nessuna spia fastidiosa", "Serbatoio trasparente per leggere il livello a occhio"],
    cons: ["Voluminoso e pesante da spostare quando è pieno", "Niente igrometro automatico", "Essenze quasi impercettibili"],
    buyIf: "Devi trattare un soggiorno o una camera grande e vuoi autonomia oltre la notte con un riempimento semplice.",
    avoidIf: "Hai un mobile stretto, devi spostarlo spesso, o vuoi la regolazione automatica dell'umidità."},
  {
    id: 'dreo-6l-camera', v: 'umidificatori', brand: 'Dreo', name: 'Umidificatore 6L da Camera',
    price: 100, quality: 8.3, checked: '2026-11-23',
    tagline: "Sei litri gestiti dall'app, per stanze dove l'aria è molto secca",
    attrs: { tank: 6, type: 'ultrasuoni', mq: null, noise: null, autonomy: 60, humidistat: false, warmMist: false, topFill: false, aroma: false, nightLight: false, autoOff: false, remote: true },
    pros: ["Sei litri e fino a 60 ore dichiarate", "Comando da app, utile per accenderlo prima di rientrare", "Display spegnibile per la notte", "Nebbia regolabile su più livelli"],
    cons: ["Il sensore interno legge più umido del reale: meglio un igrometro a parte", "In saloni molto ampi l'effetto resta limitato", "Fascia di prezzo alta e ingombro notevole"],
    buyIf: "Hai una stanza con aria davvero secca e vuoi capienza, lunga autonomia e comando da app.",
    avoidIf: "Ti serve un apparecchio piccolo o economico, o vuoi fidarti della lettura dell'umidità mostrata dall'apparecchio stesso."},
  {
    id: 'megawise-topfill-3-5l-fredda', v: 'umidificatori', brand: 'MegaWise', name: 'Top Fill 3,5L Nebbia Fredda',
    price: 68, quality: 7.8, checked: '2026-11-23',
    tagline: "Tre litri e mezzo con carico dall'alto, semplice e silenzioso",
    attrs: { tank: 3.5, type: 'ultrasuoni', mq: null, noise: null, autonomy: null, humidistat: false, warmMist: false, topFill: true, aroma: true, nightLight: false, autoOff: true, remote: false },
    pros: ["Carico dall'alto: si versa senza smontare nulla", "Silenzioso, adatto alle stanze piccole", "Spegnimento automatico a secco", "Luce usabile come lucina notturna"],
    cons: ["La nebbia è evidente solo al livello massimo", "La luce non si fissa su un colore singolo", "Niente igrometro automatico"],
    buyIf: "Vuoi un tre litri e mezzo comodo da riempire e silenzioso per una stanza piccola o la camera.",
    avoidIf: "Ti serve un'erogazione abbondante anche ai livelli bassi, o la regolazione automatica dell'umidità."},
  {
    id: 'livatro-3l-vapore-caldo', v: 'umidificatori', brand: 'Livatro', name: 'Umidificatore 3L Vapore Caldo Top Fill',
    price: 123, quality: 8, checked: '2026-11-23',
    tagline: 'Vapore caldo: l\'acqua bolle, e questo cambia l\'igiene',
    attrs: { tank: 3, type: 'vapore-caldo', mq: null, noise: null, autonomy: null, humidistat: false, warmMist: true, topFill: true, aroma: false, nightLight: false, autoOff: false, remote: false },
    pros: ['L\'acqua bolle: nessun batterio nella nebbia e niente polvere bianca sui mobili', 'Vapore caldo: in camera d\'inverno non raffredda l\'ambiente come la nebbia fredda', 'Riempimento dall\'alto: versi l\'acqua senza smontare il serbatoio'],
    cons: ['Consuma molta più corrente di un ultrasuoni: la bolletta se ne accorge se lo tieni acceso tutte le notti', 'Tre litri a vapore caldo durano meno di tre litri a freddo, e la resistenza va decalcificata'],
    buyIf: 'Vuoi la nebbia più igienica possibile in camera, e il consumo non è la tua priorità.',
    avoidIf: 'Lo terrai acceso ogni notte e guardi ai consumi: lì conviene un ultrasuoni.'
  },
  {
    id: 'cecotec-breezecare-3500-warm', v: 'umidificatori', brand: 'Cecotec', name: 'BreezeCare 3500 Warm',
    price: 53, quality: 7.6, checked: '2026-11-23',
    tagline: "Vapore caldo e freddo di un marchio strutturato, con un igrostato che delude",
    attrs: { tank: null, type: 'vapore-caldo', mq: 35, noise: null, autonomy: 22, humidistat: false, warmMist: true, topFill: false, aroma: false, nightLight: false, autoOff: false, remote: false },
    pros: ["Nebbia sia calda che fredda, su più velocità", "Copertura dichiarata fino a 35 metri quadri", "Praticamente silenzioso anche di notte", "Marchio con assistenza raggiungibile"],
    cons: ["La regolazione dell'umidità non mantiene una soglia impostata", "Struttura a incastri appoggiati: si separa se urtata", "Valutazione nella media e qualche guasto precoce segnalato", "Il vapore caldo alza i consumi"],
    buyIf: "Vuoi provare il vapore caldo di un marchio con assistenza strutturata, spendendo poco.",
    avoidIf: "Ti serve davvero impostare una percentuale di umidità da mantenere, o cerchi il modello più solido della categoria."},
  {
    id: 'miko-nebbia-fresca-calda', v: 'umidificatori', brand: 'Miko', name: 'Umidificatore Nebbia Fresca e Calda',
    price: 122, quality: 8, checked: '2026-11-23',
    tagline: 'Ibrido caldo/freddo con controlli avanzati',
    attrs: { tank: null, type: 'ibrido', mq: null, noise: null, autonomy: null, humidistat: false, warmMist: true, topFill: false, aroma: false, nightLight: false, autoOff: false, remote: false },
    pros: ['Nebbia sia fredda sia calda, scegli in base alla stagione', 'Controlli avanzati e umidità regolabile', '4,2 stelle su oltre 1.300 recensioni'],
    cons: ['Prezzo di fascia alta', 'Pulizia più impegnativa (ha la parte riscaldante)'],
    buyIf: 'Vuoi un ibrido completo caldo/freddo con regolazione fine.',
    avoidIf: 'Vuoi semplicità e spesa contenuta.'
  },
  {
    id: 'ac-infinity-cloudforge-t3', v: 'umidificatori', brand: 'AC Infinity', name: 'CloudForge T3 4,5L per Piante',
    price: 109, quality: 8.4, checked: '2026-11-23',
    tagline: 'Fatto per le piante: nebbia programmabile su 4,5 litri',
    attrs: { tank: 4.5, type: 'ultrasuoni', mq: null, noise: null, autonomy: null, humidistat: false, warmMist: false, topFill: false, aroma: false, nightLight: false, autoOff: false, remote: false },
    pros: ['Nebbia programmabile per intensità e fasce orarie: l\'umidità costante che le piante tropicali chiedono', 'Quattro litri e mezzo: regge una giornata intera accanto a un gruppo di piante', 'Costruito per il lavoro continuo tipico della coltivazione indoor'],
    cons: ['In camera da letto paghi funzioni di programmazione che non userai', 'Costa più di un umidificatore domestico di pari capacità'],
    buyIf: 'Hai piante tropicali o un angolo verde che chiede umidità alta e stabile.',
    avoidIf: 'Devi solo alzare l\'umidità in camera da letto.'
  },
  {
    id: 'ac-infinity-cloudforge-t7', v: 'umidificatori', brand: 'AC Infinity', name: 'CloudForge T7 15L per Piante',
    price: 235, quality: 8.3, checked: '2026-11-23',
    tagline: 'Quindici litri: la taglia per una serra o una stanza di piante',
    attrs: { tank: 15, type: 'ultrasuoni', mq: null, noise: null, autonomy: null, humidistat: false, warmMist: false, topFill: false, aroma: false, nightLight: false, autoOff: false, remote: false },
    pros: ['Quindici litri: giorni di autonomia dove un modello domestico chiede rabbocchi quotidiani', 'Nebbia potente e programmabile: tiene l\'umidità alta e costante in un volume grande', 'Pensato per il lavoro continuo di una serra o di un armadio da coltivazione'],
    cons: ['Grande e costoso: in una stanza normale è sovradimensionato', 'La capacità si paga tutta, anche se ne usi una frazione'],
    buyIf: 'Devi umidificare una serra, una grow room o molte piante tropicali insieme.',
    avoidIf: 'Ti serve umidificare una camera o un soggiorno.'
  },
  {
    id: 'vivosun-5l-piante', v: 'umidificatori', brand: 'VIVOSUN', name: 'Umidificatore 5L per Piante',
    price: 80, quality: 8, checked: '2026-11-23',
    tagline: "Cinque litri pensati per le piante, gestiti dall'app",
    attrs: { tank: 5, type: 'ultrasuoni', mq: null, noise: 24, autonomy: 50, humidistat: false, warmMist: false, topFill: true, aroma: false, nightLight: false, autoOff: false, remote: true },
    pros: ["Cinque litri e fino a 50 ore dichiarate: pochi rabbocchi", "App curata e semplice da usare", "24 dB dichiarati: praticamente silenzioso", "Riempimento dall'alto"],
    cons: ["Il raccordo flessibile per il vapore è la parte meno riuscita", "Chiede acqua a basso residuo e pulizia regolare", "Qualche unità con ronzio dopo alcuni mesi"],
    buyIf: "Devi tenere stabile l'umidità per le tue piante o in una tenda da coltivazione, e vuoi comandarlo dall'app.",
    avoidIf: "Lo cerchi soprattutto per dormire meglio in camera: lì contano altre cose, a partire dalla lettura dell'umidità ambiente."},
  {
    id: 'vivosun-9l-piante', v: 'umidificatori', brand: 'VIVOSUN', name: 'Umidificatore 9L per Piante',
    price: 120, quality: 8, checked: '2026-11-23',
    tagline: "Nove litri: per molte piante o per un ambiente che resta secco a lungo",
    attrs: { tank: 9, type: 'ultrasuoni', mq: null, noise: 24, autonomy: 60, humidistat: false, warmMist: false, topFill: false, aroma: false, nightLight: false, autoOff: false, remote: true },
    pros: ["Nove litri e fino a 60 ore dichiarate", "Comando da app", "24 dB dichiarati, silenzioso in funzione", "Capienza che regge giorni senza rabbocchi"],
    cons: ["Tubetto di diffusione poco convincente", "Sovradimensionato per una camera da letto", "Qualche segnalazione di ronzio dopo alcuni mesi"],
    buyIf: "Hai molte piante o un ambiente che resta secco per giorni e vuoi la massima autonomia della linea.",
    avoidIf: "Ti serve un umidificatore da camera: qui capienza e ingombro sono pensati per altro."},
  {
    id: 'philips-3000-45mq', v: 'umidificatori', brand: 'Philips', name: 'Serie 3000 fino a 45 m²',
    price: 90, quality: 8.5, checked: '2026-11-23',
    tagline: 'Dichiarato fino a 45 m² con nebbia invisibile e 33 dB',
    attrs: { tank: null, type: 'ultrasuoni', mq: 45, noise: 33, autonomy: null, humidistat: false, warmMist: false, topFill: false, aroma: false, nightLight: false, autoOff: false, remote: false },
    pros: ['Dichiarato fino a 45 m²: copre una zona giorno, dove i modelli da camera non arrivano', '33 dB: resta silenzioso in un ambiente dove si vive, non solo in camera', 'Umidità diffusa invisibile: niente nebbia che bagna i mobili né polvere di calcare'],
    cons: ['Il filtro è un materiale di consumo: va sostituito, e la spesa è ricorrente', 'Fascia di prezzo alta rispetto a un ultrasuoni di pari capacità'],
    buyIf: 'Devi umidificare un ambiente grande in modo igienico e senza depositi sui mobili.',
    avoidIf: 'Cerchi la spesa minima o non vuoi pensare ai filtri di ricambio.'
  },
  {
    id: 'philips-hu4803-nanocloud', v: 'umidificatori', brand: 'Philips', name: 'HU4803 NanoCloud',
    price: 144, quality: 8.1, checked: '2026-11-23',
    tagline: 'Il Philips compatto NanoCloud, nebbia igienica',
    attrs: { tank: null, type: 'ultrasuoni', mq: 25, noise: null, autonomy: null, humidistat: false, warmMist: false, topFill: false, aroma: false, nightLight: false, autoOff: false, remote: false },
    pros: ['Tecnologia NanoCloud: nebbia più igienica, niente alone bianco', 'Compatto e silenzioso, marchio Philips', 'Oltre 1.600 recensioni'],
    cons: ['Serbatoio piccolo: autonomia limitata', 'Filtro da sostituire periodicamente'],
    buyIf: 'Vuoi un Philips compatto e igienico per una stanza piccola o la camera.',
    avoidIf: 'Vuoi lunga autonomia o tanta capacità.'
  },
  {
    id: 'maxcio-2-5l-smart', v: 'umidificatori', brand: 'Maxcio', name: 'Umidificatore Smart 2,5L',
    price: 44, quality: 7.6, checked: '2026-11-23',
    tagline: 'Smart WiFi economico da 2,5L',
    attrs: { tank: 2.5, type: 'ultrasuoni', mq: null, noise: 28, autonomy: null, humidistat: false, warmMist: false, topFill: false, aroma: false, nightLight: false, autoOff: false, remote: false },
    pros: ['Controllo smart WiFi/app a prezzo basso', '2,5L per una stanza media', '4,2 stelle su quasi 900 recensioni'],
    cons: ['Marchio minore', 'Senza nebbia calda'],
    buyIf: 'Vuoi le funzioni smart (app, vocale) spendendo poco.',
    avoidIf: 'Vuoi un marchio noto o la nebbia calda.'
  },
  {
    id: 'xiaomi-humidifier-2-lite', v: 'umidificatori', brand: 'Xiaomi', name: 'Smart Humidifier 2 Lite 4L',
    price: 30, quality: 8, checked: '2026-11-23',
    tagline: 'Xiaomi smart 4L, semplice e ben fatto',
    attrs: { tank: 4, type: 'ultrasuoni', mq: null, noise: 38, autonomy: 30, humidistat: false, warmMist: false, topFill: true, aroma: false, nightLight: false, autoOff: false, remote: false },
    pros: ['4L smart con app Mi Home, a prezzo contenuto', 'Design pulito e silenzioso, marchio affidabile', 'Facile da usare e integrare con la smart home'],
    cons: ['Nebbia fredda, niente igrometro di precisione', 'App a volte macchinosa'],
    buyIf: 'Hai la smart home Xiaomi o vuoi un 4L smart e ben fatto a buon prezzo.',
    avoidIf: 'Vuoi nebbia calda o regolazione dell\'umidità precisa.'
  },
  {
    id: 'vankaa-5l-bambini-topfill', v: 'umidificatori', brand: 'Vankaa', name: 'Umidificatore 5L Bambini Top Fill',
    price: 35, quality: 7.7, checked: '2026-11-23',
    tagline: '5 litri per la cameretta, riempimento dall\'alto, economico',
    attrs: { tank: 5, type: 'ultrasuoni', mq: null, noise: 28, autonomy: null, humidistat: false, warmMist: false, topFill: true, aroma: false, nightLight: false, autoOff: false, remote: false },
    pros: ['5L con riempimento dall\'alto a prezzo basso', 'Pensato per la cameretta, con aromaterapia', 'Buona autonomia per la capacità'],
    cons: ['Marchio poco noto, recensioni ancora poche', 'Senza igrometro automatico'],
    buyIf: 'Vuoi tanta capacità per la cameretta spendendo poco.',
    avoidIf: 'Preferisci un marchio consolidato con molte recensioni.'
  },
  {
    id: 'raydrop-3l-camera', v: 'umidificatori', brand: 'raydrop', name: 'Umidificatore 3L da Camera',
    price: 40, quality: 7.9, checked: '2026-11-23',
    tagline: '3 litri essenziale e ben valutato',
    attrs: { tank: 3, type: 'ultrasuoni', mq: null, noise: null, autonomy: null, humidistat: false, warmMist: false, topFill: false, aroma: false, nightLight: true, autoOff: false, remote: false },
    pros: ['3L semplice e silenzioso per la camera', '4,5 stelle: valutazione molto alta', 'Prezzo contenuto'],
    cons: ['Recensioni ancora poche', 'Funzioni essenziali, senza igrometro'],
    buyIf: 'Vuoi un 3L semplice e ben valutato per la camera, senza spendere molto.',
    avoidIf: 'Vuoi funzioni smart o regolazione automatica.'
  },
  {
    id: 'chivalz-6l-topfill', v: 'umidificatori', brand: 'Chivalz', name: 'Umidificatore 6L Top Fill',
    price: 43, quality: 7.8, checked: '2026-11-23',
    tagline: '6 litri economico con riempimento dall\'alto',
    attrs: { tank: 6, type: 'ultrasuoni', mq: null, noise: 26, autonomy: 50, humidistat: false, warmMist: false, topFill: true, aroma: false, nightLight: false, autoOff: true, remote: false },
    pros: ['6L con riempimento dall\'alto a prezzo basso', '4,5 stelle sulle prime recensioni', 'Buona autonomia per ambienti medio-grandi'],
    cons: ['Marchio nuovo, poche recensioni', 'Senza igrometro automatico'],
    buyIf: 'Vuoi 6L e riempimento comodo spendendo poco.',
    avoidIf: 'Preferisci un marchio consolidato.'
  },
);

/* ============================ TERMOCOPERTE (dic 2026, dati reali PA-API + recensioni amazon.it) ============================ */
window.PRODUCTS.push(
  {
    id: 'imetec-scaldasonno-adapto-singolo-cotone', v: 'termocoperte', brand: 'Imetec', name: 'Scaldasonno Adapto Scaldaletto singolo cotone',
    price: 69.99, quality: 9, checked: '2026-11-26',
    tagline: 'Cotone sulla pelle e sei temperature, per il tuo lato del letto',
    attrs: { tipo: 'scaldaletto', formato: 'singolo', dim: '150x80', zones: 1, levels: 6, autoStop: null, overheat: null, washable: null, power: null, material: 'cotone' },
    pros: ['Tessuto in cotone: traspira e resta piacevole al contatto, al contrario del sintetico', 'Sei livelli: scaldi forte prima di coricarti e tieni un tepore basso durante la notte', 'Scalda il letto invece della stanza: mezz\'ora di scaldaletto costa una frazione di una notte di termosifoni'],
    cons: ['Costa più di uno scaldaletto sintetico generico, e la differenza la fa il tessuto', 'È un singolo 150x80: su un matrimoniale copre solo un lato'],
    buyIf: 'Dormi da solo, o vuoi scaldare il tuo lato senza riscaldare tutta la camera.',
    avoidIf: 'Devi coprire un letto a due piazze, o cerchi la spesa minima.'
  },
  {
    id: 'imetec-scaldasonno-adapto-matrimoniale-lana', v: 'termocoperte', brand: 'Imetec', name: 'Scaldasonno Adapto Scaldaletto matrimoniale lana merino',
    price: 139.99, quality: 8.8, checked: '2026-11-26',
    tagline: 'Matrimoniale in lana merino con due zone: ognuno regola il suo lato',
    attrs: { tipo: 'scaldaletto', formato: 'matrimoniale', dim: '150x160', zones: 2, levels: null, autoStop: true, overheat: null, washable: null, power: null, material: 'lana merino' },
    pros: ['Due zone con comandi separati: ciascuno sceglie il proprio livello, utile quando uno dei due è più freddoloso', 'Lana merino: traspira e dà un caldo asciutto, non la sensazione chiusa del sintetico', 'Timer di autospegnimento: non resta accesa tutta la notte se vi addormentate'],
    cons: ['Fascia alta: su uno scaldaletto la differenza di prezzo con un sintetico si sente', 'La lana merino va lavata con cura, meno pratica di un sintetico da lavatrice'],
    buyIf: 'Dormite in due con esigenze di caldo diverse e volete materiale e comandi all\'altezza.',
    avoidIf: 'Dormi da solo, o cerchi qualcosa di economico da buttare in lavatrice senza pensieri.'
  },
  {
    id: 'imetec-scaldasonno-adapto-maxi-195x165', v: 'termocoperte', brand: 'Imetec', name: 'Scaldasonno Adapto Scaldaletto matrimoniale maxi 195x165',
    price: 169.99, quality: 8.6, checked: '2026-11-26',
    tagline: 'Misura maxi 195x165: copre il letto grande per intero',
    attrs: { tipo: 'scaldaletto', formato: 'maxi', dim: '195x165', zones: 2, levels: 6, autoStop: null, overheat: null, washable: null, power: null, material: 'sintetico anallergico' },
    pros: ['195x165: copre per intero anche i letti matrimoniali più grandi, dove le misure standard restano corte', 'Doppio comando con sei temperature per lato: ognuno regola la propria metà', 'Rivestimento trapuntato anallergico, un punto per chi è sensibile alla polvere'],
    cons: ['È il più costoso della selezione: si giustifica solo con un letto davvero grande', 'Su un matrimoniale standard la misura maxi avanza e resta appesa ai lati'],
    buyIf: 'Hai un letto king size e vuoi che lo scaldaletto lo copra tutto, con comandi separati.',
    avoidIf: 'Hai un matrimoniale normale: la misura standard costa meno e basta.'
  },
  {
    id: 'medisana-hu-665-coprimaterasso', v: 'termocoperte', brand: 'medisana', name: 'HU 665 Coprimaterasso termico singolo',
    price: 24.95, quality: 8.3, checked: '2026-11-26',
    tagline: 'Scaldaletto singolo essenziale, con le sicurezze che contano davvero',
    attrs: { tipo: 'scaldaletto', formato: 'singolo', dim: '150x80', zones: 1, levels: 3, autoStop: true, overheat: true, washable: true, power: null, material: 'pile' },
    pros: ['Spegnimento automatico e protezione dal surriscaldamento: le due sicurezze che servono su un apparecchio che dorme con te', 'Lavabile: a fine stagione lo metti in lavatrice senza pensieri', 'Scalda il letto e non la stanza: mezz\'ora prima di coricarsi costa una frazione di una notte di termosifoni'],
    cons: ['Tre soli livelli di temperatura: la regolazione è grossolana', 'Tessuto in pile sintetico: pratico, meno piacevole del cotone a contatto con la pelle'],
    buyIf: 'Vuoi provare uno scaldaletto per il tuo lato del letto senza complicazioni.',
    avoidIf: 'Dormite in due su un matrimoniale, o cerchi cotone e una regolazione fine.'
  },
  {
    id: 'innoliving-inn-767-scaldaletto', v: 'termocoperte', brand: 'Innoliving', name: 'INN-767 Scaldaletto una piazza e mezza',
    price: 31.25, quality: 7.6, checked: '2026-11-26',
    tagline: 'Una piazza e mezza: lo spazio che al singolo manca',
    attrs: { tipo: 'scaldaletto', formato: 'una-piazza-e-mezza', dim: '150x122', zones: 1, levels: null, autoStop: null, overheat: null, washable: null, power: null, material: 'sintetico' },
    pros: ['Misura 150x122: copre davvero un letto a una piazza e mezza, dove un singolo resta corto', 'Semplice da usare: un comando, nessun menu, scalda e basta', 'Scalda il letto invece della stanza: la via meno costosa per andare a dormire al caldo'],
    cons: ['Scheda essenziale: il numero di livelli non è dichiarato con chiarezza', 'Tessuto sintetico: niente cotone né lana a contatto con la pelle'],
    buyIf: 'Hai un letto a una piazza e mezza e vuoi la spesa minima.',
    avoidIf: 'Ti serve un matrimoniale con due zone, o vuoi un tessuto naturale.'
  },
  {
    id: 'tlgreen-scaldaletto-matrimoniale-100w', v: 'termocoperte', brand: 'TLGREEN', name: 'Scaldaletto matrimoniale 100W lavabile',
    price: 47.49, quality: 7.7, checked: '2026-11-26',
    tagline: 'Matrimoniale lavabile in lavatrice a meno di 50 €',
    attrs: { tipo: 'scaldaletto', formato: 'matrimoniale', dim: '187x139', zones: 1, levels: 6, autoStop: true, overheat: null, washable: true, power: 100, material: 'coral fleece' },
    pros: ['Matrimoniale sotto i 50 €: copre entrambi i lati senza arrivare alla fascia Imetec', 'Lavabile in lavatrice e con spegnimento automatico: pratico e sicuro', '6 temperature e 4,3 stelle su oltre 1.400 recensioni'],
    cons: ['Comando unico: niente due zone separate per i due lati', 'Marchio meno noto dei big, tessuto sintetico in coral fleece'],
    buyIf: 'Vuoi un matrimoniale economico, lavabile in lavatrice, e vi va bene la stessa temperatura per tutti e due.',
    avoidIf: 'Volete regolare i due lati in modo indipendente o preferite un marchio storico.'
  },
  {
    id: 'redkey-scaldaletto-matrimoniale-7-temp', v: 'termocoperte', brand: 'REDKEY', name: 'Scaldaletto matrimoniale 7 temperature',
    price: 48.44, quality: 7.4, checked: '2026-11-26',
    tagline: 'Matrimoniale con 7 livelli e spegnimento automatico',
    attrs: { tipo: 'scaldaletto', formato: 'matrimoniale', dim: '170x150', zones: 1, levels: 7, autoStop: true, overheat: null, washable: true, power: null, material: 'flanella' },
    pros: ['7 livelli di temperatura: la regolazione più fine tra i matrimoniali economici della selezione', 'Spegnimento automatico e lavabile: le comodità che cerchi nell\'uso quotidiano', '4,2 stelle su quasi 1.200 recensioni'],
    cons: ['Comando singolo, non due zone', 'Marchio di import, finitura più semplice dei modelli di marca'],
    buyIf: 'Vuoi un matrimoniale economico con tanta scelta di temperatura, lavabile e con autospegnimento.',
    avoidIf: 'Cercate due zone separate o un marchio consolidato.'
  },
  {
    id: 'cecotec-thermalunder-doppio', v: 'termocoperte', brand: 'Cecotec', name: 'HeatConfort ThermalUnder Doppio',
    price: 47.9, quality: 7.5, checked: '2026-11-26',
    tagline: 'Matrimoniale Cecotec con autospegnimento e 6 livelli',
    attrs: { tipo: 'scaldaletto', formato: 'matrimoniale', dim: '160x140', zones: 1, levels: 6, autoStop: true, overheat: null, washable: null, power: null, material: 'sintetico' },
    pros: ['4,4 stelle: tra le valutazioni più alte dei matrimoniali economici', 'Spegnimento automatico e 6 livelli di temperatura', 'Marchio Cecotec con rete di assistenza, raro sotto i 50 €'],
    cons: ['Recensioni ancora poche (circa 180) rispetto ai best seller storici', 'Comando unico, non a doppia zona'],
    buyIf: 'Vuoi un matrimoniale economico di un marchio strutturato, con autospegnimento e buona valutazione.',
    avoidIf: 'Ti rassicura solo un prodotto con migliaia di recensioni, o vuoi le due zone separate.'
  },
  {
    id: 'imetec-caldoplaid-velvet-square', v: 'termocoperte', brand: 'Imetec', name: 'CaldoPlaid Velvet Square Coperta riscaldante',
    price: 59.99, quality: 8.7, checked: '2026-11-26',
    tagline: 'La coperta che si mette addosso: velluto, sei temperature, lavabile',
    attrs: { tipo: 'plaid', formato: 'plaid-singolo', dim: '150x95', zones: 1, levels: 6, autoStop: true, overheat: null, washable: true, power: null, material: 'velluto' },
    pros: ['Scalda te e non l\'ambiente: due ore sul divano senza toccare il riscaldamento di casa', 'Velluto morbido con sei temperature e timer: si regola come serve e si spegne da sola', 'Lavabile in lavatrice, cosa non banale per una coperta che usi tutte le sere'],
    cons: ['È un plaid da 150x95: non copre un letto matrimoniale', 'Costa più di una coperta normale, e il motivo è l\'elettronica dentro'],
    buyIf: 'Vuoi scaldarti sul divano la sera senza accendere i termosifoni.',
    avoidIf: 'Ti serve scaldare il letto sotto le lenzuola: lì serve uno scaldaletto.'
  },
  {
    id: 'imetec-caldoplaid-elegance-180x140', v: 'termocoperte', brand: 'Imetec', name: 'CaldoPlaid Elegance Coperta riscaldante 180x140',
    price: 79.97, quality: 8.5, checked: '2026-11-26',
    tagline: 'Il plaid riscaldante grande: 180x140, double face, anche in due sul divano',
    attrs: { tipo: 'plaid', formato: 'plaid-matrimoniale', dim: '180x140', zones: 1, levels: 6, autoStop: null, overheat: null, washable: true, power: null, material: 'double face' },
    pros: ['4,6 stelle su oltre 1.500 recensioni: tra i plaid riscaldanti più apprezzati', 'Misura grande 180x140: ci stai sotto in due sul divano, o avvolto per intero', 'Tessuto double face e 6 temperature, lavabile'],
    cons: ['Fascia alta per un plaid: quasi 80 €', 'Comando unico: a due sotto la stessa coperta avete la stessa temperatura'],
    buyIf: 'Vuoi una coperta riscaldante grande e bella da divano, da usare anche in due.',
    avoidIf: 'Ti basta scaldare una persona o vuoi spendere meno.'
  },
  {
    id: 'beurer-termocoperta-waffle', v: 'termocoperte', brand: 'Beurer', name: 'Termocoperta Waffle leggera',
    price: 44.99, quality: 7.7, checked: '2026-11-26',
    tagline: 'Plaid leggero made in Europe, design a nido d\'ape',
    attrs: { tipo: 'plaid', formato: 'plaid-singolo', dim: null, zones: 1, levels: 3, autoStop: null, overheat: true, washable: true, power: null, material: 'waffle' },
    pros: ['Marchio Beurer, specialista tedesco del calore: cura costruttiva e sicurezza', 'Design a nido d\'ape leggero e lavabile a 30°: più coperta estetica che plaid pesante', 'Sistema di sicurezza integrato e 4,4 stelle sulle prime recensioni'],
    cons: ['Solo 3 livelli di temperatura', 'Recensioni ancora poche (circa 140), prodotto recente'],
    buyIf: 'Vuoi un plaid riscaldante leggero e curato di un marchio specializzato, più da appoggiare che da avvolgere.',
    avoidIf: 'Cerchi tante regolazioni di temperatura o una coperta grande e avvolgente.'
  },
  {
    id: 'coperta-riscaldante-matrimoniale-130x160', v: 'termocoperte', brand: 'Generico', name: 'Coperta riscaldante matrimoniale 130x160',
    price: 32.99, quality: 7.6, checked: '2026-11-26',
    tagline: 'Il plaid riscaldante economico: matrimoniale 130x160 a 33 €',
    attrs: { tipo: 'plaid', formato: 'plaid-matrimoniale', dim: '130x160', zones: 1, levels: 4, autoStop: true, overheat: null, washable: null, power: null, material: 'flanella' },
    pros: ['4,4 stelle su oltre 800 recensioni a soli 33 €: il modo più economico per una coperta riscaldante grande', 'Misura 130x160: buona per il divano o appoggiata sul letto, anche in due', 'Spegnimento automatico e 4 impostazioni di tempo e temperatura'],
    cons: ['Marchio generico senza nome noto', 'Finitura e materiali basici, da prodotto entry level'],
    buyIf: 'Vuoi provare una coperta riscaldante grande spendendo il minimo, per il divano o sopra il letto.',
    avoidIf: 'Vuoi un marchio riconosciuto o materiali e rifiniture di fascia alta.'
  },
);

window.PRODUCTS.push(
{
 "id": "ecoflow-river-2",
 "v": "power-station",
 "brand": "EcoFlow",
 "name": "RIVER 2 256Wh",
 "price": 189,
 "quality": 8.5,
 "checked": "2026-11-30",
 "tagline": "La piccola che ha definito la categoria: leggera, si ricarica in 1 ora",
 "attrs": {
  "wh": 256,
  "wout": 300,
  "chem": "LiFePO4",
  "solar": true,
  "ups": true
 },
 "pros": [
  "256Wh e 300W (600W in X-Boost) bastano per telefoni, laptop, router e piccoli elettrodomestici in campeggio",
  "Ricarica da 0 a 100% in circa 1 ora, tra le più veloci della fascia",
  "Batteria LiFePO4 da ~3.000 cicli e oltre 1.400 recensioni a 4,4 stelle: affidabilità provata"
 ],
 "cons": [
  "300W continui non reggono phon, bollitori o fornelli elettrici",
  "256Wh si esauriscono in fretta se alimenti qualcosa di impegnativo"
 ],
 "buyIf": "Vuoi la power station leggera e versatile per campeggio, lavoro all'aperto o blackout brevi, senza spendere troppo.",
 "avoidIf": "Devi far girare elettrodomestici potenti o tenere acceso un frigo per ore: qui serve più capacità e più watt."
},
{
 "id": "ecoflow-river-2-max",
 "summary": "La RIVER 2 Max dichiara 512 Wh di capacità e 500 Watt continui in uscita, con punte fino a 1000 Watt: tanto da coprire un weekend in camper fra luci, frigo portatile e ricariche, o qualche ora di blackout sugli apparecchi che contano davvero. Le celle sono LiFePO4, la chimica che accetta molti più cicli di carica prima di perdere capacità. Si ricarica in circa un'ora dalla presa, accetta il pannello solare e la funzione UPS fa da rete di sicurezza per quello che hai attaccato quando la corrente salta.",
 "v": "power-station",
 "brand": "EcoFlow",
 "name": "RIVER 2 Max 512Wh",
 "price": 399,
 "quality": 8.5,
 "checked": "2026-11-30",
 "tagline": "512 Wh e 500 Watt continui, in un formato che si porta a mano",
 "attrs": {
  "wh": 512,
  "wout": 500,
  "chem": "LiFePO4",
  "solar": true,
  "ups": true
 },
 "pros": [
   "512 Wh con 500 Watt continui e punte dichiarate fino a 1000: copre luci, frigo portatile e ricariche",
   "Ricarica dichiarata in circa un'ora dalla presa di casa",
   "Celle LiFePO4, che reggono molti più cicli di carica delle litio-ioni classiche",
   "Ingresso solare e funzione UPS: la ricarichi in campeggio e fa da riserva quando manca la corrente"
  ],
 "cons": [
   "500 Watt continui restano sotto la soglia di forno, phon e piastre a induzione: i grandi elettrodomestici non li accendi",
   "Capacità da 512 Wh: in un blackout lungo copre qualche ora, non una giornata intera di casa",
   "Il peso non è dichiarato: quanto sia davvero comoda da spostare spesso dalla scheda non si capisce"
  ],
 "buyIf": "Ti serve corrente dove non ci sono prese, in camper o all'aperto, e deve reggere qualche ora fra frigo portatile, luci e ricariche.",
 "avoidIf": "Devi solo tenere vivi telefono e tablet in viaggio: ti porteresti dietro una capacità che non useresti."
},
{
 "id": "ecoflow-river-2-pro",
 "summary": "Batteria portatile da 768 wattora con 800 watt continui in uscita e tre prese da 230 volt, quindi puoi tenere attaccate più cose insieme invece di scegliere ogni volta quale. La chimica è LiFePO4, quella che regge molti più cicli di ricarica rispetto alle litio tradizionali. Il produttore dichiara la ricarica piena in circa settanta minuti e la funzione UPS, che tiene in vita quello che hai collegato nel momento in cui salta la corrente. L'ingresso solare c'è, il pannello si compra a parte.",
 "v": "power-station",
 "brand": "EcoFlow",
 "name": "RIVER 2 Pro 768Wh",
 "price": 499,
 "quality": 8.5,
 "checked": "2026-11-30",
 "tagline": "768 wattora e 800 watt continui, distribuiti su tre prese",
 "attrs": {
  "wh": 768,
  "wout": 800,
  "chem": "LiFePO4",
  "acout": 3,
  "solar": true,
  "ups": true
 },
 "pros": [
   "800 watt continui su tre prese: più apparecchi di media potenza alimentati insieme",
   "Batteria LiFePO4, costruita per durare molti più cicli di una litio tradizionale",
   "Ricarica piena dichiarata in circa settanta minuti",
   "Funzione UPS: quando manca la corrente quello che hai collegato non si spegne",
   "Ingresso per pannello solare già previsto"
  ],
 "cons": [
   "800 watt continui sono un tetto vero: phon, bollitori e forni elettrici restano fuori",
   "768 wattora: con un carico da qualche centinaio di watt si ragiona in ore, non in giornate",
   "L'inserzione la descrive come non utilizzata ma con difetti di confezionamento, quindi la scatola può arrivare malmessa",
   "Il pannello solare non è incluso"
  ],
 "buyIf": "Vuoi tenere accesi più apparecchi di media potenza insieme, in camper o durante un blackout, senza arrivare a una batteria che si sposta in due.",
 "avoidIf": "Devi far partire un phon, un bollitore o una piastra: sopra gli 800 watt continui questa non ci arriva."
},
{
 "id": "ecoflow-delta-3-classic",
 "summary": "Con 1800 watt continui e 3600 di picco dichiarati si supera la soglia che separa le batterie da campeggio da quelle che fanno girare la casa: phon, bollitore e microonde partono. La capacità è di 1024 wattora, dimensionata per un blackout serio o per un fine settimana lungo fuori rete. Il produttore dichiara la ricarica piena in circa un'ora e un'uscita USB-C da 100 watt, che alimenta un portatile senza il suo alimentatore. Chimica LiFePO4, ingresso solare e funzione UPS completano il quadro.",
 "v": "power-station",
 "brand": "EcoFlow",
 "name": "DELTA 3 Classic 1024Wh",
 "price": 499,
 "quality": 9,
 "checked": "2026-11-30",
 "tagline": "1024 wattora e 1800 watt continui: la soglia dove gli elettrodomestici partono davvero",
 "attrs": {
  "wh": 1024,
  "wout": 1800,
  "chem": "LiFePO4",
  "usbc": 100,
  "solar": true,
  "ups": true
 },
 "pros": [
   "1800 watt continui e 3600 di picco: partono anche gli apparecchi con resistenza, non solo l'elettronica",
   "1024 wattora di capacità, per un blackout lungo o un weekend fuori rete",
   "Ricarica piena dichiarata in circa un'ora",
   "USB-C da 100 watt: il portatile si alimenta direttamente, senza alimentatore",
   "LiFePO4 con ingresso solare e funzione UPS"
  ],
 "cons": [
   "1024 wattora contro 1800 watt di uscita: a pieno carico l'autonomia si misura in decine di minuti, non in ore",
   "La scheda non dichiara il peso, ma una batteria da un chilowattora è un oggetto da spostare, non da mettere nello zaino",
   "Per ricaricare al sole il pannello va comprato a parte"
  ],
 "buyIf": "Vuoi che durante un blackout continuino ad andare anche gli apparecchi con resistenza, dal bollitore al microonde, e non solo telefoni e portatili.",
 "avoidIf": "Ti basta tenere vivi telefono e laptop per un weekend: questa potenza non la useresti mai e te la porteresti dietro lo stesso."
},
{
 "id": "ecoflow-delta-3-plus",
 "v": "power-station",
 "brand": "EcoFlow",
 "name": "DELTA 3 Plus 1024Wh",
 "price": 749,
 "quality": 9,
 "checked": "2026-11-30",
 "tagline": "Un kilowattora che puoi far crescere, con la funzione UPS di serie",
 "attrs": {
  "wh": 1024,
  "wout": 1800,
  "chem": "LiFePO4",
  "solar": true,
  "ups": true,
  "expand": true
 },
 "pros": [
  "Capacità espandibile con batterie supplementari: cresce invece di diventare piccola",
  "1.800 W continui: regge elettrodomestici veri, non solo l'elettronica",
  "Funzione UPS: se salta la corrente, quello che è collegato non si spegne",
  "Celle LiFePO4, la chimica che regge molti più cicli di ricarica",
  "Ricarica completa in circa 56 minuti e gestione da app"
 ],
 "cons": [
  "Le batterie di espansione si comprano a parte e occupano altro spazio in casa o in camper",
  "Un kilowattora pesa: la sposti da una stanza all'altra, non te la porti in spalla a lungo",
  "Se non prevedi di espanderla né di usarla come gruppo di continuità, è più apparecchio di quello che ti serve"
 ],
 "buyIf": "Vuoi un kilowattora che potrai ingrandire in futuro e ti serve anche come gruppo di continuità per quello che non deve spegnersi.",
 "avoidIf": "Ti basta alimentare telefono e portatile per un weekend: questa è una taglia e un peso che non ti servono."
},
{
 "id": "ecoflow-delta-3-max",
 "v": "power-station",
 "brand": "EcoFlow",
 "name": "DELTA 3 Max 2048Wh",
 "price": 949,
 "quality": 8.5,
 "checked": "2026-11-30",
 "tagline": "2kWh e 2400W: backup da tutta casa in un corpo solo",
 "attrs": {
  "wh": 2048,
  "wout": 2400,
  "chem": "LiFePO4",
  "solar": true,
  "ups": true,
  "expand": true
 },
 "pros": [
  "2048Wh e 2400W (X-Boost) coprono un blackout lungo con elettrodomestici potenti",
  "Ricarica 0-80% in circa 51 minuti ed espandibile per capacità ancora maggiori",
  "LiFePO4 da migliaia di cicli: longevità da uso quotidiano"
 ],
 "cons": [
  "È pesante e ingombrante: un oggetto fisso più che portatile",
  "Prezzo impegnativo"
 ],
 "buyIf": "Vuoi un backup serio per tutta casa o per il camper vissuto, con potenza per quasi ogni elettrodomestico.",
 "avoidIf": "Cerchi qualcosa da portare in giro facilmente: qui conta la capacità, non la leggerezza."
},
{
 "id": "jackery-explorer-240-v2",
 "v": "power-station",
 "brand": "Jackery",
 "name": "Explorer 240 V2 256Wh",
 "price": 179,
 "quality": 7.5,
 "checked": "2026-11-30",
 "tagline": "La mini Jackery LiFePO4: compatta e facile da portare ovunque",
 "attrs": {
  "wh": 256,
  "wout": 300,
  "chem": "LiFePO4",
  "usbc": 100,
  "solar": true
 },
 "pros": [
  "256Wh e 300W in un formato leggero e maneggevole per campeggio e gite",
  "Passata alla batteria LiFePO4 (modello 2024): più cicli e più sicurezza",
  "USB-C da 100W per caricare il laptop e ricarica rapida in circa 1 ora"
 ],
 "cons": [
  "300W non reggono elettrodomestici potenti",
  "Capacità pensata per piccoli dispositivi, non per il frigo di casa"
 ],
 "buyIf": "Vuoi una mini power station affidabile e leggera di un marchio noto, per telefoni, laptop e piccoli dispositivi fuori casa.",
 "avoidIf": "Ti serve alimentare elettrodomestici o coprire un blackout lungo: sali di capacità."
},
{
 "id": "jackery-explorer-500-v2",
 "v": "power-station",
 "brand": "Jackery",
 "name": "Explorer 500 V2 512Wh",
 "price": 269,
 "quality": 8,
 "checked": "2026-11-30",
 "tagline": "512Wh con UPS e doppia USB-C: la media Jackery ben equilibrata",
 "attrs": {
  "wh": 512,
  "wout": 500,
  "chem": "LiFePO4",
  "usbc": 100,
  "acout": 2,
  "solar": true,
  "ups": true
 },
 "pros": [
  "512Wh e 500W (1000W di picco) per un weekend off-grid o un backup di qualche ora",
  "Funzione UPS ≤10ms e due prese CA più due USB-C",
  "Ricarica completa in circa 1,3 ore, batteria LiFePO4"
 ],
 "cons": [
  "500W continui restano sotto gli elettrodomestici da cucina più potenti",
  "Il marchio si paga un po' rispetto ai concorrenti cinesi a pari specifiche"
 ],
 "buyIf": "Vuoi la fascia media di un marchio affidabile, con UPS per i dispositivi delicati e autonomia da weekend.",
 "avoidIf": "Cerchi il massimo di Wh per euro: AFERIY e FOSSiBOT offrono più capacità alla stessa cifra."
},
{
 "id": "jackery-explorer-1000-v2",
 "v": "power-station",
 "brand": "Jackery",
 "name": "Explorer 1000 V2 1070Wh",
 "price": 449,
 "quality": 9,
 "checked": "2026-11-30",
 "tagline": "1070Wh e 1500W a un prezzo aggressivo: la 1kWh più amata",
 "attrs": {
  "wh": 1070,
  "wout": 1500,
  "chem": "LiFePO4",
  "usbc": 100,
  "solar": true,
  "ups": true
 },
 "pros": [
  "1070Wh e 1500W fanno girare la maggior parte degli elettrodomestici di casa",
  "4,7 stelle su oltre 400 recensioni: tra le valutazioni più alte della categoria",
  "Ricarica completa in circa 1 ora e gestione da app"
 ],
 "cons": [
  "Resta un oggetto pesante da spostare, non da trasportare a mano a lungo",
  "1500W non arrivano ai carichi più estremi (alcuni forni o bollitori grandi)"
 ],
 "buyIf": "Vuoi la 1kWh di riferimento per rapporto prezzo-affidabilità, per camper e blackout di casa.",
 "avoidIf": "Ti basta ricaricare piccoli dispositivi in campeggio: una power station da 250-500Wh costa e pesa molto meno."
},
{
 "id": "bluetti-elite-10-mini",
 "v": "power-station",
 "brand": "Bluetti",
 "name": "Elite 10 Mini 128Wh",
 "price": 129,
 "quality": 7.5,
 "checked": "2026-11-30",
 "tagline": "La più piccola con presa CA e UPS: sta in uno zaino",
 "attrs": {
  "wh": 128,
  "wout": 200,
  "chem": "LiFePO4",
  "solar": true,
  "ups": true
 },
 "pros": [
  "128Wh con presa CA da 200W e UPS da 10ms in un corpo minuscolo",
  "Batteria LiFePO4 anche sul modello più piccolo: sicurezza e durata",
  "Leggerissima: la porti davvero ovunque, zaino compreso"
 ],
 "cons": [
  "128Wh si esauriscono in fretta: è per telefoni, tablet e piccoli dispositivi",
  "200W non alimentano quasi nessun elettrodomestico"
 ],
 "buyIf": "Vuoi la power station più piccola e leggera possibile con una presa CA vera, per viaggi leggeri e dispositivi mobili.",
 "avoidIf": "Pensi di alimentare un frigo portatile o elettrodomestici: la capacità è troppo bassa."
},
{
 "id": "bluetti-elite-100-v2",
 "v": "power-station",
 "brand": "Bluetti",
 "name": "Elite 100 V2 1024Wh",
 "price": 499,
 "quality": 8.5,
 "checked": "2026-11-30",
 "tagline": "Un chilowattora e 1800 watt in un corpo piu' compatto del solito",
 "summary": "Milleventiquattro wattora con un inverter da 1800 watt continui, 3600 di picco, bastano a far girare gli elettrodomestici di casa durante un'interruzione, e le prese a 230 volt sono due, cosi' non devi scegliere quale apparecchio tenere acceso. Bluetti dichiara un ingombro inferiore del trentacinque per cento rispetto alla generazione precedente a pari capacita': resta una batteria da sollevare con due mani, ma occupa meno spazio nel bagagliaio o nel ripostiglio. C'e' la funzione gruppo di continuita' per gli apparecchi delicati, e la chimica e' LiFePO4, quella che regge molti cicli.",
 "attrs": {
  "wh": 1024,
  "wout": 1800,
  "chem": "LiFePO4",
  "acout": 2,
  "solar": true,
  "ups": true
 },
 "pros": [
  "1024 wattora e 1800 watt continui, 3600 di picco: tiene in piedi gli elettrodomestici di casa",
  "Due prese a 230 volt: alimenti due apparecchi insieme",
  "Dichiarata il trentacinque per cento piu' compatta della generazione precedente a pari capacita'",
  "Celle LiFePO4 e funzione gruppo di continuita' per router, NAS e computer"
 ],
 "cons": [
  "Compatta per la capacita', ma resta un oggetto pesante da spostare",
  "Per autonomie lunghe serve salire di taglia: su carichi alti un chilowattora si esaurisce in fretta"
 ],
 "buyIf": "Vuoi un chilowattora potente che occupi poco spazio, da tenere in casa o portare in camper.",
 "avoidIf": "Cerchi la massima autonomia possibile: con carichi importanti questa capacita' dura poche ore."
},
{
 "id": "bluetti-elite-200-v2",
 "v": "power-station",
 "brand": "Bluetti",
 "name": "Elite 200 V2 2073Wh",
 "price": 899,
 "quality": 9,
 "checked": "2026-11-30",
 "tagline": "2kWh e 2600W con 4,8 stelle: una delle meglio valutate in assoluto",
 "attrs": {
  "wh": 2074,
  "wout": 2600,
  "chem": "LiFePO4",
  "acout": 2,
  "solar": true,
  "ups": true,
  "expand": true
 },
 "pros": [
  "2073Wh e 2600W (fino a 3900W in Power Lifting): backup serio per tutta casa",
  "4,8 stelle su oltre 250 recensioni: tra le valutazioni più alte della categoria",
  "Durata dichiarata fino a 17 anni ed espandibilità della capacità"
 ],
 "cons": [
  "Oggetto pesante e ingombrante, non si sposta spesso",
  "Prezzo importante"
 ],
 "buyIf": "Vuoi un backup domestico serio e longevo da un marchio top, con ottime recensioni e potenza da elettrodomestici pesanti.",
 "avoidIf": "Ti serve qualcosa di trasportabile per il campeggio: questa è da installazione semi-fissa."
},
{
 "id": "bluetti-elite-300",
 "v": "power-station",
 "brand": "Bluetti",
 "name": "Elite 300 3014Wh",
 "price": 1399,
 "quality": 8,
 "checked": "2026-11-30",
 "tagline": "3kWh compatti: autonomia da giorni in un corpo solo",
 "attrs": {
  "wh": 3014,
  "wout": 2400,
  "chem": "LiFePO4",
  "solar": true,
  "ups": true,
  "expand": true
 },
 "pros": [
  "3014Wh di capacità: una delle autonomie più alte senza batterie aggiuntive",
  "2400W continui (4800W di picco) per elettrodomestici impegnativi",
  "Formato dichiarato compatto per i 3kWh che offre"
 ],
 "cons": [
  "È grande, pesante e costosa: un investimento da casa, non da gita",
  "Tempo di ricarica più lungo vista la capacità enorme"
 ],
 "buyIf": "Vuoi la massima autonomia in un corpo unico per blackout lunghi o vita off-grid, senza comprare moduli extra.",
 "avoidIf": "Non ti serve così tanta capacità: una 1-2kWh costa molto meno e pesa la metà."
},
{
 "id": "fossibot-f1800",
 "v": "power-station",
 "brand": "Fossibot",
 "name": "F1800 1024Wh",
 "price": 449,
 "quality": 8,
 "checked": "2026-11-30",
 "tagline": "1kWh e 1800W al prezzo di molte 500Wh di marca",
 "attrs": {
  "wh": 1024,
  "wout": 1800,
  "chem": "LiFePO4",
  "usbc": 100,
  "solar": true
 },
 "pros": [
  "1024Wh e 1800W a un prezzo molto aggressivo: tanti Wh per euro",
  "Ricarica rapida 0-80% in circa 45 minuti e USB-C da 100W",
  "Batteria LiFePO4 e oltre 250 recensioni positive"
 ],
 "cons": [
  "Assistenza e rete di supporto meno capillari dei marchi top",
  "Nessun ecosistema di accessori paragonabile a EcoFlow o Jackery"
 ],
 "buyIf": "Vuoi la massima capacità e potenza per euro, accettando un marchio meno blasonato ma ben recensito.",
 "avoidIf": "Dai valore ad assistenza premium e app evoluta: lì EcoFlow e Jackery restano avanti."
},
{
 "id": "fossibot-f2400",
 "v": "power-station",
 "brand": "Fossibot",
 "name": "F2400 2048Wh",
 "price": 699,
 "quality": 8,
 "checked": "2026-11-30",
 "tagline": "2kWh e 2400W: tanta sostanza a un prezzo da record",
 "attrs": {
  "wh": 2048,
  "wout": 2400,
  "chem": "LiFePO4",
  "solar": true
 },
 "pros": [
  "2048Wh e 2400W per un backup da casa a una cifra difficile da battere",
  "Batteria LiFePO4 longeva e quasi 300 recensioni positive",
  "Pensata per emergenza domestica, campeggio e camper"
 ],
 "cons": [
  "Pesante e voluminosa",
  "Supporto post-vendita meno rodato dei grandi marchi"
 ],
 "buyIf": "Vuoi 2kWh di backup spendendo il meno possibile, da un marchio valore ben recensito.",
 "avoidIf": "Vuoi la tranquillità di assistenza e software dei marchi premium: costano di più ma offrono quello."
},
{
 "id": "fossibot-f3000",
 "v": "power-station",
 "brand": "Fossibot",
 "name": "F3000 2048Wh 3000W",
 "price": 799,
 "quality": 8,
 "checked": "2026-11-30",
 "tagline": "3000W di potenza: fa girare anche i carichi più pesanti",
 "attrs": {
  "wh": 2048,
  "wout": 3000,
  "chem": "LiFePO4",
  "acout": 3,
  "solar": true,
  "ups": true
 },
 "pros": [
  "3000W continui: tra i pochi a far girare carichi davvero esigenti senza X-Boost",
  "2048Wh, 3 prese da 230V, UPS <10ms e gestione da app",
  "Ricarica rapida in circa 2 ore con sistema BMS di protezione"
 ],
 "cons": [
  "Oggetto grande e pesante da postazione fissa",
  "Il marchio non ha la rete di assistenza dei leader"
 ],
 "buyIf": "Ti serve potenza continua alta (3000W) per utensili o elettrodomestici esigenti, con buona capacità e UPS.",
 "avoidIf": "Non alimenti nulla di davvero potente: 1800-2400W bastano e costano meno."
},
{
 "id": "aferiy-p010-512wh",
 "v": "power-station",
 "brand": "Aferiy",
 "name": "P010 512Wh 800W",
 "price": 278,
 "quality": 8,
 "checked": "2026-11-30",
 "tagline": "512Wh e 800W con UPS a un prezzo da 300Wh di marca",
 "attrs": {
  "wh": 512,
  "wout": 800,
  "chem": "LiFePO4",
  "solar": true,
  "ups": true
 },
 "pros": [
  "512Wh e 800W (1600W di picco) con funzione UPS: molta sostanza per la cifra",
  "Batteria LiFePO4 e oltre 170 recensioni a 4,6 stelle",
  "Ricarica rapida e buon numero di uscite"
 ],
 "cons": [
  "Marchio emergente, assistenza meno diffusa",
  "Spedizione non sempre immediata"
 ],
 "buyIf": "Vuoi 500Wh e 800W con UPS al prezzo più basso possibile, da un marchio ben recensito.",
 "avoidIf": "Preferisci la rete di supporto e l'app curata di EcoFlow o Jackery."
},
{
 "id": "aferiy-p180-1024wh",
 "v": "power-station",
 "brand": "Aferiy",
 "name": "P180 1024Wh 1800W",
 "price": 417.05,
 "quality": 8,
 "checked": "2026-11-30",
 "tagline": "1kWh e 1800W con app e UPS sotto i 450 euro",
 "attrs": {
  "wh": 1024,
  "wout": 1800,
  "chem": "LiFePO4",
  "solar": true,
  "ups": true
 },
 "pros": [
  "1024Wh e 1800W con UPS e controllo da app a un prezzo molto competitivo",
  "Batteria LiFePO4 e ricarica rapida",
  "4,6 stelle: buone recensioni nonostante il marchio giovane"
 ],
 "cons": [
  "Poche recensioni rispetto ai leader: storico più corto",
  "Assistenza meno capillare"
 ],
 "buyIf": "Vuoi una 1kWh completa (UPS, app, 1800W) spendendo meno dei marchi noti.",
 "avoidIf": "Ti dà sicurezza solo un marchio con lunghissimo storico e assistenza ovunque."
},
{
 "id": "aferiy-800w-solare",
 "summary": "Kit composto dalla power station P010 da 512 wattora e dal pannello solare, quindi la ricarica al sole è pronta senza accessori da scegliere. In uscita dà 800 watt continui con 1600 watt di picco dichiarati, che bastano per gli apparecchi medio-piccoli e per farne partire qualcuno con lo spunto più alto. La batteria è LiFePO4, la chimica al litio più longeva in circolazione, e la funzione UPS tiene in vita quello che hai collegato quando salta la corrente. Il display LCD mostra quanto sta entrando e quanto sta uscendo.",
 "v": "power-station",
 "brand": "Aferiy",
 "name": "P010 512Wh con pannello solare",
 "price": 367.99,
 "quality": 8,
 "checked": "2026-11-30",
 "tagline": "Power station da 512 wattora venduta con il pannello solare nella scatola",
 "attrs": {
  "wh": 512,
  "wout": 800,
  "chem": "LiFePO4",
  "solar": true,
  "ups": true
 },
 "pros": [
   "Pannello solare incluso: il kit è pronto per la ricarica al sole appena arriva",
   "800 watt continui e 1600 di picco dichiarati: regge gli apparecchi medio-piccoli e i loro spunti",
   "Batteria LiFePO4, costruita per molti più cicli di una litio tradizionale",
   "Funzione UPS e display LCD che mostra entrate e uscite",
   "Taglia da portare in macchina per campeggio e uso fuori rete"
  ],
 "cons": [
   "512 wattora sono una capacità media: su carichi da qualche centinaio di watt si ragiona in ore, non in giornate",
   "Il pannello incluso è ingombro e peso in più da caricare",
   "Senza sole il kit vale quanto la sola batteria e il pannello resta a casa"
  ],
 "buyIf": "Vuoi un kit già completo per ricaricare al sole in campeggio o fuori rete, senza doverti studiare quale pannello è compatibile.",
 "avoidIf": "Ricaricherai sempre e solo dalla presa di casa: il pannello resterebbe in un angolo a prendere spazio."
},
{
 "id": "allpowers-r600",
 "v": "power-station",
 "brand": "Allpowers",
 "name": "R600 299Wh 600W",
 "price": 199.99,
 "quality": 7,
 "checked": "2026-11-30",
 "tagline": "600W di potenza in un formato piccolo, ricarica in 1 ora",
 "attrs": {
  "wh": 299,
  "wout": 600,
  "chem": "LiFePO4",
  "solar": true,
  "ups": true
 },
 "pros": [
  "600W continui (1200W di picco) insoliti per una 300Wh: regge più dispositivi",
  "Ricarica 0-100% in circa 1 ora e funzione UPS",
  "Batteria LiFePO4 in un corpo compatto e leggero"
 ],
 "cons": [
  "299Wh di capacità si esauriscono in fretta sotto carichi alti",
  "Marchio medio, assistenza non ai livelli dei top"
 ],
 "buyIf": "Vuoi tanti watt in poco spazio per alimentare più dispositivi medi in campeggio, con ricarica veloce.",
 "avoidIf": "Ti serve autonomia lunga: con 299Wh i 600W li sfrutti solo per poco."
},
{
 "id": "vtoman-jump-100",
 "v": "power-station",
 "brand": "VTOMAN",
 "name": "Jump 100 90Wh",
 "price": 99,
 "quality": 7,
 "checked": "2026-11-30",
 "tagline": "Mini da zaino: 90Wh e presa CA per i viaggi leggeri",
 "attrs": {
  "wh": 90,
  "wout": 100,
  "chem": "LiFePO4",
  "usbc": 65,
  "solar": true
 },
 "pros": [
  "90Wh in un corpo piccolissimo con presa CA e USB-C da 65W",
  "Batteria a celle sicure e durevoli (LiFePO4)",
  "Perfetta come backup leggero per telefoni, tablet e laptop in viaggio"
 ],
 "cons": [
  "90Wh e 100W: solo piccoli dispositivi, nessun elettrodomestico",
  "Poche recensioni, modello recente"
 ],
 "buyIf": "Vuoi il backup più leggero possibile con una presa CA, per viaggi e piccole emergenze.",
 "avoidIf": "Pensi di alimentare qualcosa di più di telefono e laptop: troppo piccola."
},
{
 "id": "vtoman-jump-2200",
 "v": "power-station",
 "brand": "VTOMAN",
 "name": "Jump 2200 1408Wh 2200W",
 "price": 559,
 "quality": 7,
 "checked": "2026-11-30",
 "tagline": "1408Wh e 2200W espandibili: potenza alta a prezzo contenuto",
 "attrs": {
  "wh": 1408,
  "wout": 2200,
  "chem": "LiFePO4",
  "solar": true,
  "expand": true
 },
 "pros": [
  "2200W continui e 1408Wh per far girare elettrodomestici potenti",
  "Capacità espandibile fino a 2956Wh con batteria aggiuntiva",
  "Batteria LiFePO4 a un prezzo aggressivo per la potenza offerta"
 ],
 "cons": [
  "Valutazione media più bassa (4,1): qualità percepita meno costante",
  "Pesante e con assistenza non ai livelli dei top"
 ],
 "buyIf": "Vuoi alta potenza (2200W) e capacità espandibile spendendo meno dei marchi noti.",
 "avoidIf": "Vuoi la massima costanza qualitativa e assistenza premium."
},
{
 "id": "dyness-300w-256wh",
 "v": "power-station",
 "brand": "Dyness",
 "name": "300W 256Wh",
 "price": 119.99,
 "quality": 7,
 "checked": "2026-11-30",
 "tagline": "256Wh e 6 uscite sotto i 120 euro: il low cost sensato",
 "attrs": {
  "wh": 256,
  "wout": 300,
  "chem": "LiFePO4",
  "acout": 1,
  "solar": true
 },
 "pros": [
  "256Wh con batteria LiFePO4 e 6 uscite a un prezzo molto basso",
  "4 opzioni di ricarica, inclusa quella solare",
  "Buona scelta d'ingresso per campeggio e piccole emergenze"
 ],
 "cons": [
  "300W non reggono elettrodomestici potenti",
  "Marchio meno noto, assistenza essenziale"
 ],
 "buyIf": "Vuoi entrare nel mondo power station con batteria LiFePO4 spendendo poco, per piccoli dispositivi.",
 "avoidIf": "Vuoi alimentare elettrodomestici o avere assistenza di un grande marchio."
},
{
 "id": "allwei-300w-266wh",
 "v": "power-station",
 "brand": "Allwei",
 "name": "300W 266Wh",
 "price": 169.99,
 "quality": 7,
 "checked": "2026-11-30",
 "tagline": "266Wh con USB-C bidirezionale da 100W per il lavoro mobile",
 "attrs": {
  "wh": 266,
  "wout": 300,
  "usbc": 100,
  "solar": true
 },
 "pros": [
  "266Wh e 300W con USB-C bidirezionale da 100W: pratica per laptop e dispositivi",
  "Presa 230V e ricarica solare per l'uso all'aperto",
  "Prezzo contenuto per la fascia 300Wh"
 ],
 "cons": [
  "300W limitano agli apparecchi leggeri",
  "Marchio minore, storico recensioni ridotto"
 ],
 "buyIf": "Vuoi una 300Wh economica con buona dotazione USB-C per lavoro mobile ed esterni.",
 "avoidIf": "Ti serve potenza per elettrodomestici o la solidità di un marchio affermato."
},
{
 "id": "marbero-88wh",
 "v": "power-station",
 "brand": "Marbero",
 "name": "88Wh 120W",
 "price": 119.99,
 "quality": 6.5,
 "checked": "2026-11-30",
 "tagline": "L'entry level più venduto: minuscola, economica, per l'essenziale",
 "attrs": {
  "wh": 88,
  "wout": 120,
  "chem": "Li-ion",
  "solar": true
 },
 "pros": [
  "Prezzo d'ingresso bassissimo e oltre 7.700 recensioni: domanda reale enorme",
  "Presa CA da 120W, uscite USB QC3.0 e torcia LED per emergenze",
  "Leggerissima e tascabile, con ricarica solare"
 ],
 "cons": [
  "88Wh e batteria agli ioni di litio (non LiFePO4): poca autonomia e meno cicli",
  "120W solo per piccolissimi apparecchi"
 ],
 "buyIf": "Vuoi la soluzione più economica per ricariche di emergenza e piccoli dispositivi, senza pretese.",
 "avoidIf": "Vuoi autonomia, potenza o la longevità della batteria LiFePO4: qui non ci sono."
},
{
 "id": "technaxx-tx-205",
 "summary": "È il gradino più piccolo della categoria: settantaquattro wattora, poco più di una power bank, con in più una presa da 230 volt integrata e cinque porte USB. Serve a tenere in piedi un portatile per un po', a ricaricare i telefoni di tutti e ad alimentare qualcosa di minuto quando manca la corrente. Ci sono le luci LED a bordo e l'ingresso per un pannello solare compatibile. L'autonomia va presa per quella che è: un'assicurazione tascabile, non una riserva di energia.",
 "v": "power-station",
 "brand": "Technaxx",
 "name": "mini TX-205 74Wh",
 "price": 99.99,
 "quality": 6,
 "checked": "2026-11-30",
 "tagline": "Settantaquattro wattora con una presa da 230 volt a bordo",
 "attrs": {
  "wh": 74,
  "solar": true
 },
 "pros": [
   "Presa da 230 volt integrata in un corpo minuscolo: ricarichi anche quello che non ha l'USB",
   "Cinque porte USB, abbastanza per tutta la famiglia in viaggio",
   "Luci LED a bordo, utili proprio quando manca la corrente",
   "Ingresso solare previsto: si ricarica anche con un pannello compatibile"
  ],
 "cons": [
   "Settantaquattro wattora: un portatile lo tieni acceso per poco, un elettrodomestico non lo accendi proprio",
   "La scheda non dichiara la potenza massima in uscita, quindi non sai quanto carico regge la presa",
   "Non sostituisce una power station: è una batteria d'emergenza con una presa sopra"
  ],
 "buyIf": "Vuoi tenere in borsa un'emergenza che però ha la presa italiana, per il portatile o per far ripartire qualcosa di piccolo.",
 "avoidIf": "Pensi di alimentare un frigo o una serata intera in campeggio: con settantaquattro wattora non ci arrivi."
},
{
 "id": "jackery-explorer-1000-v2-solare",
 "v": "power-station",
 "brand": "Jackery",
 "name": "Explorer 1000 V2 con pannello solare 100W",
 "price": 585,
 "quality": 9,
 "checked": "2026-11-30",
 "tagline": "La 1kWh più amata, in kit con pannello solare da 100W",
 "attrs": {
  "wh": 1070,
  "wout": 1500,
  "chem": "LiFePO4",
  "solar": true,
  "ups": true
 },
 "pros": [
  "Kit completo: Explorer 1000 V2 da 1070Wh/1500W più pannello solare da 100W incluso",
  "Pronto per l'off-grid: ricarichi al sole senza comprare il pannello a parte",
  "Stessa base molto apprezzata (4,6-4,7 stelle) con gestione da app"
 ],
 "cons": [
  "Il pannello aggiunge peso e ingombro al trasporto",
  "Costa di più della sola power station: ha senso solo se userai il solare"
 ],
 "buyIf": "Vuoi una 1kWh affidabile già pronta per ricaricare al sole, per camper e vita off-grid.",
 "avoidIf": "Non userai il pannello: prendi la sola Explorer 1000 V2 e risparmi."
}
);
