# Libraries for each part

The add-on works without any of these. Add one only when you need more than the built-in code.
Versions and licences checked on the npm registry, 24 December 2026. Check the licence again before commercial work.

| Part | Library (npm) | Version | Licence | Use it for |
|---|---|---|---|---|
| Animations, motion effects | motion | 15.0.3 | MIT | Springs and gestures |
| Animations, timelines | animejs | 5.1.0 | MIT | Sequences and SVG |
| Advanced scroll and text | gsap | 3.15.1 | GSAP standard "no charge" | Pinning, split text. Not open source; read the terms |
| Lists, sorting, undo | @formkit/auto-animate | 0.11.0 | MIT | Smooth add, remove, reorder |
| Drag and drop | sortablejs | 1.15.7 | MIT | Touch reordering |
| Smooth scroll | lenis | 1.3.32 | MIT | Optional; turn off for reduced motion |
| Globe | cobe | 2.2.1 | MIT | Light dotted globe |
| 3D | three | 0.188.0 | MIT | Real 3D scenes |
| After Effects files | lottie-web | 5.13.0 | MIT | Play JSON animations |
| Particles | @tsparticles/engine | 4.6.0 | MIT | Stars and particles |
| Burst | canvas-confetti | 1.9.4 | ISC | Celebrations |
| Count-up | countup.js | 2.10.1 | MIT | Number counters |
| Swipe tabs, carousels | embla-carousel | 8.6.0 | MIT | Touch sliding |
| Toasts (React) | sonner | 2.0.8 | MIT | Notifications |
| Icons | lucide | 1.96.0 | ISC | Menu and UI icons |
| Cookie consent | vanilla-cookieconsent | 3.3.1 | MIT | Categories of consent |
| Accessibility testing | axe-core | 4.14.1 | MPL-2.0 | Find accessibility errors |
| Clean HTML input | dompurify | 3.5.2 | MPL-2.0 or Apache-2.0 | Stop XSS |
| Server validation | zod | 4.6.7 | MIT | Check input on the server |
| Rate limiting (Express) | express-rate-limit | 8.7.6 | MIT | Limit requests |
| Security headers (Express) | helmet | 9.0.0 | MIT | Set headers |
| CORS (Express) | cors | 2.8.6 | MIT | Allow only your domains |
| Image compression | sharp | 0.35.6 | Apache-2.0 | WebP and AVIF |

**Be careful:** typed.js 3.0.0 is GPL-3.0, which can require you to share your source code. Use the built-in typewriter instead.

Pin an exact version, for example `npm install motion@15.0.3`, and run `npm audit`.

## Built into the browser
- **Scroll-driven animations:** Chrome, Edge, Safari 26 and Firefox 159 (October 2026). See modern.css.
- **View transitions:** same-page works in current major browsers; page-to-page support still varies, so treat it as a bonus.
