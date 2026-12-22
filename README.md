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
| `lazy` | `boolean` | `true` | Load logos in collections as they approach the viewport |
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

## Bundle size

Each logo is a separate file. A single logo selected by name starts loading immediately. In a collection, logos start loading shortly before they enter the viewport. The component caches each loaded logo.

```html
<!-- downloads only the Claude logo -->
<angular-techs-logos name="claude" />

<!-- Brazilian logos are loaded as they approach the viewport -->
<angular-techs-logos category="brazil" />
```

Your main bundle gets only the component and the list of names, URLs and categories, never the SVGs. A placeholder reserves the icon’s space and shows a spinner while the file is downloading.

Use `[lazy]="false"` to start all matching downloads immediately. Server rendering waits for eager logos as pending tasks. Deferred logos use placeholders until the browser renders them near the viewport.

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
| `--vtl-svg-dark` | unset / `#fff` | Dark brand parts (black text, navy marks) on dark backgrounds. Unset keeps the original brand color |
| `--vtl-background` | translucent | Circle border and hover |
| `--vtl-size` | `120px` | Circle size (set by the `size` prop) |

Dark mode follows `prefers-color-scheme` or a `darkmode` class on `body`.

With your own theme, set the variables in its dark mode, for example `[data-theme='dark'] { --vtl-background-svg: #fff; --vtl-background-svg-invert: #000; --vtl-svg-dark: #fff; }`. `--vtl-svg-dark` is only applied by the `darkmode` class (not by `prefers-color-scheme`), so a light site never gets white logos.

## Available logos (1553)

Use the name in `name`, `list` or `hiddenLogos` (case insensitive). The old names `html5`, `turbo` and `linux tux` still work and show `html`, `turborepo` and `linux`. The live demo supports filtering by name and category.

<details>
<summary>Full alphabetical list</summary>

`100tb`, `500px`, `acer`, `activecampaign`, `activeloop`, `adidas`, `adobe`, `adobe after effects`, `adobe animate`, `adobe dreamweaver`, `adobe illustrator`, `adobe incopy`, `adobe indesign`, `adobe lightroom`

`adobe photoshop`, `adobe premiere`, `adobe xd`, `adonisjs`, `adroll`, `adyen`, `aerogear`, `aerospike`, `aha!`, `aider`, `airbnb`, `airbrake`, `airbyte`, `airtable`

`aix`, `akamai`, `akka`, `alfresco`, `algolia`, `aliexpress`, `alpinejs`, `altair`, `amazon bedrock`, `amazon chime`, `amazon connect`, `amd`, `amex`, `amp`

`ampersand.js`, `amplication`, `amplitude`, `analogjs`, `android`, `androidstudio`, `angellist`, `angular`, `ansible`, `ant design`, `anthropic`, `antigravity`, `apache`, `apache airflow`

`apache aurora`, `apache camel`, `apache cloudstack`, `apache hadoop`, `apache sedona`, `apiary`, `apidog`, `apify`, `apollo graphql`, `apostrophe`, `app center`, `appbase`, `appcircle`, `appcode`

`appdynamics`, `appium`, `apple`, `apple pay`, `applitools`, `appsignal`, `appstore`, `apptentive`, `appveyor`, `appwrite`, `arangodb`, `arc`, `architect`, `archlinux`

`arduino`, `argo`, `arm`, `armory`, `asana`, `asciidoctor`, `assembla`, `astro`, `astronomer`, `asus`, `asyncapi`, `atlassian`, `atom`, `atomic`

`atomico`, `aurelia`, `auth0`, `authy`, `autoit`, `autoprefixer`, `ava`, `awesome`, `aws`, `aws amplify`, `aws api gateway`, `aws app mesh`, `aws appflow`, `aws appsync`

`aws athena`, `aws aurora`, `aws backup`, `aws batch`, `aws certificate manager`, `aws cloudformation`, `aws cloudfront`, `aws cloudsearch`, `aws cloudtrail`, `aws cloudwatch`, `aws codebuild`, `aws codecommit`, `aws codedeploy`, `aws codepipeline`

