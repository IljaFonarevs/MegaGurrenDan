import { PROJECTS } from '../data/projects';
import { Dict, LANGS } from './dict';
import { en } from './en';
import { ru } from './ru';
import { lv } from './lv';

/**
 * The `Dict` interface already makes a missing key a compile error. These
 * cover what the type system can't: empty strings, wrong-length arrays, and
 * copy that was pasted from another language and never translated.
 */
const DICTS: Record<string, Dict> = { en, ru, lv };

describe('translations', () => {
  for (const lang of LANGS) {
    const d = DICTS[lang];

    it(`[${lang}] has copy for every project`, () => {
      for (const p of PROJECTS) {
        const c = d.projects[p.id];
        expect(c).withContext(`${lang}/${p.id}`).toBeTruthy();
        expect(c.title.trim().length).withContext(`${lang}/${p.id} title`).toBeGreaterThan(0);
        expect(c.hook.trim().length).withContext(`${lang}/${p.id} hook`).toBeGreaterThan(0);
        expect(c.body.trim().length).withContext(`${lang}/${p.id} body`).toBeGreaterThan(40);
        expect(c.highlights.length).withContext(`${lang}/${p.id} highlights`).toEqual(3);
        for (const h of c.highlights) {
          expect(h.trim().length).withContext(`${lang}/${p.id} highlight`).toBeGreaterThan(0);
        }
      }
    });

    it(`[${lang}] has no leftover internal notes`, () => {
      expect(JSON.stringify(d).toLowerCase()).not.toContain('internal:');
    });
  }

  it('translates project bodies away from the English source', () => {
    for (const p of PROJECTS) {
      for (const lang of ['ru', 'lv'] as const) {
        expect(DICTS[lang].projects[p.id].body)
          .withContext(`${lang}/${p.id} body is still the English string`)
          .not.toEqual(en.projects[p.id].body);
      }
    }
  });

  it('keeps the hero, stat and need-option arrays the same length in every language', () => {
    for (const lang of LANGS) {
      expect(DICTS[lang].hero.length).withContext(`${lang} hero`).toEqual(en.hero.length);
      expect(DICTS[lang].statLabels.length).withContext(`${lang} stats`).toEqual(en.statLabels.length);
      expect(DICTS[lang].final.needOptions.length)
        .withContext(`${lang} need options`)
        .toEqual(en.final.needOptions.length);
      expect(DICTS[lang].partner.services.length)
        .withContext(`${lang} partner services`)
        .toEqual(en.partner.services.length);
    }
  });
});
