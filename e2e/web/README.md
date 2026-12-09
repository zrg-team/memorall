# Static web E2E and GitHub Pages

Build and test the exact Pages layout locally:

```sh
yarn test:e2e:web
```

Run the opt-in real local-model acceptance separately:

```sh
yarn test:e2e:web:local-model
```

It selects and downloads the CPU/WASM Wllama fixture through the production
Pages artifact, submits through the real Chat composer, and requires a newly
completed non-error assistant response.

The test server maps
`http://127.0.0.1:4173/memorall/studio/` to `publish/web/studio/`, matching the
production project-site URL `https://zrg-team.github.io/memorall/studio/`. The
suite verifies initial loading, the PWA service-worker scope, manifest placement,
first-party asset requests, and hash-route reloads.

### Unkernel sandbox

Unkernel is the default sandbox in the Web app and browser extension.
The regular Web and extension build commands include it. Open MemonOS
in a browser with WebAssembly JSPI support to use the Terminal and App Store.

#### Run MemonOS Linux locally

Use Node.js 22.23.1 or later within the Node 22 series, the repository's
Yarn version, and a Chromium browser with WebAssembly JSPI support. From the
repository root, run

```sh
yarn install
yarn dev:web
```

1. Open the local URL printed by Vite. The app is served under
   `/memorall/studio/`. The first start downloads and verifies the pinned
   Linux assets on the development machine.
2. In **Agents → Features**, enable **MemonOS Bot** for an agent and leave its
   **Terminal** app enabled.
3. Open **Runtime → Computer**, select that agent, and click **Start computer**.
   In the Terminal, run `uname -sm` to confirm the guest reports
   `Linux aarch64`. Open **App Store** from the dock to install an app.

The terminal, workspace, installed packages, guest-local services and pages,
the public npm registry route, and a Docker image registry route are available
in the guest. Dillo, Firefox, Chromium, Ladybird, and Claude Code are disabled.
Commands run in Linux PTYs in a browser worker. The synced Documents workspace
is mounted at `/workspace`. The main tab keeps Linux packages and app profiles
in browser storage. A concurrent tab gets a private disk.

#### Build and host the Web app

Build and serve the artifact locally with

```sh
yarn build:web
yarn serve:web
```

The static artifact is in `publish/web`. Serve that
directory over HTTPS using the `/memorall/` base path.

