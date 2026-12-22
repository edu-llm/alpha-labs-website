# Progress

## To do / open decisions
- [x] Built 4 themes + effects on `design-lab` with a local-only dev panel
- [ ] Pick the final theme, then merge `design-lab` into `main` and deploy
- [ ] Keep the Atlas map scrollytelling (dotted world map that zooms/pins Nairobi, Monterrey, Austin as you scroll) in whichever style is chosen, if it fits — user liked it (2026-12-18)
- [ ] Later (after the boss reviews everything — don't cut text yet): the site is text-heavy. It should hook people, not explain everything. Keep the main points on the page; move explanations into images (once we have them) or expandable "read more" sections. Copy must stay human-sounding and credible.
- [ ] Contact forms: choose review method (admin page + email vs Google Sheet), resume uploads or not
- [ ] Fill remaining placeholders (team, founding date, city, release date)
- [ ] Decide final workers.dev address or buy a domain
- [ ] Decide repo visibility (public repo history has older copy)

## Log
- **2026-11-26:** Built static site (Home, Research, About, Contact, 404) and deployed to Cloudflare Workers. Chose Workers over legacy Pages because Cloudflare is merging Pages into Workers.
- **2026-12-17:** Researched web effects. Chose CSS-native motion over libraries for speed, accessibility and credibility.
- **2026-12-17:** On `design-lab`: four themes (Lab, Editorial, Classroom, Midnight), scroll reveals, page transitions, "How it works" scrollytelling, count-up stats, cursor glow with a wispy trail (kept faint so content stays the focus), local-only dev panel. Fonts self-hosted (no third-party requests). Added accessibility statement and privacy policy drafts. Lighthouse accessibility fixes (heading order, underlined footer links).
- **2026-12-18:** Reworked the cursor effect into a lagging "pinch" shading, then turned it off by default (may distract educators). Code kept; can be re-enabled from the dev panel.
- **2026-12-18:** Published a preview of `design-lab` (not production) at https://designs-alphalabs-ai.alpha-labs-website.workers.dev/styles/ via `wrangler versions upload --preview-alias designs`. Re-run that command to refresh the preview after changes. Live site untouched.
- **2026-12-18:** Moved design directions from public/styles to designs/ so the live site never includes them. The demo site is built from public/ + designs/ (served at /styles/) by scripts/build-designs.sh; publish with scripts/preview-designs.sh.
- **2026-12-22:** Boss feedback: Frontier looks good; replace its hero arc with a slowly rotating 3D-style globe in the same palette; keep the scrolling languages (greetings marquee). Leaning Frontier + globe as the final direction.
