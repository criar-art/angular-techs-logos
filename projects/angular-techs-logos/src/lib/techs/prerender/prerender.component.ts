import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'i.tech-icon.logo-prerender',
  templateUrl: './prerender.component.svg',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LogoPrerenderComponent {}
