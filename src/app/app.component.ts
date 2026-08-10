import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  NgZone,
  OnDestroy,
  ViewChild,
  inject,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';

import { STATS } from './data/projects';
import { Dict, Lang } from './i18n/dict';
import { I18nService } from './i18n/i18n.service';
import { ExamplesComponent } from './sections/examples/examples.component';
import { PartnerComponent } from './sections/partner/partner.component';

/**
 * Timing only — the copy for each hero message lives in the dictionaries
 * under `hero[i]`, in the same order.
 */
interface HeroWindow {
  from: number;        // scroll fraction [0..1] within the hero
  to: number;
  side: 'left' | 'right' | 'center';
  accent?: 'red' | 'bone';
}

interface MsgState {
  opacity: number;
  y: number;
  scale: number;
  blur: number;
}

/** Drives the "two lines forge a drill" formation in the hero background. */
interface FluxState {
  leftLen: number;   // 0..1  left line extension
  rightLen: number;  // 0..1  right line extension
  merge: number;     // 0..1  lines fold toward centre
  drill: number;     // 0..1  drill assembles / scales up
  spin: number;      // degrees
  fade: number;      // 0..1  overall opacity of lines + drill
}

interface Spark {
  x: number;
  y: number;
  delay: number;
  dur: number;
  size: number;
}

