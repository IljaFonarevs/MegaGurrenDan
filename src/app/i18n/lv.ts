import { Dict } from './dict';

export const lv: Dict = {
  langName: 'Latviešu',
  docTitle: 'GURRENDAN — Pārraut debesis',
  docDescription:
    'GURRENDAN — IT inženierija, kas pārrauj jebkuru robežu. Pielāgotas platformas, ' +
    'automatizācija, boti un MI sistēmas, kaltas ar tīru gribasspēku.',

  nav: {
    home: 'GURRENDAN sākums',
    spheres: 'Sfēras',
    examples: 'Darbi',
    partner: 'Partneris',
    gate: 'Urbis',
    cta: 'Pārraut robežu ↘',
    langLabel: 'Valoda',
  },

  hero: [
    {
      kicker: 'GURRENDAN // IT INŽENIERIJA',
      title: 'PĀRRAUT\nDEBESIS',
      sub: 'Mēs kaļam programmatūru, kas pārrauj katru robežu, kas uzlikta virs jums.',
    },
    {
      title: 'CAURI\nIKVIENAI ROBEŽAI',
      sub: 'Mēs pārvēršam “neiespējami” par nākamo rindu ceļa kartē.',
    },
    {
      title: 'KODS, KAS\nPĀRRAUJ',
      sub: 'Platformas, produkti, integrācijas — būvēti pāri gaidītajam.',
    },
    {
      title: 'SISTĒMAS, KAS\nSTRĀDĀ PAŠAS',
      sub: 'Boti, konveijeri un automatizācija, kas strādā tajās stundās, kad jūs ne.',
    },
    {
      title: 'JŪSU REALITĀTE\nIR APSPRIEŽAMA',
      sub: 'Nosauciet robežu. Mēs pateiksim, ka tā jau ir pārrauta.',
    },
    {
      title: 'KĀ TU DOMĀ,\nKAS MĒS ESAM',
      sub: 'Inženieru komanda, kas neatzīst nevienus griestus — un kaļ urbi, lai tos pārrautu.',
    },
  ],
  scrollHint: 'RITINI, LAI URBTU',

  spheres: {
    eyebrow: '// KĀ TU DOMĀ, KAS MĒS ESAM',
    titleA: 'DIVI URBJI.',
    titleB: 'VIENA GRIBA.',
    lead:
      'GURRENDAN pārvērš ambīcijas strādājošā programmatūrā. Divas disciplīnas, kaltas ' +
      'kopā — sistēmas, kas iztur slodzi, un automatizācija, kas strādā bez uzraudzības.',
    one: {
      title: 'PRODUKTI UN PLATFORMAS',
      desc:
        'Mēs būvējam mašīnas. Tīmekļa un mobilie produkti, pielāgotas platformas un ' +
        'infrastruktūra, kas tos notur.',
      caps: [
        'Tīmekļa un mobilo produktu izstrāde',
        'Pielāgotas platformas un SaaS',
        'Mākonis, DevOps un izvietošana',
        'Tīkli un lokālā infrastruktūra',
      ],
    },
    two: {
      title: 'AUTOMATIZĀCIJA UN MI',
      desc:
        'Mēs noņemam roku darbu. Boti, dokumentu konveijeri un MI, balstīts jūsu pašu ' +
        'datos, iebūvēts rīkos, kurus jau lietojat.',
      caps: [
        'Boti un integrācijas ziņapmaiņā',
        'Dokumentu un procesu automatizācija',
        'MI, RAG un LLM integrācija',
        'Datu konveijeri un atskaites',
      ],
    },
  },

  statLabels: ['Sistēmas piegādātas', 'API integrēti', 'Boti ražošanā', 'Valodas produktos'],

  examples: {
    eyebrow: '// DARBI, NE SOLĪJUMI',
    titleA: 'PĒDĒJIE',
    titleB: 'IEKAROJUMI',
    lead:
      'Vienpadsmit sistēmas ražošanā — platformas, boti un konveijeri, ko cilvēki lieto ' +
      'katru dienu. Divas no tām uzbūvējām sev un lietojam paši.',
    secondEyebrow: '// OTRĀ PAKĀPE',
    secondTitle: 'PĀRĒJAIS PLAUKTĀ',
    secondNote:
      'Mazāki darbi, tā pati mašīntelpa — vēl septiņas sistēmas ražošanā.',
    proofEyebrow: '// ZEM PĀRSEGA',
    proof: [
      '64 automātiskie aizmugures testi',
      '7 servisu konteinerizēts steks',
      'CI katrai izmaiņai',
    ],
    cta: 'Vienīgais starp jums un mums ir siena lejā.',
    ctaStrong: 'Pārrauj to.',
  },

  projects: {
    alunera: {
      title: 'Alunera',
      hook: 'Ģimenes mācību platforma, uzbūvēta no gala līdz galam.',
      body:
        'Īsas nodarbības spēliskotā ceļā, kopīga ģimenes plūsma, ieteikumu programma un ' +
        'abonementi. Angular priekšgals uz standalone komponentēm un signāliem, ar ' +
        'septiņpadsmit komponenšu dizaina sistēmu, kas strādā pret ASP.NET Core ' +
        'aizmuguri ar EF Core, JWT autorizāciju un Stripe norēķiniem.',
      highlights: [
        '13 funkciju sadaļu',
        '17 komponenšu dizaina sistēma',
        'Stripe abonementi',
      ],
    },
    fractal: {
      title: 'Fractal',
      hook: 'Uzdevumu pārvaldnieks, kas pats atgādina cilvēkiem.',
      body:
        'Mūsu pašu uzdevumu pārvaldnieks — tas, uz kura strādā uzņēmums. Personīgie, ' +
        'uzņēmuma un atkārtojošies uzdevumi ar grupām, termiņiem un piešķiršanu; ' +
        'Telegram bots sūta atgādinājumu kopsavilkumus pēc katra cilvēka vietējā laika ' +
        'un publicē automātisku nedēļas komandas atskaiti ar ģenerētu grafiku.',
      highlights: [
        '7 servisi Docker vidē',
        '64 aizmugures testi',
        'Automātiska nedēļas atskaite',
      ],
    },
    whatsapp: {
      title: 'WhatsApp abonementu bots',
      hook: 'Maksas abonementi un piekļuve slēgtām grupām — pilnībā automātiski.',
      body:
        'Divu numuru arhitektūra: oficiālais WhatsApp Cloud API kārto individuālo saraksti ' +
        'un atbilstību noteikumiem, bet sesijas sānvagons pārvalda grupu sastāvu un ' +
        'administratora darbības. Pirkumi pienāk ar webhook, abonentu stāvoklis dzīvo ' +
        'FastAPI servisā, bet Stripe vada pagarinājumus — cilvēki pievienojas maksas ' +
        'grupām un pamet tās, nevienam nepieskaroties telefonam.',
      highlights: [
        'Divu numuru arhitektūra',
        'Pirkumi caur webhook',
        'Nulle roku darba ar grupām',
      ],
    },
    tamap: {
      title: 'TAMAP',
      hook: 'Divvalodu LV/RU kampaņas vietne, ģenerēta no koda.',
      body:
        'Pilnvērtīga divu valodu mājaslapa Latvijas sabiedriskajai iniciatīvai. Tā vietā, ' +
        'lai uzturētu divas vietnes ar rokām, saturu saliek Python skripts, kas ģenerē ' +
        'Tilda blokus, — latviešu un krievu versijas paliek strukturāli identiskas. ' +
        'Septiņas pirkuma kombinācijas iet caur standarta norēķiniem, plus personīgais ' +
        'kabinets, kas nolasa pirkuma stāvokli klienta pusē.',
      highlights: [
        'Divas valodas, viens avots',
        'Ģenerēts ar Python',
        '7 pirkuma kombinācijas',
      ],
    },
    receipts: {
      title: 'Čeku uz Excel bots',
      hook: 'Nofotografē čeku — saņem rindu tabulā.',
      body:
        'Nosūti rēķina foto vai PDF Telegram botam, un pozīcijas, summas, PVN režīms, ' +
        'datumi un piegādātājs atgriežas kā strukturēta rinda Google izklājlapā. Tas tiek ' +
        'galā ar vairāklapu dokumentiem, salīdzina bankas izrakstu ar jau ievadītajiem ' +
        'rēķiniem un pareizi nolasa neērtos gadījumus — PVN nemaksātājus un apgriezto ' +
        'PVN piemērošanu.',
      highlights: [
        'Iekšā foto vai PDF',
        'Ārā strukturēta rinda',
        'Bankas izraksta salīdzināšana',
      ],
    },
    content: {
      title: 'Satura automatizācijas konveijers',
      hook: 'No neapstrādāta klipa līdz publicētam ierakstam bez cilvēka iesaistes.',
      body:
        'Video tiek apstrādāts — subtitri un pārklājumi — un aizsūtīts uz TikTok un citiem ' +
        'kanāliem caur plānošanas API. Ar piegādātāju maršrutēšanu, lai konveijers ' +
        'neapstātos, kad koplietots API klients atduras pret kvotu.',
      highlights: [
        'Subtitri un pārklājumi',
        'Plānošana vairākos kanālos',
        'Maršrutēšana pēc kvotām',
      ],
    },
    chatbot: {
      title: 'Instagram / Facebook čatbots',
      hook: 'Bots, kas atbild pēc jūsu kataloga, nevis minot.',
      body:
        'Būvēts uz Meta ziņapmaiņas API ar izgūšanas slāni, kas modeli sasaista ar klienta ' +
        'paša produktu un pakalpojumu datiem, — atbildes paliek precīzas, nevis izdomātas. ' +
        'Apstrādā ienākošās privātās ziņas un sarunas no komentāriem abās platformās.',
      highlights: [
        'Atbild pēc jūsu kataloga',
        'Privātās ziņas un komentāri',
        'Divas platformas, viens bots',
      ],
    },
    media: {
      title: 'Produktu mediju ģenerēšana',
      hook: 'Produktu foto un īsi video — kataloga mērogā.',
      body:
        'Automātiskas produktu kartītes un reklāmas materiāli caur attēlu un video ' +
        'ģenerēšanas API, aiz piegādātāju abstrakcijas slāņa — modeli zem pārsega var ' +
        'nomainīt, nepārrakstot konveijeru.',
      highlights: [
        'Visa kataloga apjomā',
        'Attēli un video',
        'Maināmi piegādātāji',
      ],
    },
    billing: {
      title: 'Komunālo rēķinu automatizācija',
      hook: 'Iekšā skaitītāju rādījumi, ārā rēķini pa īrniekiem.',
      body:
        'Google Apps Script sistēma īres īpašumu elektrības rēķiniem: skaitītāju formulas ' +
        'starp lapām, automātiska mēneša cilņu izveide un pareiza transformācijas ' +
        'koeficienta apstrāde uz galvenā skaitītāja — tā detaļa, kas klusi sabojā veselu ' +
        'gadu rēķinu, ja to palaiž garām.',
      highlights: [
        'Formulas starp lapām',
        'Automātiskas mēneša cilnes',
        'Transformācijas koeficienti',
      ],
    },
    network: {
      title: 'Tīkli un infrastruktūra',
      hook: 'Segmentēts, nocietināts neliela biroja tīkls.',
      body:
        'MikroTik RouterOS izvietojumi ar pareizu VLAN segmentāciju mājas, viesu un DMZ ' +
        'zonās, ugunsmūra nocietināšanu un dokumentētām rezerves kopijām. Papildus — ' +
        'lokālo serveru specifikācija un uzstādīšana klientiem, kuri vēlas, lai dati ' +
        'paliktu ēkā.',
      highlights: [
        'VLAN: mājas / viesu / DMZ',
        'Nocietināts ugunsmūris',
        'Dokumentētas rezerves kopijas',
      ],
    },
    knowledge: {
      title: 'Zināšanu bāze + MCP',
      hook: 'Uzņēmuma zināšanas, pieslēgtas tieši MI asistentam.',
      body:
        'Strukturēta dokumentācijas glabātuve, savienota ar asistentu caur MCP failu ' +
        'sistēmas serveri, — tas atbild pēc uzņēmuma reālajām piezīmēm un ' +
        'specifikācijām, nevis pēc vispārīgām zināšanām.',
      highlights: [
        'MCP failu sistēmas serveris',
        'Atbildes norāda avotu',
        'Jūsu piezīmes, ne internets',
      ],
    },
  },

  partner: {
    eyebrow: '// MĀRKETINGS NAV MŪSU. TAS IR VIŅU.',
    titleA: 'MŪSU MĀRKETINGA',
    titleB: 'PARTNERIS',
    lead:
      'GurrenDan būvē mašīnu. Kad mašīnai vajag auditoriju, mēs to nododam ' +
      'MAX UNLIMITED — pilna cikla mediju aģentūrai Rīgā, ar kuru strādājam tieši.',
    quote: 'Mēs būvējam mediju sistēmas, kas nes reālu rezultātu.',
    quoteAttr: 'MAX UNLIMITED',
    servicesLabel: 'Ko viņi dara',
    services: [
      { name: 'Reels Factory', desc: 'Īsi vertikālie video — plūsmā.' },
      { name: 'Full Impact', desc: 'Saturs, reklāma un mājaslapa kā viena sistēma.' },
      { name: 'Personal Brand', desc: 'Eksperta pozicionēšana, podkāsti un mediji.' },
    ],
    cta: 'Apmeklēt maxunlimited.eu',
    note: 'SIA “MAX UNLIMITED” — Rīga, Latvija',
  },

  gate: {
    eyebrow: '// PĒDĒJĀ SIENA',
    titleA: 'NEAPSTĀJIES.',
    titleB: 'IZURB CAURI.',
    lead:
      'Pārējais GURRENDAN ir šīs sienas otrā pusē. To neatver neviena poga. Tikai ' +
      'gribasspēks. Turi urbi — turi vēl — un uzlauz realitāti.',
    hold: 'TURI, LAI URBTU',
    breaking: 'LAUZ TO!',
    max: 'MAKSIMĀLĀ SPIRĀLE!',
    peek: 'TURPINI ↓',
    powerMax: 'MAKS',
    aria: 'Turiet, lai izurbtu sienu',
  },

  final: {
    eyebrow: '// TU IZLAUZIES',
    titleA: 'TAGAD LAUZĪSIM',
    titleB: 'TAVĒJO.',
    lead:
      'Tu noticēji, ka ceļš cauri ir — un tas bija. Tieši tā mēs būvējam programmatūru. ' +
      'Nosauc griestus, kuriem jāpazūd.',
    nameLabel: 'Vārds',
    namePlaceholder: 'Simons / Kamina / tu',
    emailLabel: 'E-pasts',
    emailPlaceholder: 'you@empire.com',
    needLabel: 'Ko vajag pārraut?',
    needOptions: [
      'Produkti un platformas',
      'Automatizācija un boti',
      'MI un dati',
      'Infrastruktūra',
    ],
    messageLabel: 'Tavs neiespējamais uzdevums',
    messagePlaceholder: 'Nosauc robežu. Mēs pateiksim, ka tā jau ir pārrauta.',
    submit: 'AIZDEDZ URBI →',
    sentTitle: 'TAVA GRIBA IR SAŅEMTA.',
    sentBody: 'Uzskati, ka siena jau plaisā, {name}. Sazināsimies, lai pārrautu pārējo.',
    sentFallbackName: 'partneri',
    sendAnother: 'Sūtīt vēl',
    tagline: 'IT inženierija — Pārraut debesis.',
    backToTop: '↑ Atpakaļ uz virsmu',
  },
};
