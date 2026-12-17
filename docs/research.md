# Research

## Web effects and style directions (2026-12-17)

**TLDR:** Use CSS-native scroll reveals, cross-page View Transitions, one sticky "scrollytelling" section, and strong typography. Skip custom cursors, smooth-scroll libraries, scroll-jacking and WebGL. For an education audience, speed and clarity are themselves credibility signals.

### Platform facts
- **CSS scroll-driven animations** (`animation-timeline: view()/scroll()`): Baseline 2026, in all current major browsers. No JS, GPU-run. Wrap in `@supports` + `prefers-reduced-motion: no-preference` so content is visible by default.
- **View Transitions:** `@view-transition { navigation: auto; }` gives smooth page-to-page fades. Unsupported browsers just navigate normally.
- **GSAP:** fully free for commercial use since 3.13 (Apr 2025), including SplitText and ScrollTrigger. About 40 KB. Use only if CSS can't do something.
- **Lenis smooth scroll:** main-thread, accessibility trade-offs. Avoid.

### Fit for an education site
| Good | Maybe (subtle) | Avoid |
|---|---|---|
| Fade/slide reveals on scroll, scroll progress bar, page transitions, sticky scrollytelling, clip-path image reveal (1–2 images), count-ups for real stats | Headline line-by-line reveal, card spotlight hover, language marquee, serif weight/optical-size shifts, slow dot-grid background | Custom cursor, magnetic buttons, smooth-scroll libraries, scroll-jacking, particle/WebGL fields, preloaders |

### Theme directions
1. **Editorial Paper:** warm off-white, navy ink, blue accent. Big serif, clip-path image reveals, sticky essay section.
2. **Research Lab Grid:** white with hairline grid, mono labels. Faint pointer-reactive dot grid, spotlight cards.
3. **Warm Classroom:** cream, terracotta, deep green. Friendlier serif, illustrations, language marquee.
4. **Midnight Signal:** dark navy hero with a slow blue gradient, light body below. Serif on dark, page transitions.

### Sources
- https://css-tricks.com/gsap-is-now-completely-free-even-for-commercial-use/
- https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline/view
- https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API
- https://github.com/darkroomengineering/lenis
- https://adamarant.com/en/blog/immersive-web-stack-in-2026-lenis-gsap-and-what-to-skip