/** Values stored for the contact "what do you need broken?" select. */
const NEED_VALUES = ['Product', 'Automation', 'AI', 'Infrastructure'] as const;

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, DecimalPipe, ExamplesComponent, PartnerComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements AfterViewInit, OnDestroy {
  @ViewChild('heroSection') heroSection!: ElementRef<HTMLElement>;
  @ViewChild('heroVideo') heroVideo!: ElementRef<HTMLVideoElement>;

  private readonly i18n = inject(I18nService);

  /* ---- Language ---------------------------------------------- */
  readonly langs = this.i18n.langs;
  readonly stats = STATS;
  readonly needValues = NEED_VALUES;

  get t(): Dict {
    return this.i18n.dict();
  }

  get lang(): Lang {
    return this.i18n.lang();
  }

  setLang(lang: Lang): void {
    this.i18n.setLang(lang);
  }

  langName(lang: Lang): string {
    return this.i18n.nameOf(lang);
  }

  /* ---- Scroll-driven hero ------------------------------------ */
  heroProgress = 0;
  scrolledIntoSite = false;

  // Alternating sides: left, right, left, right … ending on "WHO THE HELL".
  readonly heroWindows: HeroWindow[] = [
    { from: 0.0, to: 0.18, side: 'left' },
    { from: 0.16, to: 0.34, side: 'right' },
    { from: 0.32, to: 0.5, side: 'left', accent: 'bone' },
    { from: 0.48, to: 0.66, side: 'right', accent: 'bone' },
    { from: 0.64, to: 0.82, side: 'left' },
    { from: 0.8, to: 1.0, side: 'center' },
  ];

  msgStates: MsgState[] = this.heroWindows.map(() => ({
    opacity: 0,
    y: 60,
    scale: 0.9,
    blur: 8,
  }));

  /* ---- "Two lines forge a drill" formation ------------------- */
  flux: FluxState = { leftLen: 0, rightLen: 0, merge: 0, drill: 0, spin: 0, fade: 1 };
  /** Latches once the final text shows; afterwards only sparks remain. */
  sparksOnly = false;

  readonly sparks: Spark[] = Array.from({ length: 26 }, (_, i) => {
    const angle = (i / 26) * Math.PI * 2 + (i % 4) * 0.7;
    const dist = 26 + ((i * 31) % 170);
    return {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist * 0.8,
      delay: (i % 8) * 0.14,
      dur: 1.1 + (i % 5) * 0.28,
      size: 3 + (i % 4),
    };
  });

  /* ---- Drill gate -------------------------------------------- */
  drillPower = 0;          // 0..100
  charging = false;
  preparing = false;       // the windup just before breaking through
  drilled = false;
  drillShake = false;
  flash = false;           // white breakthrough flash

  /** Debris left embedded around the shattered hole. */
  readonly rubble: { x: number; y: number; r: number; s: number; d: number }[] =
    Array.from({ length: 14 }, (_, i) => {
      const angle = (i / 14) * Math.PI * 2 + (i % 3) * 0.5;
      const dist = 30 + ((i * 17) % 26);   // % from centre, hugging the rim
      return {
        x: 50 + Math.cos(angle) * dist,
        y: 72 + Math.sin(angle) * dist * 0.62,
        r: (i * 53) % 360,
        s: 14 + ((i * 11) % 26),            // chunk size in px
        d: (i % 6) * 0.05,                  // settle delay
      };
    });

  /* ---- Contact ----------------------------------------------- */
  contact = { name: '', email: '', need: NEED_VALUES[0] as string, message: '' };
  contactSent = false;

  private rafScroll = 0;
  private rafDrill = 0;
  private observer?: IntersectionObserver;

  constructor(private host: ElementRef<HTMLElement>, private zone: NgZone) {}

  ngAfterViewInit(): void {
    this.updateScroll();
    this.forcePlay();

    // Reveal-on-scroll for the standard sections.
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            this.observer?.unobserve(e.target);
          }
        }
      },
      { threshold: 0.25 }
    );
    this.host.nativeElement
      .querySelectorAll('.reveal')
      .forEach((el) => this.observer!.observe(el));
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.rafScroll);
    cancelAnimationFrame(this.rafDrill);
    this.observer?.disconnect();
  }

  /** Keep the hero video muted and force it to start (autoplay policies). */
  private forcePlay(): void {
    const v = this.heroVideo?.nativeElement;
    if (!v) return;
    v.muted = true;            // always muted, no matter what
    v.defaultMuted = true;
    v.play().catch(() => {
      // Some browsers block until a gesture — retry on first interaction.
      const kick = () => {
        v.muted = true;
        v.play().catch(() => {});
        window.removeEventListener('pointerdown', kick);
        window.removeEventListener('scroll', kick);
      };
      window.addEventListener('pointerdown', kick, { once: true });
      window.addEventListener('scroll', kick, { once: true });
    });
  }

  /* ------------------------------------------------------------ */
  /*  HERO SCRUB                                                   */
  /* ------------------------------------------------------------ */
  @HostListener('window:scroll')
  @HostListener('window:resize')
  onScroll(): void {
    if (this.rafScroll) return;
    this.rafScroll = requestAnimationFrame(() => {
      this.rafScroll = 0;
      this.updateScroll();
    });
  }

  private updateScroll(): void {
    const hero = this.heroSection?.nativeElement;
    if (!hero) return;

    const scrollable = hero.offsetHeight - window.innerHeight;
    const passed = -hero.getBoundingClientRect().top;
    const p = scrollable > 0 ? this.clamp(passed / scrollable, 0, 1) : 0;
    this.heroProgress = p;
    this.scrolledIntoSite = passed > window.innerHeight * 0.4;

    // The drill video plays on its own (autoplay) and freezes on its last
    // frame — scroll only drives the text reveals and the line formation.

    // ---- Line → drill formation -------------------------------
    // Left line draws in first, the right line second; they then fold to the
    // centre and forge a spinning drill, which dissipates into sparks.
    this.flux = {
      leftLen: this.range(p, 0.0, 0.28),
      rightLen: this.range(p, 0.14, 0.46),
      merge: this.range(p, 0.46, 0.72),   // lines collapse into the centre point
      drill: this.range(p, 0.6, 0.9),     // drill emerges from that point
      spin: p * 540,
      fade: 1 - this.range(p, 0.84, 0.96),
    };
    // Once the final text is on screen the lines are gone for good — only the
    // sparks remain, even if the user scrolls back up.
    if (p >= 0.95) this.sparksOnly = true;

    // Per-message reveal windows.
    const last = this.heroWindows.length - 1;
    for (let i = 0; i < this.heroWindows.length; i++) {
      const m = this.heroWindows[i];
      const span = m.to - m.from;
      const fade = span * 0.32;
      // The first message is already on at the top; the last one holds to the end.
      const inT = i === 0 ? 1 : this.clamp((p - m.from) / fade, 0, 1);
      const outT = i === last ? 1 : this.clamp((m.to - p) / fade, 0, 1);
      const vis = Math.min(inT, outT);
      const st = this.msgStates[i];
      st.opacity = vis;
      st.y = (1 - inT) * 70 - (1 - outT) * 70;
      st.scale = 0.9 + vis * 0.12;
      st.blur = (1 - vis) * 10;
    }
  }

  /* ------------------------------------------------------------ */
  /*  DRILL GATE                                                  */
  /* ------------------------------------------------------------ */
  startCharge(ev?: Event): void {
    ev?.preventDefault();
    if (this.drilled || this.preparing) return;
    this.charging = true;
    this.runDrillLoop();
  }

  stopCharge(): void {
    this.charging = false;
  }

  /** A discrete tap (keyboard / quick click) gives a burst of power. */
  drillBurst(ev?: Event): void {
    ev?.preventDefault();
    if (this.drilled || this.preparing) return;
    this.drillPower = this.clamp(this.drillPower + 8, 0, 100);
    if (this.drillPower >= 100) this.prepareBreakthrough();
    else this.runDrillLoop();
  }

  private runDrillLoop(): void {
    if (this.rafDrill) return;
    const tick = () => {
      this.rafDrill = 0;
      if (this.drilled || this.preparing) return;

      // Slower climb so the drill must be held a good while; quicker bleed-off.
      if (this.charging) {
        this.drillPower = this.clamp(this.drillPower + 0.6, 0, 100);
      } else {
        this.drillPower = this.clamp(this.drillPower - 0.8, 0, 100);
      }

      if (this.drillPower >= 100) {
        this.prepareBreakthrough();
        return;
      }
      if (this.charging || this.drillPower > 0) {
        this.rafDrill = requestAnimationFrame(tick);
      }
    };
    this.rafDrill = requestAnimationFrame(tick);
  }

  /** Full power reached — wind up dramatically, THEN break through. */
  private prepareBreakthrough(): void {
    if (this.preparing || this.drilled) return;
    this.preparing = true;
    this.charging = false;
    this.drillPower = 100;
    this.drillShake = true;            // violent rumble during the windup
    setTimeout(() => this.breakThrough(), 1500);
  }

  private breakThrough(): void {
    if (this.drilled) return;
    this.drilled = true;
    this.preparing = false;
    this.drillShake = false;
    this.flash = true;                 // blinding burst as the wall shatters
    setTimeout(() => (this.flash = false), 750);
    // Let the reveal render, then carry the user through the hole.
    setTimeout(() => {
      this.host.nativeElement
        .querySelector('#breakthrough')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 1000);
  }

  /** 0..1 charge level, for binding glow/aura intensity. */
  get drillCharge(): number {
    return this.drillPower / 100;
  }

  /* spinning intensity for the drill bit, scales with power */
  get drillSpin(): number {
    if (this.preparing) return 0.1;                  // screaming overdrive
    return 1.5 - (this.drillPower / 100) * 1.38;     // seconds per rotation
  }

  /* ------------------------------------------------------------ */
  /*  CONTACT                                                     */
  /* ------------------------------------------------------------ */
  submitContact(form: { valid: boolean | null }): void {
    if (!form.valid) return;
    // No backend yet — this is the front line. Acknowledge the will to connect.
    this.contactSent = true;
  }

  resetContact(): void {
    this.contactSent = false;
    this.contact = { name: '', email: '', need: NEED_VALUES[0], message: '' };
  }

  /** Confirmation line, with the sender's name folded into `{name}`. */
  get sentMessage(): string {
    return this.i18n.format(this.t.final.sentBody, {
      name: this.contact.name || this.t.final.sentFallbackName,
    });
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private clamp(n: number, lo: number, hi: number): number {
    return Math.max(lo, Math.min(hi, n));
  }

  /** Normalised 0..1 progress of `n` across the [a, b] window. */
  private range(n: number, a: number, b: number): number {
    return this.clamp((n - a) / (b - a), 0, 1);
  }
}
