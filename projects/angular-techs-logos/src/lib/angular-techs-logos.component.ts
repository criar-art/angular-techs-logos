import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  booleanAttribute,
  computed,
  input,
} from '@angular/core';
import { NgComponentOutlet, NgTemplateOutlet } from '@angular/common';

import { Tech } from './techs/techs-data';
import { TechCategory } from './techs/meta';
import { TechNameInput, filterTechs, getTech } from './techs/filter';
import { loadedLogo } from './techs/logo-loader';
import { LogoPlaceholderDirective } from './techs/logo-placeholder.directive';

@Component({
  selector: 'angular-techs-logos',
  imports: [NgComponentOutlet, NgTemplateOutlet, LogoPlaceholderDirective],
  templateUrl: './angular-techs-logos.component.html',
  styleUrls: ['./angular-techs-logos.component.scss'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.vtl-mono]': 'mono()' },
})
export class AngularTechsLogosComponent {
  /** Render a single logo by tech name */
  readonly name = input<TechNameInput>();
  /** Show only these techs */
  readonly list = input<TechNameInput[]>();
  /** Show all techs except these */
  readonly hiddenLogos = input<TechNameInput[]>();
  /** Show only the techs of these categories */
  readonly category = input<TechCategory | TechCategory[]>();
  /** Show only the techs whose name contains this text */
  readonly search = input<string>();
  /** Size of each logo circle, e.g. "80px" (default "120px") */
  readonly size = input<string>();
  /** Custom caption for a single logo */
  readonly label = input<string>();
  /** Hide the caption (shown as tooltip) */
  readonly hiddenLabel = input(false, { transform: booleanAttribute });
  /** Render only the SVG icon(s), without wrapper/caption */
  readonly raw = input(false, { transform: booleanAttribute });
  /** Defer logos in collections until they approach the viewport. */
  readonly lazy = input(true, { transform: booleanAttribute });
  /** Link each logo to the tech's website (opens in a new tab) */
  readonly link = input(false, { transform: booleanAttribute });
  /** Show the logos in grayscale, in color on hover */
  readonly mono = input(false, { transform: booleanAttribute });
  /** Extra CSS class */
  readonly className = input<string | undefined>(undefined, { alias: 'class' });

  /** Single logo mode: `name` matches a tech and no `list` was given */
  readonly single = computed(() => {
    const name = this.name();
    return name && !this.list() ? getTech(name) : undefined;
  });

  readonly items = computed<Tech[]>(() => {
    const single = this.single();
    if (single) return [single];
    return filterTechs({
      list: this.list(),
      hiddenLogos: this.hiddenLogos(),
      category: this.category(),
      search: this.search(),
    });
  });

  /** The logo component, or undefined while its file downloads */
  readonly logo = loadedLogo;

  figureClass(tech: Tech): string[] {
    return [tech.name.toLowerCase(), (this.single() && this.className()) || ''];
  }
}