To test the artifact with Playwright, stop the local static server and run
`yarn playwright test -c playwright.web.config.ts linux-sandbox`.
The Web build includes upstream notices under `studio/licenses/unkernel/`.
The runtime version is pinned in the root `package.json`. Review the matching
[upstream licensing and source information](https://github.com/pithings/unkernel/blob/v0.3.0-261208-e33fa0c/THIRD-PARTY.md)
before distributing a build with Linux enabled.

The guest uses Alpine Linux with native Node.js, npm, Python, Git, curl,
FFmpeg, and ImageMagick. Builds stage the checksummed Alpine disk and APKs
from `apps/web/unkernel-alpine.lock.json`. npm registry requests reach
`registry.npmjs.org` over HTTPS through the browser. Workspace snapshots
preserve files, permissions, and workspace symlinks.

Alpine keeps only the newest revision of each package, so pinned APKs stop
downloading after upstream updates, and the build fails on a fresh cache.
Run `yarn check:linux-packages` to list stale pins, and
`yarn update:linux-packages` to re-pin them. The update resolves the current
revisions from the repository index and adds any new dependencies to their
group. It downloads and hashes the changed files and stages them in the build
cache. If it changes an optional archive larger than 6 MiB, deploy the Linux
assets to GitHub Pages before shipping the extension, as described in
[Browser extension](#browser-extension).

Open **Runtime → Computer**, start MemonOS with Terminal enabled, and open
**App Store** from the dock. The **Programming languages** section includes
Bash, Bun, C/C++, Go, Java, Lua, Node.js, PHP, Python, Ruby, Rust, and TypeScript.
Install a language to use its compiler or interpreter in MemonOS Terminal
and open its dedicated launcher.
Bun runs JavaScript and TypeScript using a pinned ARM64 musl binary staged
with the other Linux assets. Its license is included in the same asset directory.
Each installed app gets a desktop shortcut, a dock icon, and its own MemonOS
window. Shortcuts are stored in the workspace.

The agent uses these apps the way the user does, through its usual tools.
`memon_screen` shows the App Store with a ref on each Install and Open
button, and `memon_act` clicks them. A terminal app (Bun, Python, psql,
htop…) runs while its window is open, whether or not a page shows it, so
the agent can work with it in the background. The computer keeps the app's
terminal screen, and the agent reads it as screen text. Window `w12` has
the ref `l12`. `memon_act` with that ref types text (a line break presses
Enter) or presses a key such as `Control+c`. Graphical apps show only their
window's name to the agent for now.
Go's first full build compiles parts of its standard library in the guest and
can take several minutes.

The **Servers** section has the database apps. The `sqlite3` CLI is part of
the base system. PostgreSQL 18 and MariaDB 11.8 are installed from the App
Store and listen on loopback only. PostgreSQL uses port 5432 with the
superuser and database `postgres`. MariaDB is MySQL-compatible. Its `mariadb`
client also answers to `mysql`, and it uses port 3306 with user `root`.
Neither server asks for a password. Opening an app starts its server and
opens its client, and the server keeps running after the window closes. To
start an installed server without its window, for example from an agent's
command, run `sh /mnt/memorall/postgres.sh start` or
`sh /mnt/memorall/mariadb.sh start`. The first start initializes the
database, which takes 10 to 20 seconds. Data is kept in
`~/.local/share/memonos/` in the guest, on the same disk as installed packages.

The Debian apps use the same Linux kernel, loopback network, and workspace as
the Alpine Terminal. The guest mounts a read-only Debian root with an overlay
on the data disk and installs checksummed ARM64 packages pinned in
`apps/web/unkernel-debian.lock.json`. App processes run as the guest user.

For GitHub Pages or another host with a tight site size limit, stage the Debian
assets in a separate HTTPS directory and set
`VITE_MEMORALL_WEB_LINUX_DEBIAN_ASSETS_URL` to its URL in the build shell.
Allow cross-origin reads from the Web app's origin. The sandbox checks each
asset's hash. To stage the directory locally, run the following command.
[GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)

```sh
node --input-type=module -e "import { prepareUnkernelAssets } from './tools/prepare-unkernel-assets.mjs'; await prepareUnkernelAssets('publish/linux-debian-assets', 'debian')"
```

Upload the contents of `publish/linux-debian-assets` to the configured
directory. Serve each file directly from its final HTTPS URL.

HTTP previews use per-server URLs and an opaque browser origin, so a guest
page cannot read Memorall's storage. Because the page's origin is opaque, the
preview service worker serves only its HTML. Everything else the page loads
goes through `public/sandbox-linux/preview-client.js`, which the worker adds to
the page and which runs first. It sends the page's requests to the window that
embeds it, and that window asks the guest server. This covers `fetch`,
`XMLHttpRequest` and `sendBeacon` calls, stylesheets with their `url()` and
`@import` references, images, media, and classic scripts. ES modules run
through es-module-shims. A root-relative URL such as `/api/time`, or one like
`http://localhost:3000/api/time`, reaches the server as it would on the
server's own origin. Links and forms stay inside the preview.

Cookies work as they would on `localhost`, and every server in the guest
shares them. The Linux runtime worker keeps the cookie jar. It stores the
servers' `Set-Cookie` headers, HttpOnly ones included, and sends matching
cookies with each request, the page's navigations included. It writes them
on the wire with `fetchOver`, because a browser's `Request` and `Response`
drop cookie headers. The page's `document.cookie` reads and writes the
cookies its script may see. The jar lasts until the guest restarts.

While embedded, a page shows the server's own path (`/settings`), not the
preview's prefix, so client-side routers read their routes as usual. A
reload or a `location.href = "/login"` then leaves the preview. The
embedding window reads where the page landed on the app's host and shows
that path in the preview again.

The Browser's "Servers running in this computer" lists every port in the
guest that answers HTTP, read from `/proc/net/tcp`: servers started in a
terminal, by an app or in a container with a published port.

The agent reads and uses a guest page as it does any other page: it reads the
outline, clicks and types by ref, and takes pictures. The embedding window
cannot reach the page's opaque document, so it asks the page. The first time,
the preview client loads `preview-bridge.js`, which `tools/build-preview-bridge.mjs`
builds from `src/services/memon/linux-preview-bridge-entry.ts`. The bridge
answers from the page's own DOM. Pictures are drawn with html-to-image, because
html2canvas copies a page into a frame that an opaque page cannot read. The
Browser window loads an embedded tab once and shows a loading note until the
page is up, and the agent reads that same frame. The computer loads a hidden
frame of its own only when no window shows the tab.

Some things are not supported yet:

- WebSockets, including HMR.
- Streamed responses such as server-sent events.
- In the browser extension, a guest page's own scripts do not run: the
  extension's content security policy blocks inline, `data:` and `blob:`
  scripts in its pages. Stylesheets and images still load there.

#### Docker

Docker is an App Store app. Opening it starts dockerd as root from
`src/platform/browser-sandbox/sandbox-docker.sh`, with its data in
`/data/docker`. It then opens a shell for the guest user, who is in the
`docker` group. The daemon keeps running after the window closes, so the
agent's own commands can use `docker` too.

- Containers run through runc's rootless mode, as the runtime `memorall`.
  runc fences a container's devices with an eBPF program, and the guest kernel
  has no `bpf()`.
- Containers use Docker's usual bridge network. The guest kernel's nf_tables
  give it NAT, so containers reach what the computer reaches (the registry and
  npm routes). `-p 8080:80` publishes a port on the computer, `docker ps` shows
  it, and the Browser lists it among the computer's servers. There is no IPv6
  NAT (`--ip6tables=false`).
- Docker Compose (`docker compose`) is installed with Docker, and services
  find each other by name.
- A page cannot reach any registry, because none sends CORS headers. A few
  official `linux/arm64` images are pinned in `apps/web/docker-images.lock.json`
  and published as static files on the Pages site of
  [zrg-team/memorall-assets](https://github.com/zrg-team/memorall-assets).
  dockerd uses `http://registry.memorall` as its registry mirror, and the
  runtime worker answers that host from those files
  (`sandbox-docker-registry.ts`). `docker pull alpine` takes a few seconds.
  `postgres:alpine` (122 MB) takes about 40 seconds. Other images can come in
  with `docker load` or `docker import`.
- cgroup v2 has only the pids controller, so memory and CPU limits do not
  apply.

To change the images, edit `IMAGES` in `tools/build-docker-images.mjs` and run
the following commands. Then commit and push the memorall-assets checkout;
Pages serves its `main` branch. Keep the old files until no deployed build
uses the old lock.

```sh
node tools/build-docker-images.mjs --update
node tools/build-docker-images.mjs --out <memorall-assets checkout>
```

#### Browser extension

Build with `yarn build:extension:chrome` or `yarn build:extension:edge` and
load the unpacked artifact in the browser. Open **Runtime → Computer** in
the extension. The Terminal and App Store use the extension's shared Linux
guest. The extension packages the kernel, worker and pinned Linux assets.

The extension bundles the base Alpine system and optional guest archives up
to 6 MiB. Larger optional archives are
downloaded from GitHub Pages on the first read for an install or launch, and
checked against their pinned size and SHA-256 before the guest can use them.
The default Web build stages the same files under `studio/linux-sandbox/`.

To add just the large archives to the existing Pages site before shipping an
extension that needs them, run the asset-only deployment. It updates the
existing Pages branch with a fast-forward push and leaves the site files in place.

```sh
node tools/deploy-github-pages.mjs --linux-assets-only --dry-run
node tools/deploy-github-pages.mjs --linux-assets-only
```

### PWA and deployment tests

`pwa.spec.ts` covers the installable/offline behaviour on top of that: the
manifest advertises icons that are actually deployed, the app boots with the
network switched off, and a new deployment surfaces in the right panel as a
"New version ready" action that reloads into it. The update test temporarily
rewrites the build id in `publish/web/studio/sw.js` to stand in for a deploy and
restores the file afterwards, so run it against a build you can regenerate.

GitHub Actions runs this suite under Xvfb against the production artifact, scans
the Web bundle for platform-boundary regressions, and executes the Pages deploy
dry run. It never pushes the Pages branch or changes the live site.

To inspect it manually:

```sh
yarn build:web
yarn serve:web
```

To publish manually to the repository's `gh-pages` branch:

```sh
yarn deploy:web:github-pages:dry-run
yarn deploy:web:github-pages
```

The build preserves the landing page at `/memorall/`, the privacy policy at
`/memorall/privacy_policy.html` (with `/memorall/privacy/` as an alias), and the
shared application at `/memorall/studio/`. The deploy command force-publishes the
complete `publish/web` tree to `gh-pages` and configures Pages to deploy from that
branch. The dry run performs the same artifact and Git checks without changing
the branch, repository Pages setting, or live site. Deployment is intentionally
not wired to GitHub Actions.
