# Progress

## To do / open decisions
- [x] Built 4 themes + effects on `design-lab` with a local-only dev panel
- [x] Final theme picked: Frontier + rotating globe, live on `main` (2026-12-22)
- [ ] Globe upgrades (requested 2026-12-22; don't start until approved; est. ~2–3 h total incl. visual/accessibility checks):
  - Country outlines instead of land dots (needs a public-domain outline dataset, e.g. Natural Earth 110m, ~50–100 KB; cite it in docs) — ~1 h
  - Scroll changes the point of view: the globe tilts/turns as you scroll and a sun rises behind it — ~1 h. Must stay static under reduced motion and not hurt text contrast
  - Blinking markers on Austin, Monterrey and Nairobi (like the Atlas map); could tie to the demo tabs — ~30 min
- [ ] New browser-tab icon matching the Frontier logo
- [ ] Copy check: "small open model" (Research) and "open small language models" (Home) vs. preferred "compact models"
- [ ] Keep the Atlas map scrollytelling (dotted world map that zooms/pins Nairobi, Monterrey, Austin as you scroll) in whichever style is chosen, if it fits — user liked it (2026-12-18)
- [ ] Later (after the boss reviews everything — don't cut text yet): the site is text-heavy. It should hook people, not explain everything. Keep the main points on the page; move explanations into images (once we have them) or expandable "read more" sections. Copy must stay human-sounding and credible.
- [ ] Contact forms: choose review method (admin page + email vs Google Sheet), resume uploads or not
- [ ] Fill remaining placeholders (team, founding date, city, release date)
- [ ] Decide final workers.dev address or buy a domain
- [ ] Decide repo visibility (public repo history has older copy)

## Log
- **2026-12-22:** Site moved to the Frontier design with rotating globe (boss's pick); old theme system and dev panel removed. Further design work happens on main.
- **2026-11-26:** Built static site (Home, Research, About, Contact, 404) and deployed to Cloudflare Workers. Chose Workers over legacy Pages because Cloudflare is merging Pages into Workers.
- **2026-12-17:** Researched web effects. Chose CSS-native motion over libraries for speed, accessibility and credibility.
- **2026-12-17:** On `design-lab`: four themes (Lab, Editorial, Classroom, Midnight), scroll reveals, page transitions, "How it works" scrollytelling, count-up stats, cursor glow with a wispy trail (kept faint so content stays the focus), local-only dev panel. Fonts self-hosted (no third-party requests). Added accessibility statement and privacy policy drafts. Lighthouse accessibility fixes (heading order, underlined footer links).
- **2026-12-18:** Reworked the cursor effect into a lagging "pinch" shading, then turned it off by default (may distract educators). Code kept; can be re-enabled from the dev panel.
- **2026-12-18:** Published a preview of `design-lab` (not production) at https://designs-alphalabs-ai.alpha-labs-website.workers.dev/styles/ via `wrangler versions upload --preview-alias designs`. Re-run that command to refresh the preview after changes. Live site untouched.
- **2026-12-18:** Moved design directions from public/styles to designs/ so the live site never includes them. The demo site is built from public/ + designs/ (served at /styles/) by scripts/build-designs.sh; publish with scripts/preview-designs.sh.