`aws codestar`, `aws cognito`, `aws config`, `aws documentdb`, `aws dynamodb`, `aws ec2 (elastic compute cloud)`, `aws ecs (elastic container service)`, `aws eks (elastic kubernetes service)`, `aws elastic beanstalk`, `aws elasticache`, `aws elb (elastic load balancing)`, `aws eventbridge`, `aws fargate`, `aws glacier`

`aws glue`, `aws iam (identity and access management)`, `aws keyspaces`, `aws kinesis`, `aws kms (key management service)`, `aws lake formation`, `aws lambda`, `aws lightsail`, `aws mq`, `aws msk (managed streaming for kafka)`, `aws neptune`, `aws open search`, `aws opworks`, `aws quicksight`

`aws rds (relational database service)`, `aws redshift`, `aws route 53`, `aws s3 (simple storage service)`, `aws secrets manager`, `aws ses (simple email service)`, `aws shield`, `aws sns (simple notification service)`, `aws sqs (simple queue service)`, `aws step functions`, `aws systems manager`, `aws timestream`, `aws vpc (virtual private cloud)`, `aws waf (web application firewall)`

`aws x-ray`, `axios`, `azure`, `babel`, `backbone`, `backerkit`, `baidu`, `baker street`, `balena`, `bamboo`, `basecamp`, `basekit`, `baseline`, `baseten`

`bash`, `batch`, `bazel`, `beats`, `behance`, `bem`, `bigpanda`, `binance`, `bing`, `biome`, `bitbar`, `bitbucket`, `bitcoin`, `bitnami`

`bitrise`, `blender`, `blitz`, `blocs`, `blogger`, `blossom`, `blueprint`, `bluesky`, `bluetooth`, `bolt`, `booking`, `booqable`, `bootstrap`, `bosun`

`botanalytics`, `bourbon`, `bower`, `box`, `brackets`, `brain.js`, `branch`, `brandfolder`, `brave`, `braze`, `broadcom`, `broccoli`, `brotli`, `browserbase`

`browserify`, `browserling`, `browserslist`, `browserstack`, `browsersync`, `brunch`, `bubble`, `buck`, `buddy`, `buffer`, `bugherd`, `bugsee`, `bugsnag`, `builder`

`buildkite`, `bulma`, `bun`, `bunny`, `burgerking`, `c`, `c#`, `c++`, `cachet`, `cakephp`, `calibre`, `campaign monitor`, `canjs`, `capacitor`

`capistrano`, `carbide`, `cardano`, `cartesia`, `cassandra`, `centos`, `cerebras`, `certbot`, `ceylon`, `chai`, `chalk`, `chargebee`, `chart.js`, `chatgpt`

`chef`, `chevereto`, `chroma`, `chromatic`, `chrome`, `chrome web store`, `cinder`, `circleci`, `cirrus`, `cisco`, `claude`, `claude code`, `clerk`, `clickhouse`

`clickup`, `cline`, `clio`, `clion`, `clojure`, `clojurescript`, `close`, `cloud9`, `cloudacademy`, `cloudcraft`, `cloudflare`, `cloudflare workers`, `cloudinary`, `cloudlinux`

`cobalt`, `cobol`, `cocacola`, `cockpit`, `cocoapods`, `coda`, `codacy`, `code climate`, `code sandbox`, `codebase`, `codebeat`, `codecademy`, `codeception`, `codecov`

`codefactor`, `codeigniter`, `codepen`, `coderabbit`, `codersrank`, `coderwall`, `codesee`, `codex`, `codio`, `codium`, `coffeescript`, `cohere`, `coinbase`, `commitizen`

`compass`, `componentkit`, `compose`, `compose multiplatform`, `composer`, `composio`, `conan`, `concourse`, `concrete cms`, `conda`, `confluence`, `consul`, `contentful`, `convox`

