# Assets

Inter Variable and Source Serif 4 are local Latin WOFF2 files from the installed Fontsource packages. The SIL Open Font License texts accompany them in public/fonts. The monogram, procedural illustrations and book mockup were made for this site.

Run `node scripts/art.mjs` to regenerate the three WebP concept illustrations using Sharp. This overwrites those three paths. Store real screenshots separately. Next Image negotiates AVIF or WebP and uses responsive widths. The hero uses public/images/shahid-blue.webp, a three-quarter portrait adapted with imagegen from the two supplied photos. The user requested the glasses, original hairstyle and plain blue T-shirt.

The supplied blue-background portrait is served as shahid-portrait.webp, derived from shahid-about.png. The three LinkedIn project previews use the supplied screenshots with the viewer chrome cropped out. books/fictional-life.webp supplies both the texture and fallback for the book.

The hero layers two imagegen edits over the original portrait. shahid-crown.webp lowers the hair slightly and shahid-swipe.webp supplies the robotic reveal. Both are aligned to the original 1122 × 1402 frame.

School and graduation portraits use the supplied transparent PNGs with a CSS bottom fade. The project gallery uses the supplied SkyRoute, SecureBank and Porsche captures. The original SkyRoute illustration is retained separately.

The About portrait uses the full-resolution shahid-about.png. The presentation reel in components/Showcase.tsx uses WebP exports under public/slides. These are previews, with two slides for Inheritance and five each for the other seven decks. The original PowerPoint files remain outside the site.

The sharing card is public/portfolio-preview.jpg (1200 × 630). The gallery loads 800-pixel WebP thumbnails and opens the original slides in a native dialog. The interactive globe uses Natural Earth coordinates sampled from world-atlas 2.0.2.
