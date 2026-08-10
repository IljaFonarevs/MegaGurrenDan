import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should expose the hero messages', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.heroWindows.length).toBeGreaterThan(0);
    expect(app.msgStates.length).toEqual(app.heroWindows.length);
  });

  it('should have hero copy for every scroll window in every language', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    for (const lang of app.langs) {
      app.setLang(lang);
      expect(app.t.hero.length)
        .withContext(`hero copy count for "${lang}"`)
        .toEqual(app.heroWindows.length);
    }
  });

  it('should have a label for every statistic and need option', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    for (const lang of app.langs) {
      app.setLang(lang);
      expect(app.t.statLabels.length).toEqual(app.stats.length);
      expect(app.t.final.needOptions.length).toEqual(app.needValues.length);
    }
  });

  it('should switch the document language', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    app.setLang('lv');
    expect(document.documentElement.lang).toEqual('lv');
    app.setLang('en');
    expect(document.documentElement.lang).toEqual('en');
  });

  it('should break through the gate once drill power is maxed', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const app = fixture.componentInstance;
    expect(app.drilled).toBeFalse();
    // simulate repeated drill bursts
    for (let i = 0; i < 10 && !app.drilled; i++) {
      app.drillBurst();
    }
    expect(app.drilled).toBeTrue();
  });

  it('should render the brand mark in the nav', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.brand-name')?.textContent).toContain('GURRENDAN');
  });
});
