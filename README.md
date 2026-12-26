# Shahid Mehmood — Beyond the Ordinary

Use Node 24 LTS or a compatible newer release. The original build ran on Node 26.15 with npm 11.21.

```sh
npm ci
npm run dev
```

Visit [the local site](http://127.0.0.1:3000). All server scripts bind to loopback. For a production preview stop the development process, run `npm run build` then `npm start`. Use a separate terminal for `npm run lint`, `npm run typecheck` and `npm test`. Playwright expects Chrome installed and a running site at port 3000 or TEST_URL. Screenshots go to checks/.

## Editing

- Edit data/content.ts for the biography fields, skills, links, manuscript synopsis and projects. Edit the introduction in app/page.tsx and writing notes in app/book/page.tsx. These are editable first-person drafts based on the supplied brief. LinkedIn required sign-in, so no profile history was imported. Confirm the draft skill groupings before publishing.
- Enter a plain email address, GitHub URL and résumé path such as /resume.pdf. Copy the PDF to public/resume.pdf. Empty fields keep links hidden and show a résumé notice. The current About portrait is /images/shahid.webp. Change person.portrait to replace it.
- Drop the original WebP into public/images/books/fictional-life.webp and rebuild. The server reads the dimensions and uses the file as supplied. A blank binding appears in its absence.
- Each Project accepts stack, status, lessons, github, live and screens (objects with src and alt). Use local paths starting with /images/. Concept briefs describe possible approaches only. Replace them with verified outcomes. The home gallery and /projects share the project list. Each slug needs a matching WebP under public/images.
- Set SITE_URL to the full production origin before building. The Vercel production domain is used when available. Without either variable the sitemap uses the local origin. Use the standard Next.js preset on Vercel. No deployment has been performed.

See [architecture](docs/architecture.md), [assets](docs/assets.md) and [performance](docs/performance.md).

