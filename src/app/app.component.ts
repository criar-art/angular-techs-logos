import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NucleusAngularApp } from 'nucleus-angular';

import pkg from '../../package.json';
import pkgNPM from '../../projects/angular-techs-logos/package.json';
import { ExampleComponent } from './app.example';
import { ListTechsComponent } from './list-techs/list-techs.component';

@Component({
    selector: 'app-root',
    imports: [NucleusAngularApp, ListTechsComponent],
    templateUrl: './app.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './app.component.scss'
})
export class AppComponent {
  public appVersion;
  public angularVersion;
  public configNucleus: {
    name: string;
    github: string;
    npm: string;
    appVersion: string;
    angularVersion: string;
    stepsInstall: Array<{ name: string; language: string; content: string }>;
  };

  constructor() {
    this.appVersion = pkgNPM.version;
    this.angularVersion = pkg.dependencies?.['@angular/core'].replace('^', '');
    this.configNucleus = {
      name: 'angular-techs-logos',
      github: 'https://github.com/criar-art/angular-techs-logos',
      npm: 'https://www.npmjs.com/package/angular-techs-logos',
      appVersion: this.appVersion,
      angularVersion: this.angularVersion,
      stepsInstall: [
        {
          name: 'Install',
          language: 'bash',
          content: `npm install angular-techs-logos`,
        },
        {
          name: 'Usage',
          language: 'tsx',
          content: ExampleComponent,
        },
        {
          name: 'Single logo',
          language: 'tsx',
          content: `<angular-techs-logos name="angular" />
<angular-techs-logos name="angular" label="Angular 22" />`,
        },
        {
          name: 'list',
          language: 'tsx',
          content: `<angular-techs-logos [list]="['vue', 'react', 'angular', 'svelte']" />`,
        },
        {
          name: 'hiddenLogos',
          language: 'tsx',
          content: `<angular-techs-logos [hiddenLogos]="['android', 'apple', 'windows']" />`,
        },
        {
          name: 'category and search',
          language: 'tsx',
          content: `<angular-techs-logos category="ai" />
<angular-techs-logos [category]="['frontend', 'backend']" search="js" />`,
        },
        {
          name: 'link, mono and size',
          language: 'tsx',
          content: `<angular-techs-logos [list]="['angular', 'vite', 'vitest']" link mono size="80px" />`,
        },
        {
          name: 'hiddenLabel',
          language: 'tsx',
          content: `<angular-techs-logos name="angular" hiddenLabel />`,
        },
        {
          name: 'raw',
          language: 'tsx',
          content: `<angular-techs-logos name="angular" raw />
<angular-techs-logos category="brazil" raw />`,
        },
        {
          name: 'Individual logos',
          language: 'tsx',
          content: `// Standalone logos: only the imported ones end up in your bundle
import { ClaudeLogo, AngularLogo } from 'angular-techs-logos';

// imports: [ClaudeLogo, AngularLogo]
<logo-claude />
<logo-angular style="font-size: 48px" />`,
        },
        {
          name: 'Helpers',
          language: 'tsx',
          content: `import { filterTechs, getTech, techCategories } from 'angular-techs-logos';

filterTechs({ category: 'brazil', search: 'pay' }); // PicPay
getTech('claude')?.url; // https://claude.ai`,
        },
      ],
    };
  }
}
