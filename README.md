# PRISM Download Center

Open `index.html` locally or serve the folder as a static site, including under a GitHub Pages project path. No build step or credentials are required. The Download Center version is recorded in the header comment in `index.html`.

The hub uses the app list in `apps.js` and makes no GitHub API requests. Studio opens its [existing download page](https://t1kkt0kk.github.io/Prism_Studio_Releases/). The other cards use `promptcodex/`, `porter/` and `scheduler/`. Append `?download=1` to an app URL to start the download after the release check.

## Adding an app

1. Add the app icon under `assets/` and an entry in `apps.js` with a lowercase key, display name, description and icon path.
2. For a standalone page, set `url`. For a GitHub release, set `repo` and `installerPrefix`, then copy `porter/index.html` into a folder named after the key. The identical entry files let static hosts resolve each URL without a rewrite rule.
3. Confirm that `download.js` finds the uploaded, nonempty `<installerPrefix>_vX.Y.Z_Installer.exe` on the latest release and that the back link returns to the hub. The version comes from GitHub. There is no per-release edit to make.

## Shared assets

The page uses PRISM Kit 1.14.0 tokens and a local copy of the PRISM UI 1.3.1 generic page template, CSS, Inter font and license notices. The template is bundled from the kit's `UI/src/page-template.js` with esbuild using `--bundle --format=iife --global-name=PrismUI --minify`. The SmartScreen examples come from the Studio page.
