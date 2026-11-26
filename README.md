# Alpha Labs website

Static site (plain HTML/CSS/JS, no build step) served by Cloudflare Workers static assets.

```
public/          site files (index, about, research, contact, 404)
wrangler.jsonc   Cloudflare config
```

## Run locally

```
npx wrangler dev        # http://localhost:8787
```

## Deploy

```
npx wrangler deploy     # publishes to alpha-labs-website.<subdomain>.workers.dev
```

Add a custom domain in the Cloudflare dashboard (Workers & Pages → alpha-labs-website → Settings → Domains & Routes).

## Placeholders

Anything still to be filled in is wrapped in `<span class="ph">…</span>` and shows up highlighted in yellow. Find them all with:

```
grep -n 'class="ph"' public/*.html
```

Remove the `.ph` styling only after every placeholder is replaced.
