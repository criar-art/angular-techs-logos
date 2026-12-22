# angular-techs-logos

A list with logos company and techs

<img alt="A list with logos company and techs screenshot" width="100%" src="https://raw.githubusercontent.com/criar-art/angular-techs-logos/master/public/screen-angular-techs-logos.png" />

Install
```bash
npm install angular-techs-logos
```

## Compatibility

| angular-techs-logos | Angular |
| --- | --- |
| 2.x | 21.2+ / 22.x |
| 1.x | 19.x / 20.x / 21.x |
| 0.x | 18.x |

Requires Node.js `^22.22.3 || ^24.15.0` (same as Angular 22) for development.

Using an older Angular version? Install the matching major version, e.g. `npm install angular-techs-logos@1`.

Usage basic
```ts
import AngularTechsLogosModule from 'angular-techs-logos';

// Example of imports within @NgModule or @Component
imports: [ AngularTechsLogosModule ]
```

```html
<!-- list all logos -->
<angular-techs-logos />

<!-- single icon -->
<angular-techs-logos name="javascript" />

<!-- list limited logos -->
<angular-techs-logos [list]="['angular','javascript', 'react', 'angular']" />

<!-- list all logos with hiddenLogos -->
<angular-techs-logos [hiddenLogos]="['angular','javascript', 'react', 'angular', 'android']" />

<!-- Hidden label -->
<angular-techs-logos name="javascript" [hiddenLabel]="true" />
<angular-techs-logos [hiddenLabel]="true" />

<!-- single change label name -->
<angular-techs-logos name="javascript" label="New JavaScript" />

<!-- Modification of size component -->
<angular-techs-logos name="javascript" size="220px" />

<!-- raw -->
<angular-techs-logos name="angular" [raw]="true" />
```