`copilot`, `copyleft`, `corda`, `cordova`, `coreweave`, `couchbase`, `couchdb`, `coursera`, `coveralls`, `cpanel`, `craft`, `crashlytics`, `crateio`, `create react app`

`createjs`, `crewai`, `crossplane`, `crucible`, `crystal`, `css`, `cube`, `cucumber`, `curl`, `cursor`, `customer.io`, `cycle.js`, `cypress`, `d3`

`daily`, `daily.dev`, `danfo.js`, `dart`, `dashlane`, `data station`, `database labs`, `databricks`, `datadog`, `datagrip`, `datasette`, `dataspell`, `datocms`, `dbt`

`dc/os`, `debian`, `deepgram`, `deepin`, `deepinfra`, `deepseek`, `deezer`, `delighted`, `dell`, `deno`, `dependabot`, `deploy hq`, `derby`, `descript`

`designer news`, `deviantart`, `devin`, `dgraph`, `dialogflow`, `dify`, `digitalocean`, `dimer`, `diners club`, `discord`, `discourse`, `discover`, `disqus`, `django`

`dockbit`, `docker`, `doctrine`, `docusaurus`, `dojo`, `dojo toolkit`, `dokploy`, `dolt`, `dotnet`, `dovetail`, `dreamhost`, `dribbble`, `drift`, `drip`

`driver.js`, `drizzle`, `drone`, `drools`, `dropbox`, `dropmark`, `drupal`, `dspy`, `duckdb`, `duckduckgo`, `dyn`, `dynatrace`, `ebanx`, `eclipse`

`ecma`, `edge`, `edgedb`, `edgio`, `editorconfig`, `effect`, `effector`, `egghead`, `elastic path`, `elasticsearch`, `electron`, `element`, `elementaryos`, `elevenlabs`

`eleventy`, `elixir`, `ello`, `elm`, `elo`, `emacs`, `embedly`, `ember`, `emmet`, `enact`, `engine yard`, `envato`, `envoy`, `envoyer`

`eraser`, `erlang`, `esbuild`, `esdoc`, `eslint`, `eta`, `etcd`, `ethereum`, `ethers`, `ethnio`, `eventbrite`, `eventsentry`, `evergreen`, `evernote`

`exa`, `exe.dev`, `expo`, `express`, `f#`, `fabric`, `facebook`, `faker`, `fal`, `falcor`, `falkordb`, `fastapi`, `fastify`, `fastlane`

`fastly`, `fauna`, `feathersjs`, `fedora`, `fetch`, `ffmpeg`, `figma`, `firebase`, `firecrawl`, `firefox`, `fireworks`, `flannel`, `flarum`, `flask`

`flat ui`, `flattr`, `fleep`, `flickr`, `flight`, `flink`, `flood io`, `flowxo`, `floydhub`, `flutter`, `flux`, `fluxxor`, `fly`, `fogbugz`

`fomo`, `font awesome`, `forest`, `forever`, `formkeep`, `fortran`, `foundation`, `foundationdb`, `framer`, `framework7`, `free cultural works`, `freebsd`, `freedcamp`, `fresh`

`front`, `fuchsia`, `galliumos`, `gameanalytics`, `ganache`, `gatsby`, `geekbot`, `geetest`, `gemini`, `get your guide`, `ghost`, `giant swarm`, `gin`, `git`

`gitboard`, `github`, `githubactions`, `githubcopilot`, `gitkraken`, `gitlab`, `gitter`, `gitup`, `glamorous`, `gleam`, `glimmer`, `glint`, `glitch`, `gnome`

`gnu`, `gnunet`, `gnupg`, `go`, `gocd`, `godot`, `gohorse`, `goland`, `google`, `google 360 suite`, `google admob`, `google ads`, `google adsense`, `google ai studio`

`google analytics`, `google bard`, `google calendar`, `google cloud functions`, `google cloud run`, `google data studio`, `google developers`, `google domains`, `google drive`, `google fit`, `google fonts`, `google gmail`, `google home`, `google keep`

