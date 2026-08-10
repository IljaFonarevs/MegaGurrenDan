import { FEATURED, PROJECTS, SECOND_STAGE, STATS } from './projects';

describe('project grouping', () => {
  it('splits into four headline cases and the rest', () => {
    expect(FEATURED.length).toEqual(4);
    expect(SECOND_STAGE.length).toEqual(PROJECTS.length - FEATURED.length);
  });

  /** A project with a missing or mistyped tier would silently vanish. */
  it('accounts for every project in exactly one group', () => {
    const grouped = [...FEATURED, ...SECOND_STAGE].map((p) => p.id).sort();
    expect(grouped).toEqual(PROJECTS.map((p) => p.id).sort());
  });

  it('leads with Alunera and Fractal', () => {
    expect(FEATURED[0].id).toEqual('alunera');
    expect(FEATURED[1].id).toEqual('fractal');
  });

  it('has unique ids and at least one stack tag each', () => {
    expect(new Set(PROJECTS.map((p) => p.id)).size).toEqual(PROJECTS.length);
    for (const p of PROJECTS) {
      expect(p.tags.length).withContext(`${p.id} tags`).toBeGreaterThan(0);
    }
  });

  it('keeps the "systems shipped" stat in step with the project list', () => {
    expect(STATS[0].value).toEqual(PROJECTS.length);
  });
});
