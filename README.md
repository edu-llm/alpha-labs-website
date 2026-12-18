# Alpha Labs website

Static site (plain HTML/CSS/JS, no build step) served by Cloudflare Workers static assets.

```
public/          site files (index, about, research, contact, accessibility, privacy, 404)
public/styles/   alternative design directions (gallery at /styles/)
public/dev/      local-only design panel
docs/            progress log and research notes
wrangler.jsonc   Cloudflare config
```

## Run locally

```
npx wrangler dev        # http://localhost:8787
```

## URLs (Cloudflare)

All on the Cloudflare account for Alpha Labs, Worker name `alphalabs-ai`, account workers.dev subdomain `alpha-labs-website`.

| What | URL | How it's updated |
|---|---|---|
| Live site (production) | https://alphalabs-ai.alpha-labs-website.workers.dev | `npx wrangler deploy` from `main` |
| Design directions preview | https://designs-alphalabs-ai.alpha-labs-website.workers.dev/styles/ | `npx wrangler versions upload --preview-alias designs` from `design-lab` (doesn't touch production) |

Each `versions upload` also prints a one-off URL for that exact version (`https://<version-id>-alphalabs-ai.alpha-labs-website.workers.dev`); the alias URL above always points to the latest preview.

## Deploy

```
npx wrangler deploy                                   # production, from main
npx wrangler versions upload --preview-alias designs  # preview only
```

Add a custom domain in the Cloudflare dashboard (Workers & Pages → alphalabs-ai → Settings → Domains & Routes).

## Placeholders

Anything still to be filled in is wrapped in `<span class="ph">…</span>` and shows up highlighted in yellow. Find them all with:

```
grep -n 'class="ph"' public/*.html
```

Remove the `.ph` styling only after every placeholder is replaced.