`google maps`, `google marketing platform`, `google meet`, `google one`, `google optimize`, `google palm`, `google pay`, `google photos`, `google play console`, `google search console`, `google tag manager`, `google workspace`, `googlecloud`, `gradio`

`gradium`, `gradle`, `grafana`, `grails`, `grain`, `grammarly`, `graphene`, `graphql`, `grav`, `gravatar`, `graylog`, `gridsome`, `grok`, `grommet`

`groove`, `groq`, `grove`, `growthbook`, `grpc`, `grunt`, `gsap`, `gulp`, `gun`, `gunicorn`, `gusto`, `gwt`, `hack`, `hackerone`

`haiku`, `haml`, `hanami`, `handlebars`, `hapi`, `hardhat`, `harness`, `hashicorp`, `hashnode`, `haskell`, `hasura`, `haxe`, `haxl`, `hbase`

`hbomax`, `hcaptcha`, `headless ui`, `heap`, `helm`, `help scout`, `herdr`, `hermes`, `hermes agent`, `heroku`, `heroku redis`, `hexo`, `hhvm`, `hibernate`

`higgsfield`, `highcharts`, `hipercard`, `homebrew`, `hono`, `hookstate`, `hootsuite`, `hosted graphite`, `hostgator`, `hotjar`, `hound`, `hp`, `html`

`html5 boilerplate`, `htmx`, `httpie`, `hubspot`, `huggingface`, `huggy`, `hugo`, `hume`, `humongous`, `hyper`, `hyperapp`, `ibm`, `ieee`, `ietf`

`ifood`, `ifttt`, `imagemin`, `imba`, `immer`, `immutable`, `import.io`, `inception`, `incident`, `infer`, `inferno`, `influxdb`, `ink`, `insomnia`

`instagram`, `intel`, `intellij`, `intercom`, `internet computer`, `internet explorer`, `invision`, `ionic`, `ios`, `iron`, `it's alive`, `jamstack`, `jasmine`, `java`

`javascript`, `jax`, `jcb`, `jekyll`, `jenkins`, `jest`, `jetbrains`, `jetbrains space`, `jfrog`, `jhipster`, `jina ai`, `jira`, `joomla`, `jotai`

`jquery`, `jquery mobile`, `jruby`, `jsbin`, `jsdelivr`, `jsdom`, `jsfiddle`, `json`, `json schema`, `json-ld`, `jspm`, `jss`, `juju`, `julia`

`jupyter`, `jwt`, `kafka`, `kaios`, `kalilinux`, `kallithea`, `karma`, `katalon`, `kde`, `keen io`, `kemal`, `keycdn`, `keydb`, `keystonejs`

`kibana`, `kickstarter`, `kilo`, `kimi`, `kinto`, `kirby`, `kiro`, `klarna`, `knex.js`, `knockout`, `koa`, `kong`, `kops`, `kore`

`kotlin`, `kraken`, `krakenjs`, `ktor`, `kubernets`, `kustomer`, `lancedb`, `langchain`, `langfuse`, `languagetool`, `laravel`, `last.fm`, `lateral`, `launchdarkly`

`launchrock`, `leaflet`, `leankit`, `lenovo`, `lerna`, `less`, `let's cloud`, `let's encrypt`, `leveldb`, `lexical`, `lg`, `lift`, `lighthouse`, `lightstep`

`lighttpd`, `linear`, `linkedin`, `linkerd`, `linode`, `linux`, `lit`, `litmus`, `livekit`, `llamaindex`, `loader`, `lodash`, `logentries`

`logstash`, `lookback`, `looker`, `loom`, `loopback`, `losant`, `lovable`, `lua`, `lucene`, `luma`, `lumen`, `macos`, `madge`, `maestro`

`mageia`, `mailchimp`, `maildeveloper`, `mailgun`, `mailjet`, `malina.js`, `manjaro`, `mantine`, `mapbox`, `maps.me`, `mapzen`, `mariadb`, `marionette.js`, `markdown`

