# Vampiric Tech

[Vampiric](https://vampiric.tech/) is a division of [Voxel North Technologies Inc.](https://voxelnorth.com/). We build [Vamp CLI](https://github.com/VampiricHQ/cli), [Vampiric Web](https://vampiric.dev/), [Vampiric Cloud](https://vampiric.cloud/) and [Hemocortex](https://hemocortex.com/) to help developers adopt Blood.

<img src="public/cli-animated.svg" width="56" alt="Vamp CLI">

Vamp CLI is our standalone toolkit for Blood and Vampiric projects. Our goal is to make it the [Vite+](https://viteplus.dev/guide/) of the Blood ecosystem. Today it can create, test and package apps that use [Vampiric Web](https://github.com/VampiricHQ/web), our framework. Blood version management and Cloud deployments are [planned](https://github.com/VampiricHQ/cli/blob/main/ROADMAP.md).

[Download Vamp CLI](https://github.com/VampiricHQ/cli/releases/latest) for Linux x64. Verify the archive against `SHA256SUMS`, extract it into an empty directory and run `./bin/vamp install` there once, including when upgrading from 0.0.2. Put `~/.local/bin` on your `PATH`.

## Build and deploy

Use Blood 0.0.24 and the installed CLI. From the repository root run

```sh
blood pkg fetch --frozen
blood check --frozen
blood lint
blood test --engine native
vamp build --release
```

Open `dist/index.html` locally. The build produces both pages and all downloads, with relative URLs that also work from disk. For a static host, use the repository root as the working directory, run `blood pkg fetch --frozen && vamp build --release` and publish only `dist/`. Enable directory indexes for `/` and `/brand/`. The host needs no running application, database or Node process. Keep the build receipt in `tmp/` alongside any cached `dist/`. Edit the source files and rebuild to replace the output.

[Routes](config/routes.blood) feed Vampiric Web's `static_pages` planner. [The exporter](config/static.blood) writes the [home](app/views/home.blood) and [brand](app/views/brand.blood) views through a [shared layout](app/views/layout.blood). The [asset list](main.blood) keeps the existing URLs for images, motion, CSS and downloads. The `public/` directory contains only source assets.

The [vendored framework](vendor/vamp_web/) contains the routing, metadata, locale, response and static site modules from [Vampiric Web 0.0.3 at c0b161c](https://github.com/VampiricHQ/web/tree/c0b161c4f83bc747e1df9de609d126e171fc5bc4/framework/web) and a minimal package manifest. See the [framework license](vendor/vamp_web/LICENSE) and [module digests](vamp-web.lock.json).

## Brand kit

The [download page](https://vampiric.tech/brand/) includes still and animated SVGs, PNGs and two sizes of **The Observatory**. Vampiric Web uses the faceted wings, North Star and drop. The division’s circular badge surrounds them with Vampiric Tech and the split year 20 and 26. A simplified ring keeps the favicon clear at small sizes. The wordmark uses outlined Dank Mono Bold for dark surfaces. No font files are distributed.

The [Vampiric Icons library](https://vampiric.dev/icons/?icon=vampiric-tech) includes the transparent `vampiric-tech` mark and the `vampiric-tech-icon` tile. Use the separate Web, Cloud and Hemocortex marks for their respective products. Keep the [Vampiric Web license](LICENSE-vampiric.txt) with the original [framework artwork](https://github.com/VampiricHQ/vampiric.dev/tree/main/brand).

## Wallpaper

Run `node tools/observatory.mjs` from the repository root with Node and FFmpeg (libx264 and WebP) to rebuild the silent 12-second loops and stills. The renderer layers a flock of bats, starlight, a meteor and lake reflections over the [original generated illustration](artwork/observatory.png). It exports a 3840 × 2160 desktop version, a 2160 × 3840 phone crop centred on the telescope and a smaller web preview. Only the preview loads on the site.

Both pages start with stills. The motion button controls the wallpaper and all animated logos. Automatic playback respects reduced motion and data saving. The animated SVGs also respect reduced motion when used independently.

## Update Web and publish

From the project root run `vamp web update --dry-run` to review the [pinned modules](vamp-web.lock.json), then `vamp web update`. Use `--offline` to select the installed runtime. Run the tests and rebuild before uploading.

## Production

Every push to `main`, including a merged pull request, runs [Deploy website](.github/workflows/deploy.yml). GitHub Actions builds [vampiric.tech](https://vampiric.tech/), checks the deployment with a dry run, uploads a version to `vampiric-tech` and switches traffic to it. It checks both the root and `www` addresses. Cloudflare manages the domain assignments separately.

To redeploy, run **Deploy website** on `main` in GitHub Actions. The workflow uses the repository variable `CLOUDFLARE_ACCOUNT_ID` and secret `CLOUDFLARE_API_TOKEN`. To roll back, restore the previous version in Cloudflare and revert the change on `main`.
