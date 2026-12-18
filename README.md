# Alpha Labs website

Static site (plain HTML/CSS/JS, no build step) served by Cloudflare Workers static assets.

```
public/          site files (index, about, research, contact, accessibility, privacy, 404)
designs/         alternative design directions (demo site only, served at /styles/; never deployed to the live site)
scripts/         demo-site build, local preview and publish scripts
public/dev/      local-only design panel
docs/            progress log and research notes
wrangler.jsonc   Cloudflare config
```

## Run locally

```
npx wrangler dev             # live site as it will deploy: http://localhost:8787
scripts/dev-designs.sh       # demo site incl. /styles/ gallery: http://localhost:8788
```

## URLs (Cloudflare)

All on the Cloudflare account for Alpha Labs, Worker name `alphalabs-ai`, account workers.dev subdomain `alpha-labs-website`.

| What | URL | How it's updated |
|---|---|---|
| Live site (production) | https://alphalabs-ai.alpha-labs-website.workers.dev | `npx wrangler deploy` from `main` |
| Design directions (demo) | https://designs-alphalabs-ai.alpha-labs-website.workers.dev/styles/ | `scripts/preview-designs.sh` (builds public/ + designs/ and uploads a preview version; doesn't touch production) |

Each `versions upload` also prints a one-off URL for that exact version (`https://<version-id>-alphalabs-ai.alpha-labs-website.workers.dev`); the alias URL above always points to the latest preview.

## Deploy

```
npx wrangler deploy           # live site, from main (public/ only, no /styles/)
scripts/preview-designs.sh    # demo site preview only
```

Add a custom domain in the Cloudflare dashboard (Workers & Pages → alphalabs-ai → Settings → Domains & Routes).

## Placeholders

Anything still to be filled in is wrapped in `<span class="ph">…</span>` and shows up highlighted in yellow. Find them all with:

```
grep -n 'class="ph"' public/*.html
```

Remove the `.ph` styling only after every placeholder is replaced.

## Branches

- `main`: the live website. Deploy only from here.
- `design-lab`: long-running branch for style experiments (designs/, demo scripts). Merge main into it to keep the demo current; move only a chosen style's changes to main.
