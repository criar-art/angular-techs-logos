import { Component, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'i.tech-icon.logo-pandas',
    templateUrl: './pandas.component.svg',
    styleUrls: ['./pandas.component.scss'],
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class PandasComponent {}
