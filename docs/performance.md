# Local production audit

Mobile Lighthouse on the Home route, headless Chrome, default simulated throttling on loopback. The same test options were used before and after the refinements.

| Measure | Baseline | Refined |
| --- | ---: | ---: |
| Performance | 86 | 91 |
| Accessibility | 92 | 100 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |
| Largest contentful paint | 0.9 s | 0.8 s |
| Cumulative layout shift | 0 | 0 |
| Total blocking time | 550 ms | 370 ms |
| Initial transfer | 1,993 KiB | 285 KiB |

The original 1.7 MB PNG is preserved. The responsive About portrait uses a 115 KB WebP source. Thumbnails are separate from full slide previews. On a text-only phone hero the browser defers the scroll engine until the page starts moving. Reduced-motion visitors can read the content without initializing that engine. The globe reuses a cached background and the 3D cover requests frames on demand.

Treat the results as individual lab samples. Lighthouse CPU timings vary with machine load. Long tasks during hydration remain worth profiling. Recheck field interaction latency and sustained frame rates on real Android, iOS and integrated-graphics laptops after deployment. Set the public origin before building so canonical links, sitemap and share cards use the production domain.
