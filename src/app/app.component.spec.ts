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
    expect(app.heroMessages.length).toBeGreaterThan(0);
    expect(app.msgStates.length).toEqual(app.heroMessages.length);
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
