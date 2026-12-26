# Architecture

App Router statically generates /, /projects, /vision, /book and /work/[slug]. The root layout provides fonts, metadata and navigation. Server components own copy and file checks. Interactive islands handle menus, portrait effects, animation and WebGL. app/styles.css holds tokens and responsive styles alongside Tailwind utilities.

The browser checks covered [GSAP Scroll](https://gsap.com/scroll/) and [Sunlens](https://www.scrolltide.co/#c-sunlens). The former informed typography pacing and pauses between transitions. The latter informed the highlight that travels between menu rows. No reference assets were copied.

The light palette uses warm ivory and cobalt with dark ink type. The project covers retain their dark art direction, while the manuscript section uses pale rose and crimson. The quote between About and Work uses sticky positioning, SplitText and SVG strokes drawn by scroll progress. Glyph halves separate before the second line arrives. Reduced motion and script-free pages show the complete text immediately. The layout tolerates body-level attribute mismatches from writing extensions. Descendants retain normal hydration checks.

Motion mounts inside each route so SplitText runs after hydration. GSAP matchMedia scopes Lenis, ticker cleanup, scroll reveals, Flip and cursor effects. Selected work and Projects share a responsive grid. A sticky viewport and scrubbed timeline reveal the favorite quote before Skills. Details elements and native anchors keep the core content available without scripts. Esc closes the menu and returns focus.

Cross-document View Transitions use matching image names for the project routes. Ordinary document links are intentional, hence the ESLint navigation exception. Browsers without support use native navigation. Next Link handles the header. If native history restoration misses the gallery, the saved position relative to it is restored.

The dynamic scene module uses React Three Fiber. On hover-capable devices the book loads once near the viewport and stays mounted. Only hovering the book changes its angle. Touch-only devices use the static cover. Only the visible section requests frames. The transparent hero portrait uses its native aspect ratio with a CSS fade. Pointer movement within the face moves the entire portrait by a few pixels. Pointer exit, scroll and blur reset the position. Reduced motion bypasses these hooks. The book uses physical lighting, a separate unlit artwork plane, procedural paper texture and rounded boards. The supplied cover also appears when WebGL is unavailable. No external model or lighting downloads are needed.




