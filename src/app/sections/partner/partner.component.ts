import { Component, inject } from '@angular/core';

import { Dict } from '../../i18n/dict';
import { I18nService } from '../../i18n/i18n.service';

@Component({
  selector: 'app-partner',
  standalone: true,
  templateUrl: './partner.component.html',
  styleUrl: './partner.component.css',
})
export class PartnerComponent {
  private readonly i18n = inject(I18nService);

  readonly url = 'https://maxunlimited.eu/';

  get t(): Dict {
    return this.i18n.dict();
  }
}
