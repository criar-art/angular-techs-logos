import { Component, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'i.tech-icon.logo-aws',
    templateUrl: './aws.component.svg',
    styleUrls: ['./aws.component.scss'],
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AwsComponent { }
