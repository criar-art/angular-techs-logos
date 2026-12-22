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
import { AngularTechsLogosComponent } from 'angular-techs-logos';

// Standalone components
imports: [AngularTechsLogosComponent]

// NgModule apps can keep using the module
import { AngularTechsLogosModule } from 'angular-techs-logos';
imports: [AngularTechsLogosModule]
```

```html
<!-- list all logos -->
<angular-techs-logos />

<!-- single icon, with a custom label -->
<angular-techs-logos name="javascript" />
<angular-techs-logos name="javascript" label="New JavaScript" />

<!-- list limited logos -->
<angular-techs-logos [list]="['angular', 'javascript', 'react', 'vue']" />

<!-- list all logos with hiddenLogos -->
<angular-techs-logos [hiddenLogos]="['angular', 'javascript', 'react', 'vue', 'android']" />

<!-- by category, and search by name -->
<angular-techs-logos category="ai" />
<angular-techs-logos [category]="['frontend', 'backend']" search="js" />

<!-- link to the official website, grayscale until hover, smaller circles -->
<angular-techs-logos [list]="['angular', 'vite', 'vitest']" link mono size="80px" />

<!-- Hidden label -->
<angular-techs-logos name="javascript" hiddenLabel />

<!-- raw (only the SVGs) -->
<angular-techs-logos name="angular" raw />
```

## Inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `TechName` | – | Single tech, e.g. `"angular"` (case insensitive) |
| `label` | `string` | tech name | Custom label for a single tech |
| `list` | `TechName[]` | – | Techs to show (takes precedence over `name`) |
| `hiddenLogos` | `TechName[]` | – | Techs to hide from the full list |
| `category` | `TechCategory \| TechCategory[]` | – | Show only these categories |
| `search` | `string` | – | Show only the techs whose name contains this text |
| `link` | `boolean` | `false` | Link each logo to the tech's website (new tab) |
| `mono` | `boolean` | `false` | Grayscale logos, in color on hover |
| `size` | `string` | `"120px"` | Size of each logo circle |
| `hiddenLabel` | `boolean` | `false` | Show the label only as a tooltip |
| `class` | `string` | – | Extra CSS class |
| `raw` | `boolean` | `false` | Render only the SVG, without figure and label |

## Categories

Every logo has one category. Use `category` with one id or a list of ids:

| Category | Label | Logos |
| --- | --- | --- |
| `ai` | AI & Data | 25 |
| `language` | Languages | 32 |
| `frontend` | Frontend | 28 |
| `backend` | Backend | 28 |
| `database` | Databases | 11 |
| `devops` | DevOps | 18 |
| `cloud` | Cloud | 9 |
| `tool` | Tools | 37 |
| `mobile` | Mobile & Desktop | 9 |
| `os` | Operating systems | 18 |
| `browser` | Browsers | 8 |
| `social` | Social & Media | 26 |
| `productivity` | Productivity | 12 |
| `games` | Games & 3D | 5 |
| `finance` | Finance | 13 |
| `company` | Companies | 48 |
| `brazil` | Brazil | 11 |

## Individual logos

Each logo is also exported on its own, so your bundle only includes the logos you import (usually 1–5 kB each, instead of the whole set):

**Which one to use?** Both show the same logo, but they serve different cases:

| | `<angular-techs-logos name="claude" />` | `<logo-claude />` |
| --- | --- | --- |
| What goes into your bundle | the whole set (~1 MB) | only the logos you import |
| Circle, label, `link`, `mono`, `size` | yes | no, just the SVG (size it with `font-size` or CSS) |
| Name chosen at runtime (`[name]="tech"`) | yes | no |

Use the component for lists, galleries and dynamic names; use individual logos when you only need a few fixed icons.

```ts
import { ClaudeLogo, AngularLogo } from 'angular-techs-logos';

@Component({
  imports: [ClaudeLogo, AngularLogo],
  template: `
    <logo-claude />
    <logo-angular style="font-size: 48px" />
  `,
})
```

Each logo is a standalone component whose tag is `logo-` plus the tech name in lowercase without symbols (`<logo-claude>`, `<logo-nextjs>`, `<logo-googlecloud>`). The exceptions are `<logo-csharp>` (C#) and `<logo-cpp>` (C++).

Standalone logos are `1em` tall (set `font-size`, or `width`/`height`) and, when the theme variables below are not set, their monochrome parts follow the text color (`currentColor`). The class name is the tech name in PascalCase plus `Logo`: `ClaudeLogo`, `NextJsLogo`, `CSharpLogo`, `CPlusPlusLogo`.

## Helpers and types

```ts
import { techs, techCategories, filterTechs, getTech } from 'angular-techs-logos';
import type { Tech, TechName, TechCategory } from 'angular-techs-logos';

filterTechs({ category: 'brazil', search: 'pay' }); // [{ name: 'PicPay', ... }]
getTech('claude')?.url; // 'https://claude.ai'
techCategories; // [{ id: 'ai', label: 'AI & Data' }, ...]
```

`TechName` lists every logo name, so editors suggest them for `name`, `list` and `hiddenLogos` (any string is still accepted, case insensitive).

## Theming

| CSS variable | Default (light / dark) | Used for |
| --- | --- | --- |
| `--vtl-background-svg` | `#000` / `#fff` | Monochrome parts of the logos |
| `--vtl-background-svg-invert` | `#fff` / `#000` | Details drawn over them |
| `--vtl-background` | translucent | Circle border and hover |
| `--vtl-size` | `120px` | Circle size (set by the `size` prop) |

