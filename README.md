# Vampiric Tech

[Vampiric](https://vampiric.tech/) is a division of [Voxel North Technologies Inc.](https://voxelnorth.com/). We build [Vamp CLI](https://vampiric.dev/cli/), [Vampiric Web](https://vampiric.dev/), [Vampiric Cloud](https://vampiric.cloud/) and [Hemocortex](https://hemocortex.com/) to help developers adopt Blood.

<img src="public/cli-animated.svg" width="56" alt="Vamp CLI">

Vamp CLI creates, tests and packages apps. [Vampiric Web](https://github.com/VampiricHQ/web) handles routing and rendering. A static host serves the exported files, and a native app runs from its release directory without Vamp CLI. [Hemocortex](https://hemocortex.com/) runs embedded or as a separate server.

We’re developing five fully managed Vampiric Cloud services on DigitalOcean. Developers won’t need their own server or infrastructure account.

**Static site hosting** serves an export. **Server hosting** runs applications and APIs. **Embedded DB** lets editors make changes in Hemocortex Studio and gives clients read-only access to published snapshots. **Server backend** allows applications to read and write under access policies. **Vampiric Storage** will let developers manage web assets independently or link them to a hosted app or database. The [Cloud hosting demo](https://vampiric.cloud/#demo) simulates a deployment in the browser.

[Install Vamp CLI](https://vampiric.dev/cli/#install) for Linux x64 and put `~/.local/bin` on your `PATH`. See the [command reference](https://vampiric.dev/docs/cli/) or [download the latest release](https://github.com/VampiricHQ/cli/releases/latest).

## Build and deploy

This site pins Blood 0.0.24 and Vamp CLI 0.0.19. To match CI, use the archives and checksums in the [deployment workflow](.github/workflows/deploy.yml). Put the extracted CLI’s `bin/` directory first on `PATH` for this shell. From the repository root run

```sh
blood --version
vamp version
blood pkg fetch --frozen
blood check --frozen
blood lint
blood test --engine native
vamp build --release
```

Open `dist/index.html` locally. The build produces all five pages and their downloads, with relative URLs that also work from disk. For a static host, use the repository root as the working directory, run `blood pkg fetch --frozen && vamp build --release` and publish only `dist/`. Enable directory indexes for `/`, `/brand/`, `/ecosystem/`, `/grok-bot/` and `/omarchy/`. The host needs no running application, database or Node process. Keep the build receipt in `tmp/` alongside any cached `dist/`. Edit the source files and rebuild to replace the output.

[Routes](config/routes.blood) feed Vampiric Web's `static_pages` planner. [The exporter](config/static.blood) writes the [home](app/pages/home.blood), [brand](app/pages/brand.blood), [Blood ecosystem](app/pages/ecosystem.blood), [Grok Bot](app/pages/grok_bot.blood) and [Omarchy](app/pages/omarchy.blood) pages through a [shared layout](app/pages/layout.blood). The [asset list](main.blood) keeps the existing URLs for images, motion, CSS and downloads. The `public/` directory contains only source assets.

The [framework source](framework/vamp_web/) contains the routing, metadata, locale, response and static site modules from [Vampiric Web 0.0.19](https://github.com/VampiricHQ/web/tree/v0.0.19/framework/web) and a minimal package manifest. See the [framework license](framework/vamp_web/LICENSE) and [module digests](vamp-web.lock.json).

## Brand kit

The [download page](https://vampiric.tech/brand/) includes still and animated SVGs, PNGs and two sizes of **The Cathedral**. Vampiric Web uses the faceted wings, North Star and drop. The division’s circular badge surrounds them with Vampiric Tech and the split year 20 and 26. The [favicon](public/brand/favicon.svg) uses the full [badge](public/brand/mark.svg) with both dark backgrounds removed. The wordmark uses outlined Dank Mono Bold for dark surfaces. No font files are distributed.

The [Vampiric Icons library](https://vampiric.dev/icons/?icon=vampiric-tech) includes the transparent `vampiric-tech` mark and the `vampiric-tech-icon` tile. Use the separate Web, Cloud and Hemocortex marks for their respective products. Keep the [Vampiric Web license](LICENSE-vampiric.txt) with the original [framework artwork](https://github.com/VampiricHQ/vampiric.dev/tree/main/brand).

After changing the badge, refresh the transparent favicon and rebuild the [ICO fallback](public/favicon.ico) with librsvg and ImageMagick.

```sh
rsvg-convert -w 384 public/brand/favicon.svg | magick png:- -define icon:auto-resize=16,32,48 public/favicon.ico
```

## Grok Bot

The [gallery](app/pages/grok_bot.blood) lists 13 avatar titles and their public file names. The exporter uses that same list for the PNG, GIF and SVG downloads in [public/grok-bot](public/grok-bot/). Keep the ZIP in sync with the individual downloads. Check its contents and metadata before publishing.

## Omarchy

[The theme page](https://vampiric.tech/omarchy/) previews the 17 wallpapers in [Vampiric for Omarchy](https://github.com/VampiricHQ/omarchy). Choose Nightliner for the airship from Vampiric Web, Grimoire for the candlelit spellbook or Flight for the bats over the viaduct.

The [scene list](app/pages/omarchy.blood) pairs each command argument with its numbered file in the theme repository. The Cathedral reuses the brand kit preview. Each other entry needs a 1280 × 720 WebP poster and a silent 12-second MP4 in [public/omarchy](public/omarchy/). Keep 4K originals in the theme repository. Preview the stills with reduced motion enabled, then play the loop and check the command under the monitor and the landscape and portrait links below the picker. [Cloudflare redirects](public/_redirects) send `/Omarchy` and `/Omarchy/` to the lowercase gallery.

## Wallpaper

Run `node tools/cathedral.mjs` from the repository root with Node and FFmpeg (libx264 and WebP) to rebuild the silent 12-second loops and stills. The renderer layers a flock of bats, starlight, a meteor and lake reflections over the [original generated illustration](artwork/cathedral.png). It exports a 3840 × 2160 desktop version, a 2160 × 3840 phone crop centred on the cathedral and a smaller web preview. Only the preview loads on the site.

All pages start with stills. The motion button controls the wallpaper, animated logos and avatar loops. Automatic playback respects reduced motion and data saving. The animated SVGs also respect reduced motion when used independently.

## Update Web and publish

From the project root run `vamp web update --dry-run` to review the [pinned modules](vamp-web.lock.json), then `vamp web update`. Use `--offline` to select the installed runtime. Run the tests and rebuild before uploading.

## Production

Every push to `main`, including a merged pull request, runs [Deploy website](.github/workflows/deploy.yml). GitHub Actions builds [vampiric.tech](https://vampiric.tech/), checks the deployment with a dry run, uploads a version to `vampiric-tech` and switches traffic to it. It checks both the root and `www` addresses. Cloudflare manages the domain assignments separately.

To redeploy, run **Deploy website** on `main` in GitHub Actions. The workflow uses the repository variable `CLOUDFLARE_ACCOUNT_ID` and secret `CLOUDFLARE_API_TOKEN`. To roll back, restore the previous version in Cloudflare and revert the change on `main`.
