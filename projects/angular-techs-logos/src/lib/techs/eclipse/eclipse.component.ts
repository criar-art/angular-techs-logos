import { Component, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'i.tech-icon.logo-eclipse',
    templateUrl: './eclipse.component.svg',
    styleUrls: ['./eclipse.component.scss'],
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class EclipseComponent {}