`marko`, `marvel`, `mastercard`, `mastodon`, `materialize`, `matomo`, `matplotlib`, `matter`, `mattermost`, `mautic`, `maven`, `mcdonalds`, `mcp`, `mdn`

`mdx`, `medium`, `medusa`, `meilisearch`, `mem0`, `memcached`, `memgraph`, `mention`, `mercadopago`, `mercurial`, `mermaid`, `mesos`, `messenger`, `meta`

`metabase`, `metamask`, `meteor`, `micro`, `microcosm`, `micron`, `micropython`, `microsoft`, `microsoft onedrive`, `microsoft power bi`, `mida`, `middleman`, `midjourney`, `milligram`

`million`, `milvus`, `mindsdb`, `minimax`, `mint`, `mio`, `miro`, `mist.io`, `mistral`, `mithril`, `mixmax`, `mixpanel`, `mobx`, `mocha`

`mockflow`, `modernizr`, `modx`, `moment.js`, `monday`, `monero`, `mongodb`, `mono`, `moon`, `moonshot ai`, `mootools`, `morpheus`, `mozilla`, `mparticle`

`mps`, `msw (mock service worker)`, `mui`, `multipass`, `muse`, `mysql`, `n8n`, `naive ui`, `namecheap`, `nanonets`, `nasa`, `nativescript`, `nats`, `neat`

`neo4j`, `neon`, `neovim`, `nestjs`, `netbeans`, `netflix`, `netlify`, `netwide assembler (nasm)`, `neverinstall`, `new relic`, `next.js`, `nextflow`, `nginx`, `ngrok`

`nhost`, `nightwatch.js`, `nike`, `nim`, `nixos`, `nocodb`, `nodal`, `node`, `node os`, `node-sass`, `nodebots`, `nodemon`, `nomad`, `notebooklm`

`notion`, `noysi`, `npm`, `nubank`, `nuclide`, `nuget`, `numpy`, `nuxt`, `nvidia`, `nvm`, `nw.js a.k.a. nodewebkit`, `nx`, `o'reilly`, `oauth`

`observable`, `obsidian`, `ocaml`, `octelium`, `octodns`, `octopus deploy`, `okta`, `olark`, `ollama`, `onesignal`, `open collective`, `open gl`, `open graph`, `open source hardware association`

`open source initiative`, `openai`, `openapi`, `opencart`, `openclaw`, `opencode`, `opencv`, `openframeworks`, `openjs foundation`, `openlayers`, `openrouter`, `opensearch`, `openshift`, `openstack`

`opensuse`, `opentelemetry`, `openzeppelin`, `opera`, `opsgenie`, `optimizely`, `oracle`, `origami`, `origin`, `ory`, `osquery`, `otter`, `overloop`, `p5.js`

`packer`, `pagekit`, `pagekite`, `pagerduty`, `pagseguro`, `panda`, `pandas`, `pangolin`, `parcel`, `parse`, `parsehub`, `partytown`, `passbolt`, `passport`

`patreon`, `payload`, `paypal`, `peer 5`, `penpot`, `percona`, `percy`, `perf rocks`, `perl`, `perplexity`, `phalcon`, `phoenix`, `php`, `phpstorm`

`pi`, `pico css`, `picpay`, `pinecone`, `pinia`, `pinterest`, `pipecat`, `pipedream`, `pipedrive`, `pipefy`, `pix`, `pixijs`, `pkg`, `planetscale`

`planless`, `plantuml`, `plasmic`, `plastic scm`, `platformio`, `play`, `playstore`, `playwright`, `pluralsight`, `pm2`, `pnpm`, `pocketbase`, `poeditor`, `polymer`

`postcss`, `postgraphile`, `postgresql`, `posthog`, `postman`, `pouchdb`, `preact`, `precursor`, `prerender`, `prestashop`, `presto`, `prettier`, `primevideo`, `prisma`

