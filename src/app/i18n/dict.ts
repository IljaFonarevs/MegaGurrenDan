import { ProjectId } from '../data/projects';

/* ============================================================
   The shape of a translation.

   Every language file is typed `Dict`, so a forgotten Russian or
   Latvian string is a compile error rather than a blank on the page.
   ============================================================ */

export type Lang = 'en' | 'ru' | 'lv';

export const LANGS: readonly Lang[] = ['en', 'ru', 'lv'] as const;

export interface HeroCopy {
  /** Only the first message carries a kicker. */
  kicker?: string;
  /** `\n` splits into stacked lines — choose the breaks per language. */
  title: string;
  sub: string;
}

export interface SphereCopy {
  title: string;
  desc: string;
  caps: string[];
}

export interface ProjectCopy {
  title: string;
  hook: string;
  body: string;
  /** Three short, concrete facts rendered as a spec strip on the card. */
  highlights: string[];
}

export interface ServiceCopy {
  name: string;
  desc: string;
}

export interface Dict {
  /** Native name, shown in the language switcher. */
  langName: string;
  docTitle: string;
  docDescription: string;

  nav: {
    home: string;
    spheres: string;
    examples: string;
    partner: string;
    gate: string;
    cta: string;
    langLabel: string;
  };

  /** Six messages, matching the scroll windows in AppComponent. */
  hero: HeroCopy[];
  scrollHint: string;

  spheres: {
    eyebrow: string;
    titleA: string;
    titleB: string;
    lead: string;
    one: SphereCopy;
    two: SphereCopy;
  };

  /** Four labels, in the order of STATS in data/projects.ts. */
  statLabels: string[];

  examples: {
    eyebrow: string;
    titleA: string;
    titleB: string;
    lead: string;
    /** Divider band introducing the secondary "second stage" rack. */
    secondEyebrow: string;
    secondTitle: string;
    secondNote: string;
    proofEyebrow: string;
    /** Three engineering-rigour proof points. */
    proof: string[];
    cta: string;
    ctaStrong: string;
  };

  projects: Record<ProjectId, ProjectCopy>;

  partner: {
    eyebrow: string;
    titleA: string;
    titleB: string;
    lead: string;
    quote: string;
    quoteAttr: string;
    servicesLabel: string;
    services: ServiceCopy[];
    cta: string;
    note: string;
  };

  gate: {
    eyebrow: string;
    titleA: string;
    titleB: string;
    lead: string;
    hold: string;
    breaking: string;
    max: string;
    peek: string;
    powerMax: string;
    aria: string;
  };

  final: {
    eyebrow: string;
    titleA: string;
    titleB: string;
    lead: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    needLabel: string;
    /** Four options, in the order of NEED_VALUES in AppComponent. */
    needOptions: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    sentTitle: string;
    /** Contains a `{name}` placeholder — see I18nService.format(). */
    sentBody: string;
    sentFallbackName: string;
    sendAnother: string;
    tagline: string;
    backToTop: string;
  };
}
