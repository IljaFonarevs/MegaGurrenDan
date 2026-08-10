import { Injectable, computed, signal } from '@angular/core';

import { Dict, Lang, LANGS } from './dict';
import { en } from './en';
import { ru } from './ru';
import { lv } from './lv';

const DICTS: Record<Lang, Dict> = { en, ru, lv };
const STORAGE_KEY = 'gurrendan.lang';

/**
 * Runtime translation.
 *
 * Deliberately not `@angular/localize`: that compiles one bundle per locale
 * and needs a per-locale base-href, which would turn a single GitHub Pages
 * artifact into three and force a full reload to change language. This is one
 * scroll-driven component — switching has to be instant and in place.
 */
@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly current = signal<Lang>(this.initialLang());

  readonly lang = this.current.asReadonly();
  readonly dict = computed(() => DICTS[this.current()]);
  readonly langs = LANGS;

  constructor() {
    this.applyToDocument(this.current());
  }

  setLang(lang: Lang): void {
    if (lang === this.current()) return;
    this.current.set(lang);
    this.applyToDocument(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Private browsing / storage disabled — the choice just won't persist.
    }
  }

  /** Native name for the switcher, e.g. `nameOf('lv')` → "Latviešu". */
  nameOf(lang: Lang): string {
    return DICTS[lang].langName;
  }

  /** Fills `{placeholder}` slots, e.g. format(d.sentBody, { name: 'Kamina' }). */
  format(template: string, params: Record<string, string>): string {
    return template.replace(/\{(\w+)\}/g, (match, key: string) =>
      key in params ? params[key] : match
    );
  }

  private initialLang(): Lang {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    if (this.isLang(stored)) return stored;

    // navigator.language is e.g. "ru-RU" / "lv" — match on the primary subtag.
    const preferred = (navigator.languages ?? [navigator.language])
      .map((tag) => tag?.split('-')[0]?.toLowerCase())
      .find((tag) => this.isLang(tag));

    return this.isLang(preferred) ? preferred : 'en';
  }

  private isLang(value: string | null | undefined): value is Lang {
    return !!value && (LANGS as readonly string[]).includes(value);
  }

  /**
   * `lang` also drives the Cyrillic font swap in styles.css, so this has to
   * run on every change, not just on boot.
   */
  private applyToDocument(lang: Lang): void {
    const d = DICTS[lang];
    document.documentElement.lang = lang;
    document.title = d.docTitle;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', d.docDescription);
  }
}