`prismic`, `processing`, `processwire`, `product hunt`, `productboard`, `progress`, `prometheus`, `promises/a+`, `proofy`, `proto.io`, `protonet`, `protractor`, `prott`, `pug`

`pulumi`, `puma`, `puppet`, `puppeteer`, `purescript`, `pushbullet`, `pusher`, `pwa`, `pycharm`, `pydantic`, `pypi`, `pyscript`, `python`, `pytorch`

`pyup`, `q`, `qdrant`, `qlik`, `qoder`, `qodo`, `qt`, `qualcomm`, `quarkus`, `quay`, `quobyte`, `quora`, `qwen`, `qwen code`

`qwik`, `r`, `rabbitmq`, `rackspace`, `radix ui`, `ragflow`, `rails`, `railway`, `ramda`, `raml`, `rancher`, `raphaël`, `raspberry`, `rax`

`react`, `react query`, `react router`, `react spring`, `react styleguidist`, `reactivex (rxjs)`, `realm`, `reason ml`, `recaptcha`, `recoil`, `red`, `reddit`, `redhat`, `redis`

`redsmin`, `redux`, `redux-observable`, `redux-saga`, `redwoodjs`, `reindex`, `relay`, `release`, `remix`, `renovate`, `replay`, `replit`, `requirejs`, `rescript`

`resend`, `rest.li`, `retell`, `rethinkdb`, `retool`, `revolut`, `rider`, `riot`, `risc-v`, `risingwave`, `rocketchat`, `rocksdb`, `rocky linux`, `rollbar`

`rollup.js`, `ros`, `rsa`, `rsmq`, `rubocop`, `ruby`, `rubygems`, `rubymine`, `rudderstack`, `rum`, `runable`, `runscope`, `runway`, `rush`

`rust`, `rxdb`, `safari`, `sagui`, `sails`, `salesforce`, `sameroom`, `samsung`, `sanity`, `sap`, `sass`, `sassdoc`, `sauce labs`, `scala`

`scale ai`, `scaledrone`, `scribd`, `seaborn`, `section`, `segment`, `selenium`, `semantic ui`, `semantic web`, `semantic-release`, `semaphore`, `sencha touch`, `sendgrid`, `seneca`

`sensu`, `sentry`, `sequelize`, `serverless`, `shadcn`, `sherlock`, `shields.io`, `shipit`, `shogun`, `shopee`, `shopify`, `shortcut`, `sidekiq`, `signal`

`signoz`, `sigstore`, `singlestore`, `sitepoint`, `sk hynix`, `skaffolder`, `sketch`, `skylight`, `skype`, `slack`, `slackware`, `slides`, `slidev`, `slim`

`smartling`, `smashing magazine`, `snapchat`, `snapdragon`, `snaplet`, `snowflake`, `snowpack`, `snyk`, `solarwinds`, `solid`, `solidity`, `solr`, `sonarcloud`, `sonarlint`

`sonarqube`, `sony`, `soundcloud`, `sourcegraph`, `sourcetree`, `spacex`, `spark`, `sparkpost`, `speaker deck`, `speechmatics`, `speedcurve`, `spidermonkey`, `spinnaker`, `splunk`

`spotify`, `spree commerce`, `springboot`, `sqlite`, `square`, `squarespace`, `sst`, `stability ai`, `stackbit`, `stackblitz`, `stackoverflow`, `stackshare`, `starbucks`, `stately`

`statuspage`, `stdlib`, `steam`, `stencil`, `stetho`, `stickermule`, `stigg`, `stimulus`, `stitch`, `stoplight`, `storyblocks`, `storyblok`, `storybook`, `strapi`

`streamlit`, `strider`, `stripe`, `struts`, `styleci`, `stylefmt`, `stylelint`, `stylex`, `stylis`, `stylus`, `stytch`, `sublime text`, `subversion`, `sugarss`

