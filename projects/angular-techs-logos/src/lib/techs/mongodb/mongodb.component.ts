import { Component, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'i.tech-icon.logo-mongodb',
    templateUrl: './mongodb.component.svg',
    styleUrls: ['./mongodb.component.scss'],
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class MongodbComponent {}
