# Performance and validation

The final production build passed lint, strict TypeScript and static generation. Six Playwright tests passed on local headless Chrome with software WebGL enabled. Test coverage includes menu focus and Escape, anchor navigation, portrait hover and reset, slideshow controls and keyboard, case routes, back and forward history, skills, book, reduced motion, no JavaScript and unavailable WebGL.

| CSS viewport | Early LCP | Early CLS |
| --- | ---: | ---: |
| 1440 × 900 | 792 ms | 0.000605 |
| 820 × 1180 | 492 ms | 0.001306 |
| 390 × 844 | 316 ms | 0.001506 |

These are individual localhost observations via PerformanceObserver shortly after scene startup, before interaction. The layout shift observer sums early shifts without recent input. The network and CPU were unthrottled. The values are not field percentiles. Lighthouse, INP, sustained frame rate, real mobile hardware, Safari, Firefox and the Latitude 5410 remain unverified.

The updated hero uses a 362 KB transparent WebP with no WebGL requirement. DPR starts capped at 1.5 and drops to 0.9 after repeated slow frames. The scene uses demand rendering and stops offscreen. The book requests frames while settling. No full-screen postprocessing, duplicate Lenis clock or remote textures are used.

Before release, run Lighthouse on the deployed origin with final assets. Profile frame pacing on integrated graphics and a real phone. Check the real cover in both WebGL and static mode. Revisit image sizes if the supplied files change the performance budget.







