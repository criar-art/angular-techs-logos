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

## Available logos (218)

Use the name in `name`, `list` or `hiddenLogos` (case insensitive):

`amd`, `android`, `androidstudio`, `angular`, `ansible`, `anthropic`, `apache`, `apple`, `appstore`, `archlinux`, `arduino`, `astro`, `aws`, `azure`, `backbone`, `baidu`, `biome`, `bitbucket`, `blender`, `bluesky`, `bootstrap`, `bun`, `c#`, `c++`, `capacitor`, `centos`, `chatgpt`, `chrome`, `circleci`, `cisco`, `claude`, `cloudflare`, `cobol`, `codepen`, `copilot`, `css`, `cursor`, `cypress`, `d3`, `dart`, `debian`, `deepin`, `deepseek`, `deezer`, `deno`, `digitalocean`, `discord`, `django`, `docker`, `dribbble`, `dropbox`, `drupal`, `duckduckgo`, `eclipse`, `edge`, `electron`, `elementaryos`, `elixir`, `elo`, `ember`, `eslint`, `evernote`, `expo`, `express`, `facebook`, `fastapi`, `fedora`, `figma`, `firebase`, `firefox`, `flutter`, `fortran`, `gemini`, `git`, `github`, `githubactions`, `githubcopilot`, `gitlab`, `go`, `godot`, `google`, `googlecloud`, `grafana`, `graphql`, `graylog`, `gulp`, `hbomax`, `hp`, `html`, `htmx`, `huggingface`, `ibm`, `instagram`, `intellij`, `ionic`, `java`, `javascript`, `jenkins`, `jest`, `jetbrains`, `jira`, `kalilinux`, `karma`, `kotlin`, `kubernets`, `laravel`, `less`, `linkedin`, `linux`, `lua`, `macos`, `manjaro`, `mariadb`, `mastodon`, `meta`, `microsoft`, `mint`, `mistral`, `mongodb`, `mozilla`, `mysql`, `neovim`, `nestjs`, `netflix`, `netlify`, `next.js`, `nginx`, `node`, `notion`, `npm`, `nuxt`, `nvidia`, `nx`, `ollama`, `openai`, `opensuse`, `opera`, `oracle`, `pandas`, `perplexity`, `php`, `pinia`, `pinterest`, `playstore`, `playwright`, `pnpm`, `postgresql`, `postman`, `prettier`, `primevideo`, `prisma`, `pwa`, `python`, `qwik`, `raspberry`, `react`, `reddit`, `redhat`, `redis`, `redux`, `ruby`, `rust`, `safari`, `sass`, `sentry`, `shopify`, `slack`, `slackware`, `snapdragon`, `solid`, `soundcloud`, `spacex`, `spotify`, `springboot`, `stackoverflow`, `steam`, `storybook`, `stripe`, `stylus`, `supabase`, `svelte`, `swift`, `tailwind`, `tauri`, `teams`, `telegram`, `tensorflow`, `terraform`, `threads`, `threejs`, `tiktok`, `tomcat`, `tor`, `trello`, `tumblr`, `turbo`, `twitch`, `typescript`, `ubuntu`, `unity`, `unreal`, `utorrent`, `vercel`, `visualcode`, `vite`, `vitest`, `vk`, `vue`, `webpack`, `whatsapp`, `windows`, `wordpress`, `x`, `xcode`, `yandex`, `yarn`, `youtube`, `zig`
