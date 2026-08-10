/* ============================================================
   Real GURRENDAN work.

   Language-neutral data only — every string a visitor reads lives in
   the i18n dictionaries under `projects[id]`, so all eleven entries
   exist in English, Russian and Latvian.

   Each project renders as a full card carrying its own scoped theme
   (`.t-<id>` in examples.component.css) and its own mockup, so the
   section reads as eleven different products rather than one card
   repeated eleven times. The id is the join key for all three: theme
   class, mockup branch, and dictionary entry.
   ============================================================ */

export type ProjectId =
  | 'alunera'
  | 'fractal'
  | 'whatsapp'
  | 'tamap'
  | 'receipts'
  | 'content'
  | 'chatbot'
  | 'media'
  | 'billing'
  | 'network'
  | 'knowledge';

export interface Project {
  id: ProjectId;
  /**
   * 1 — a headline case, rendered as a full-width card with a large mockup
   *     and the full description.
   * 2 — rendered as a compact plate in the "second stage" rack: same theme
   *     and mockup at lower visual weight, hook and highlights only.
   */
  tier: 1 | 2;
  /** Stack chips — deliberately not translated. */
  tags: string[];
  /** Only where there is something public to link to. */
  href?: string;
}

/** Display order. */
export const PROJECTS: Project[] = [
  {
    id: 'alunera',
    tier: 1,
    tags: ['Angular 22', '.NET 10', 'EF Core', 'Stripe', 'JWT'],
  },
  {
    id: 'fractal',
    tier: 1,
    tags: ['FastAPI', 'PostgreSQL', 'Celery', 'aiogram', 'Angular', 'Docker'],
  },
  {
    id: 'whatsapp',
    tier: 1,
    tags: ['WhatsApp Cloud API', 'FastAPI', 'Stripe', 'SQLite'],
  },
  {
    id: 'tamap',
    tier: 1,
    tags: ['Tilda', 'Python', 'i18n', 'JS'],
  },
  {
    id: 'receipts',
    tier: 2,
    tags: ['Python', 'Claude', 'Telegram Bot API', 'Google Sheets'],
  },
  {
    id: 'content',
    tier: 2,
    tags: ['Python', 'TikTok API', 'Submagic', 'Publer'],
  },
  {
    id: 'chatbot',
    tier: 2,
    tags: ['Meta Messaging API', 'RAG', 'Python', 'LLM'],
  },
  {
    id: 'media',
    tier: 2,
    tags: ['Photoroom', 'Claid.ai', 'fal.ai', 'Python'],
  },
  {
    id: 'billing',
    tier: 2,
    tags: ['Google Apps Script', 'Google Sheets'],
  },
  {
    id: 'network',
    tier: 2,
    tags: ['MikroTik RouterOS', 'VLAN', 'Firewall', 'Proxmox'],
  },
  {
    id: 'knowledge',
    tier: 2,
    tags: ['MCP', 'Obsidian', 'Claude', 'Node.js'],
  },
];

export const FEATURED = PROJECTS.filter((p) => p.tier === 1);
export const SECOND_STAGE = PROJECTS.filter((p) => p.tier === 2);

/* ============================================================
   Statistics, derived from the projects above.

   `value` and `suffix` are language-neutral; the labels are translated
   (see `statLabels` in the dictionaries, same order).

   - systems  : the eleven projects in PROJECTS
   - apis     : WhatsApp Cloud API, Baileys, Meta Messaging, Telegram,
                Stripe, Tilda, TikTok, Submagic, upload-post, Metricool,
                Publer, Photoroom, Claid.ai, Seedance/ModelArk, fal.ai,
                Google Sheets, Apps Script, Google Places, Claude, MCP,
                Sentry
   - bots     : WhatsApp subscription, Instagram/Facebook, receipts,
                Fractal reminders, TAMAP WhatsApp
   - languages: RU / LV / EN shipped across Alunera, TAMAP and Fractal
   ============================================================ */
export interface Stat {
  value: number;
  suffix: string;
}

export const STATS: Stat[] = [
  { value: 11, suffix: '' },
  { value: 20, suffix: '+' },
  { value: 5, suffix: '' },
  { value: 3, suffix: '' },
];
