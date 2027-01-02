# giancarlo.co.za

Everything on [giancarlo.co.za](https://giancarlo.co.za): the projects list and a page for each project.

| Address | Folder | Where it comes from |
|---|---|---|
| `/` | `index.html` | edited here |
| `/nwyou/`, `/rand-radar/`, `/skandeer/` | the folder of the same name, styled by `project.css` | edited here |
| `/skandeer/hilux/` | `skandeer/hilux/`, the Hilux example scan for Skandeer. The viewer is built from `tools/hilux-view.js` with three.js 0.160 and esbuild. The old `/hilux/` address redirects here. | edited here |
| `/farm/` | `farm/` | built in the Farm project, then copied here |
| `/ricordi/` | `ricordi/` | made in the Ricordi project, then copied here |

The fire and weather map on the projects list is a site of its own, `map.giancarlo.co.za` (Cloudflare Worker `fire-map`). Only the link to it is here.

`_headers` and `_redirects` are the site's Cloudflare settings. The redirects keep old Farm links working.

## Swapping the Hilux scan

The scan is `skandeer/hilux/hilux.glb` (a GLB with meshopt compression and a WebP texture) plus `skandeer/hilux/poster.jpg`, the still that shows while it loads and on the Skandeer page. To use a new scan, replace those two files under the same names; the pages don't need to change. Before uploading, look over the texture and blank out any number plate, VIN or personal detail. Then update the text under "Example scan" in `skandeer/index.html` if the new scan was made differently.

## Changing the site

Each upload replaces the whole site, so **always upload this whole repository, never one folder on its own.** Anything missing from the upload disappears from the site.

1. Pull the latest version of this repository.
2. Change only your own folder, or copy your new build into it.
3. Commit and push, so the next upload has your change too.
4. Upload the whole repository to the Cloudflare Worker `farm-home`. `npx wrangler deploy` is set up for this in `wrangler.jsonc`, but hasn't been used yet.

To add a project, copy one of the `<li>` blocks in `index.html` and one of the project folders, then add the new address to `_headers` and `sitemap.xml`.

`projects.giancarlo.co.za` is this same repository on GitHub Pages. It points search engines to giancarlo.co.za.
