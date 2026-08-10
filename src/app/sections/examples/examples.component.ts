import { Component, inject } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

import { FEATURED, SECOND_STAGE, Project } from '../../data/projects';
import { Dict, ProjectCopy } from '../../i18n/dict';
import { I18nService } from '../../i18n/i18n.service';

@Component({
  selector: 'app-examples',
  standalone: true,
  imports: [NgTemplateOutlet],
  templateUrl: './examples.component.html',
  styleUrl: './examples.component.css',
})
export class ExamplesComponent {
  private readonly i18n = inject(I18nService);

  /** Four headline cases, then the rest as a compact rack. */
  readonly featured = FEATURED;
  readonly secondStage = SECOND_STAGE;

  /** Task counts per column in the Fractal board mockup. */
  readonly boardCols = [[0, 1, 2], [0, 1], [0, 1, 2, 3]];
  /** Render-queue tiles in the product-media mockup. */
  readonly queueTiles = [0, 1, 2, 3, 4, 5, 6, 7];
  /** Terminal lines in the network mockup. */
  readonly consoleLines = [82, 54, 68, 40, 74, 48];

  get t(): Dict {
    return this.i18n.dict();
  }

  copy(p: Project): ProjectCopy {
    return this.t.projects[p.id];
  }

  /** "01", "02", … — index plates run continuously across both groups. */
  num(i: number): string {
    return String(i + 1).padStart(2, '0');
  }
}
