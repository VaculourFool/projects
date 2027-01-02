# giancarlo.co.za

Everything on [giancarlo.co.za](https://giancarlo.co.za): the projects list and a page for each project.

| Address | Folder | Where it comes from |
|---|---|---|
| `/` | `index.html` | edited here |
| `/nwyou/`, `/rand-radar/`, `/skandeer/` | the folder of the same name, styled by `project.css` | edited here |
| `/hilux/` | `hilux/`, a 3D scan. The viewer is built from `tools/hilux-view.js` with three.js 0.160 and esbuild. | edited here |
| `/farm/` | `farm/` | built in the Farm project, then copied here |
| `/ricordi/` | `ricordi/` | made in the Ricordi project, then copied here |

`_headers` and `_redirects` are the site's Cloudflare settings. The redirects keep old Farm links working.

## Changing the site

Each upload replaces the whole site, so **always upload this whole repository, never one folder on its own.** Anything missing from the upload disappears from the site.

1. Pull the latest version of this repository.
2. Change only your own folder, or copy your new build into it.
3. Commit and push, so the next upload has your change too.
4. Upload the whole repository to the Cloudflare Worker `farm-home`. `npx wrangler deploy` is set up for this in `wrangler.jsonc`, but hasn't been used yet.

To add a project, copy one of the `<li>` blocks in `index.html` and one of the project folders, then add the new address to `_headers` and `sitemap.xml`.

`projects.giancarlo.co.za` is this same repository on GitHub Pages. It points search engines to giancarlo.co.za.