Dark mode follows `prefers-color-scheme` or a `darkmode` class on `body`.

## Available logos (338)

Use the name in `name`, `list` or `hiddenLogos` (case insensitive):

`acer`, `adidas`, `adobe`, `adyen`, `airbnb`, `aliexpress`, `alpinejs`, `amd`, `amex`, `android`, `androidstudio`, `angular`, `ansible`, `anthropic`, `apache`, `apple`, `appstore`, `archlinux`, `arduino`, `argo`, `astro`, `asus`, `auth0`, `aws`, `azure`, `babel`, `backbone`, `baidu`, `binance`, `biome`, `bitbucket`, `bitcoin`, `blender`, `bluesky`, `bolt`, `booking`, `bootstrap`, `bun`, `burgerking`, `c`, `c#`, `c++`, `capacitor`, `cassandra`, `centos`, `chatgpt`, `chrome`, `circleci`, `cisco`, `claude`, `clerk`, `clojure`, `cloudflare`, `cobol`, `cocacola`, `codepen`, `coinbase`, `copilot`, `css`, `cursor`, `cypress`, `d3`, `dart`, `datadog`, `debian`, `deepin`, `deepseek`, `deezer`, `dell`, `deno`, `digitalocean`, `discord`, `django`, `docker`, `dotnet`, `dribbble`, `drizzle`, `dropbox`, `drupal`, `duckduckgo`, `ebanx`, `eclipse`, `edge`, `elasticsearch`, `electron`, `elementaryos`, `elixir`, `elo`, `ember`, `esbuild`, `eslint`, `ethereum`, `evernote`, `expo`, `express`, `facebook`, `fastapi`, `fastify`, `fedora`, `figma`, `firebase`, `firefox`, `flutter`, `fortran`, `freebsd`, `gatsby`, `gemini`, `git`, `github`, `githubactions`, `githubcopilot`, `gitlab`, `go`, `godot`, `google`, `googlecloud`, `grafana`, `graphql`, `graylog`, `grok`, `gulp`, `haskell`, `hbomax`, `helm`, `heroku`, `homebrew`, `hono`, `hp`, `html`, `htmx`, `hubspot`, `huggingface`, `ibm`, `ifood`, `insomnia`, `instagram`, `intel`, `intellij`, `ionic`, `java`, `javascript`, `jenkins`, `jest`, `jetbrains`, `jira`, `jquery`, `julia`, `jupyter`, `kafka`, `kalilinux`, `karma`, `klarna`, `kotlin`, `kubernets`, `langchain`, `laravel`, `lenovo`, `less`, `lg`, `linkedin`, `linux`, `lit`, `lovable`, `lua`, `macos`, `mailchimp`, `manjaro`, `mariadb`, `markdown`, `mastercard`, `mastodon`, `mcdonalds`, `mercadopago`, `meta`, `microsoft`, `mint`, `mistral`, `mongodb`, `mozilla`, `mui`, `mysql`, `n8n`, `nasa`, `neo4j`, `neovim`, `nestjs`, `netflix`, `netlify`, `next.js`, `nginx`, `nike`, `nixos`, `node`, `notion`, `npm`, `nubank`, `numpy`, `nuxt`, `nvidia`, `nx`, `obsidian`, `ollama`, `openai`, `opensuse`, `opera`, `oracle`, `pagseguro`, `pandas`, `paypal`, `perl`, `perplexity`, `php`, `picpay`, `pinia`, `pinterest`, `pix`, `playstore`, `playwright`, `pnpm`, `postgresql`, `postman`, `preact`, `prettier`, `primevideo`, `prisma`, `prometheus`, `puma`, `pwa`, `python`, `pytorch`, `qualcomm`, `qwen`, `qwik`, `r`, `rabbitmq`, `rails`, `railway`, `raspberry`, `react`, `reddit`, `redhat`, `redis`, `redux`, `remix`, `replit`, `revolut`, `ruby`, `rust`, `safari`, `salesforce`, `samsung`, `sanity`, `sap`, `sass`, `scala`, `sentry`, `shadcn`, `shopee`, `shopify`, `slack`, `slackware`, `snapchat`, `snapdragon`, `solid`, `sony`, `soundcloud`, `spacex`, `spotify`, `springboot`, `sqlite`, `stackoverflow`, `starbucks`, `steam`, `storybook`, `strapi`, `stripe`, `stylus`, `supabase`, `svelte`, `swagger`, `swift`, `tailwind`, `tanstack`, `tauri`, `teams`, `telegram`, `tensorflow`, `terraform`, `tesla`, `threads`, `threejs`, `tiktok`, `tomcat`, `tor`, `totvs`, `trello`, `trpc`, `tumblr`, `turbo`, `twilio`, `twitch`, `typescript`, `uber`, `ubuntu`, `unity`, `unreal`, `utorrent`, `v0`, `vercel`, `vim`, `visa`, `visualcode`, `vite`, `vitest`, `vivo`, `vk`, `vtex`, `vue`, `vulkan`, `webassembly`, `webpack`, `webstorm`, `whatsapp`, `windows`, `windsurf`, `wise`, `wix`, `wordpress`, `x`, `xcode`, `yandex`, `yarn`, `youtube`, `zapier`, `zara`, `zed`, `zig`, `zoom`
