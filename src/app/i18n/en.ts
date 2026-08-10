import { Dict } from './dict';

export const en: Dict = {
  langName: 'English',
  docTitle: 'GURRENDAN — Break the Heavens',
  docDescription:
    'GURRENDAN — IT engineering that pierces every limit. Custom platforms, ' +
    'automation, bots and AI systems, built on raw force of will.',

  nav: {
    home: 'GURRENDAN home',
    spheres: 'Spheres',
    examples: 'Work',
    partner: 'Partner',
    gate: 'The Drill',
    cta: 'Pierce the limit ↘',
    langLabel: 'Language',
  },

  hero: [
    {
      kicker: 'GURRENDAN // IT ENGINEERING',
      title: 'BREAK\nTHE HEAVENS',
      sub: 'We forge software that pierces every limit placed above you.',
    },
    {
      title: 'DRILL THROUGH\nEVERY LIMIT',
      sub: 'We turn “impossible” into the next line on the roadmap.',
    },
    {
      title: 'CODE THAT\nPIERCES',
      sub: 'Platforms, products, integrations — engineered to overrun expectation.',
    },
    {
      title: 'SYSTEMS THAT\nRUN THEMSELVES',
      sub: 'Bots, pipelines and automation that work the hours you don’t.',
    },
    {
      title: 'YOUR REALITY\nIS NEGOTIABLE',
      sub: 'Name the limit. We will tell you it is already broken.',
    },
    {
      title: 'WHO THE HELL\nDO YOU THINK WE ARE',
      sub: 'An engineering team that refuses every ceiling — and forges the drill to break it.',
    },
  ],
  scrollHint: 'SCROLL TO DRILL',

  spheres: {
    eyebrow: '// WHO THE HELL DO YOU THINK WE ARE',
    titleA: 'TWO DRILLS.',
    titleB: 'ONE WILL.',
    lead:
      'GURRENDAN turns ambition into working software. Two disciplines, forged ' +
      'together — systems built to hold under pressure, and automation that runs ' +
      'without anyone watching it.',
    one: {
      title: 'PRODUCT & PLATFORMS',
      desc:
        'We build the machines. Web and mobile products, custom platforms, and the ' +
        'infrastructure that keeps them standing.',
      caps: [
        'Web & Mobile Product Development',
        'Custom Platforms & SaaS',
        'Cloud, DevOps & Deployment',
        'Networks & On-Premise Infrastructure',
      ],
    },
    two: {
      title: 'AUTOMATION & AI',
      desc:
        'We remove the manual work. Bots, document pipelines and AI grounded in your ' +
        'own data, wired into the tools you already use.',
      caps: [
        'Messaging Bots & Integrations',
        'Document & Workflow Automation',
        'AI, RAG & LLM Integration',
        'Data Pipelines & Reporting',
      ],
    },
  },

  statLabels: [
    'Systems Shipped',
    'APIs Integrated',
    'Bots In Production',
    'Languages Shipped',
  ],

  examples: {
    eyebrow: '// PROOF OVER PROMISES',
    titleA: 'LATEST',
    titleB: 'CONQUESTS',
    lead:
      'Eleven systems in production — platforms, bots and pipelines that people use ' +
      'every day. Two of them we built for ourselves, and use ourselves.',
    secondEyebrow: '// SECOND STAGE',
    secondTitle: 'THE REST OF THE RACK',
    secondNote:
      'Smaller jobs, same engine room — seven more systems running in production.',
    proofEyebrow: '// UNDER THE HOOD',
    proof: [
      '64 automated backend tests',
      '7-service containerised stack',
      'CI on every push',
    ],
    cta: 'The wall at the bottom is the only thing between you and us.',
    ctaStrong: 'Break it.',
  },

  projects: {
    alunera: {
      title: 'Alunera',
      hook: 'A family learning platform, built end to end.',
      body:
        'Short lessons on a gamified path, a shared family feed, referrals and ' +
        'subscriptions. An Angular frontend on standalone components and signals, ' +
        'with a seventeen-component design system, running against an ASP.NET Core ' +
        'backend with EF Core, JWT auth and Stripe billing.',
      highlights: [
        '13 feature areas',
        '17-component design system',
        'Stripe subscriptions',
      ],
    },
    fractal: {
      title: 'Fractal',
      hook: 'Task tracking that chases people for you.',
      body:
        'Our own task manager, and the one we run the company on. Personal, company ' +
        'and recurring tasks with groups, deadlines and assignment; a Telegram bot ' +
        'that fires reminder digests against each person’s local clock and posts an ' +
        'automated weekly team report with a generated chart.',
      highlights: [
        '7-service Docker stack',
        '64 backend tests',
        'Automated weekly report',
      ],
    },
    whatsapp: {
      title: 'WhatsApp Subscription Bot',
      hook: 'Paid subscriptions and private-group access, fully automated.',
      body:
        'A two-number architecture: the official WhatsApp Cloud API handles 1:1 ' +
        'messaging and compliance, while a session sidecar manages group membership ' +
        'and admin actions. Purchases arrive by webhook, subscriber state lives in a ' +
        'FastAPI service, and Stripe drives renewals — so people join and leave paid ' +
        'groups without anyone touching a phone.',
      highlights: [
        'Two-number architecture',
        'Webhook-driven purchases',
        'Zero manual group admin',
      ],
    },
    tamap: {
      title: 'TAMAP',
      hook: 'A bilingual LV/RU campaign site, generated from code.',
      body:
        'A complete two-language website for a Latvian public initiative. Rather than ' +
        'maintaining two sites by hand, the content is assembled by a Python build ' +
        'script that emits Tilda blocks, keeping the Latvian and Russian versions ' +
        'structurally identical. Seven purchase combinations run through native ' +
        'checkout, plus a personal cabinet that reads purchase state client-side.',
      highlights: [
        'Two languages, one source',
        'Generated from Python',
        '7 purchase combinations',
      ],
    },
    receipts: {
      title: 'Receipt-to-Excel Bot',
      hook: 'Photograph a receipt, get a spreadsheet row.',
      body:
        'Send an invoice photo or PDF to a Telegram bot and the line items, totals, ' +
        'VAT treatment, dates and supplier come back as a structured row in a Google ' +
        'Sheet. It handles multi-page documents, reconciles bank statements against ' +
        'the invoices already recorded, and reads the awkward cases correctly — ' +
        'non-VAT payers and reverse-charged VAT.',
      highlights: [
        'Photo or PDF in',
        'Structured sheet row out',
        'Bank statement reconciliation',
      ],
    },
    content: {
      title: 'Content Automation Pipeline',
      hook: 'From raw clip to published post, without a human in the loop.',
      body:
        'Video is processed for captions and overlays, then pushed to TikTok and other ' +
        'channels through scheduling APIs — with provider routing so the pipeline keeps ' +
        'running when a shared API client hits its quota ceiling.',
      highlights: [
        'Captions and overlays',
        'Multi-channel scheduling',
        'Quota-aware routing',
      ],
    },
    chatbot: {
      title: 'Instagram / Facebook Chatbot',
      hook: 'A bot that answers from your catalogue, not from guesses.',
      body:
        'Built on Meta’s Messaging API with a retrieval layer grounding the model in ' +
        'the client’s own product and service data, so replies stay accurate instead ' +
        'of improvising. Handles inbound DMs and comment-driven conversations across ' +
        'both platforms.',
      highlights: [
        'Grounded in your catalogue',
        'DMs and comments',
        'Two platforms, one bot',
      ],
    },
    media: {
      title: 'Product Media Generation',
      hook: 'Product photos and short video, generated at catalogue scale.',
      body:
        'Automated product cards and promotional media through image and video ' +
        'generation APIs, behind a provider abstraction layer so the underlying model ' +
        'can be swapped without rewriting the pipeline.',
      highlights: [
        'Catalogue-scale output',
        'Image and video',
        'Swappable providers',
      ],
    },
    billing: {
      title: 'Utility Billing Automation',
      hook: 'Meter readings in, per-tenant invoices out.',
      body:
        'A Google Apps Script system for rental-property electricity billing: ' +
        'cross-sheet meter formulas, automatic monthly tab generation, and correct ' +
        'handling of transformer coefficients on the master meter — the detail that ' +
        'silently corrupts a year of invoices when it is missed.',
      highlights: [
        'Cross-sheet meter formulas',
        'Auto monthly tabs',
        'Transformer coefficients',
      ],
    },
    network: {
      title: 'Network & Infrastructure',
      hook: 'Segmented, hardened small-office networking.',
      body:
        'MikroTik RouterOS deployments with proper VLAN segmentation across home, ' +
        'guest and DMZ, firewall hardening and documented backups. Extends to ' +
        'on-premise server specification and provisioning for clients who want their ' +
        'data staying in the building.',
      highlights: [
        'Home / guest / DMZ VLANs',
        'Hardened firewall',
        'Documented backups',
      ],
    },
    knowledge: {
      title: 'Knowledge Base + MCP',
      hook: 'Company knowledge wired directly into an AI assistant.',
      body:
        'A structured documentation vault connected to an assistant through an MCP ' +
        'filesystem server, so it answers from the company’s real notes and ' +
        'specifications instead of general knowledge.',
      highlights: [
        'MCP filesystem server',
        'Answers cite the source',
        'Your notes, not the web',
      ],
    },
  },

  partner: {
    eyebrow: '// WE DON’T DO MARKETING. THEY DO.',
    titleA: 'OUR MARKETING',
    titleB: 'PARTNER',
    lead:
      'GurrenDan builds the machine. When the machine needs an audience, we hand it ' +
      'to MAX UNLIMITED — a full-cycle media agency in Riga we work with directly.',
    quote: 'We build media systems that deliver real results.',
    quoteAttr: 'MAX UNLIMITED',
    servicesLabel: 'What they do',
    services: [
      { name: 'Reels Factory', desc: 'Short-form vertical video, produced at volume.' },
      { name: 'Full Impact', desc: 'Content, paid media and site design as one system.' },
      { name: 'Personal Brand', desc: 'Expert positioning, podcasts and media appearances.' },
    ],
    cta: 'Visit maxunlimited.eu',
    note: 'SIA “MAX UNLIMITED” — Riga, Latvia',
  },

  gate: {
    eyebrow: '// THE FINAL WALL',
    titleA: 'DON’T STOP.',
    titleB: 'DRILL THROUGH.',
    lead:
      'The rest of GURRENDAN is on the other side of this wall. No button opens it. ' +
      'Only force of will. Hold the drill — keep holding — and break reality open.',
    hold: 'HOLD TO DRILL',
    breaking: 'BREAK IT!',
    max: 'MAXIMUM SPIRAL!',
    peek: 'KEEP GOING ↓',
    powerMax: 'MAX',
    aria: 'Hold to drill through the wall',
  },

  final: {
    eyebrow: '// YOU BROKE THROUGH',
    titleA: 'NOW LET’S',
    titleB: 'BREAK YOURS.',
    lead:
      'You believed there was a way through — and there was. That is exactly how we ' +
      'build software. Tell us the ceiling you want gone.',
    nameLabel: 'Name',
    namePlaceholder: 'Simon / Kamina / you',
    emailLabel: 'Email',
    emailPlaceholder: 'you@empire.com',
    needLabel: 'What do you need broken?',
    needOptions: [
      'Product & platforms',
      'Automation & bots',
      'AI & data',
      'Infrastructure',
    ],
    messageLabel: 'Your impossible ask',
    messagePlaceholder: 'Tell us the limit. We’ll tell you it’s already broken.',
    submit: 'IGNITE THE DRILL →',
    sentTitle: 'YOUR WILL IS RECEIVED.',
    sentBody: 'Consider the wall already cracking, {name}. We’ll be in touch to break the rest.',
    sentFallbackName: 'partner',
    sendAnother: 'Send another',
    tagline: 'IT engineering — Break the heavens.',
    backToTop: '↑ Back to the surface',
  },
};