`suno`, `supabase`, `superset`, `supertokens`, `surge`, `surrealdb`, `survicate`, `suse`, `susy`, `svelte`, `sveltekit`, `svg`, `svgator`, `swagger`

`swc`, `swift`, `swiftype`, `swimm`, `swr`, `symfony`, `sysdig`, `t3`, `tableau`, `taiga`, `tailscale`, `tailwind`, `tanstack`, `tapcart`

`taskade`, `tastejs`, `tauri`, `tavily`, `tealium`, `teamcity`, `teamgrid`, `teams`, `teamwork`, `telegram`, `telnyx`, `temporal`, `tensorflow`, `terminal`

`terraform`, `terser`, `tesla`, `testcafe`, `testing library`, `testlodge`, `threads`, `threejs`, `thymeleaf`, `tidal`, `tigergraph`, `tiktok`, `tnw`, `todoist`

`todomvc`, `together ai`, `tomcat`, `toml`, `tor`, `totvs`, `traackr`, `trac`, `traefik proxy`, `travis ci`, `treasure data`, `treehouse`, `trello`, `trpc`

`truffle`, `ts-node`, `tsmc`, `tsuru`, `tumblr`, `tunein`, `tuple`, `turbopack`, `turbopuffer`, `turborepo`, `turret`, `twilio`, `twitch`

`twitter`, `typeform`, `typeorm`, `typesafe ai`, `typescript`, `typesense`, `typo3`, `uber`, `ubuntu`, `udacity`, `udemy`, `uikit`, `umu`, `unbounce`

`undertow`, `unionpay`, `unitjs`, `unito`, `unity`, `unjs`, `unocss`, `unreal`, `upcase`, `upstash`, `upwork`, `usertesting`, `uservoice`, `utorrent`

`uv`, `uwsgi`, `v`, `v0`, `v8`, `vaadin`, `vaddy`, `vagrant`, `valkey`, `vapi`, `vault`, `vector`, `vercel`, `vercel ai sdk`

`verdaccio`, `vernemq`, `vim`, `vimeo`, `visa`, `visual studio`, `visualcode`, `vite`, `vitess`, `vitest`, `vivaldi`, `vivo`, `vk`, `vmware`

`void`, `volar`, `vtex`, `vue`, `vuetify`, `vueuse`, `vulkan`, `vultr`, `vwo`, `w3c`, `waffle`, `wagtail`, `wakatime`, `walkme`

`watchman`, `waypoint`, `wayscript`, `wear os`, `weaviate`, `web components`, `web3js`, `webassembly`, `webdriverio`, `webflow`, `webgpu`, `webhint`, `webix`, `webkit`

`webmin`, `webpack`, `webplatform`, `webrtc`, `websocket`, `webstorm`, `webtorrent`, `weebly`, `weights & biases`, `whalar`, `whatsapp`, `whatwg`, `wi-fi`, `wicket`

`wildfly`, `windi css`, `windows`, `windsurf`, `wing`, `wire`, `wise`, `wix`, `wmr`, `woocommerce`, `woopra`, `wordpress`, `workboard`, `workos`

`workplace`, `wp engine`, `wufoo`, `x`, `x-cart`, `xai`, `xamarin`, `xampp`, `xata`, `xcode`, `xero`, `xray`, `xstate`, `xtend`

`xwiki`, `yahoo!`, `yaml`, `yammer`, `yandex`, `yarn`, `ycombinator`, `yeoman`, `yii`, `youtrack`, `youtube`, `yugabytedb`, `z-wave`, `z.ai`

`zabbix`, `zapier`, `zara`, `zed`, `zendesk`, `zenhub`, `zeplin`, `zeroheight`, `zig`, `zod`, `zoho`, `zoom`, `zorin os`, `zsh`

`zube`, `zulip`

</details>

The expanded catalog uses [SVG Logos by Gil Barbara](https://github.com/gilbarbara/logos) via [Iconify's SVG Logos collection](https://icon-sets.iconify.design/logos/). Brand marks identify their respective products and organizations.
