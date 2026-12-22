import { isPlatformBrowser } from '@angular/common';
import { Directive, ElementRef, PendingTasks, PLATFORM_ID, effect, inject, input, signal } from '@angular/core';
import { loadLogo, loadedLogo } from './logo-loader';
import { observeLogo } from './observe-logo';
import type { Tech } from './techs-data';

@Directive({
  selector: '[techLoadLogo]',
  host: {
    '[class.tech-icon-loading]': 'loading()',
    '[class.tech-icon-unavailable]': 'unavailable()',
    '[attr.title]': 'unavailable() ? "Logo unavailable" : null',
  },
})
export class LogoPlaceholderDirective {
  readonly tech = input.required<Tech>({ alias: 'techLoadLogo' });
  readonly eager = input(false);
  protected readonly loading = signal(false);
  protected readonly unavailable = signal(false);

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly pendingTasks = inject(PendingTasks);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  constructor() {
    effect((onCleanup) => {
      const tech = this.tech();
      const eager = this.eager();
      let active = true;

      const start = () => {
        this.loading.set(true);
        this.pendingTasks.run(async () => {
          await loadLogo(tech);
          if (!active) return;

          this.loading.set(false);
          this.unavailable.set(!loadedLogo(tech));
        });
      };

      if (eager) {
        start();
        onCleanup(() => { active = false; });
      } else if (this.isBrowser) {
        const unobserve = observeLogo(this.element.nativeElement, start);
        onCleanup(() => {
          active = false;
          unobserve();
        });
      }
    });
  }
}
