# Vampiric Tech

Vampiric is a division of Voxel North Technologies Inc. We build [Vamp CLI](https://github.com/VampiricHQ/cli), [Vampiric Web](https://vampiric.dev/), [Vampiric Cloud](https://vampiric.cloud/) and [Hemocortex](https://hemocortex.com/) to help developers adopt Blood.

<img src="public/cli.svg" width="56" alt="Vamp CLI">

Vamp CLI is our standalone toolkit for Blood and Vampiric projects. Our goal is to make it the [Vite+](https://viteplus.dev/guide/) of the Blood ecosystem. Today it can create, test and package apps that use [Vampiric Web](https://github.com/VampiricHQ/web), our framework. Blood version management and Cloud deployments are [planned](https://github.com/VampiricHQ/cli/blob/main/ROADMAP.md).

[Download Vamp CLI](https://github.com/VampiricHQ/cli/releases/latest) for Linux x64.

Open [the homepage](public/index.html) locally or serve the `public/` directory with any static host. No build or dependencies are required.

## Brand kit

The [download page](public/brand/index.html) includes still and animated SVGs, PNGs and two sizes of **The Observatory**. The cyan North Star and faceted wings distinguish the division from the Web framework. The wordmark uses outlined Dank Mono Bold for dark surfaces. No font files are distributed.

The [Vampiric Icons library](https://vampiric.dev/icons/?icon=vampiric-tech) includes the transparent `vampiric-tech` mark and the `vampiric-tech-icon` tile. Use the separate Web, Cloud and Hemocortex marks for their respective products. Keep the [Vampiric Web license](LICENSE-vampiric.txt) with the original [framework artwork](https://github.com/VampiricHQ/vampiric.dev/tree/main/brand).

## Wallpaper

Run `node tools/observatory.mjs` from the repository root with Node and FFmpeg (libx264 and WebP) to rebuild the silent 12-second loops and stills. The renderer layers a flock of bats, starlight, a meteor and lake reflections over the [original generated illustration](artwork/observatory.png). It exports a 3840 × 2160 desktop version, a 2160 × 3840 phone crop centred on the telescope and a smaller web preview. Only the preview loads on the site.

Both pages start with stills. The motion button controls the wallpaper and all animated logos. Automatic playback respects reduced motion and data saving. The animated SVGs also respect reduced motion when used independently.
