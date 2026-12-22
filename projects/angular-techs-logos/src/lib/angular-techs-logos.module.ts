import { NgModule } from '@angular/core';
import { AngularTechsLogosComponent } from './angular-techs-logos.component';

/**
 * Kept for apps that use NgModules. The component and every logo are standalone,
 * so `imports: [AngularTechsLogosComponent]` works without this module.
 */
@NgModule({
  imports: [AngularTechsLogosComponent],
  exports: [AngularTechsLogosComponent],
})
export class AngularTechsLogosModule {}
