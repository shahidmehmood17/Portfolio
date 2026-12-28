# Shahid Mehmood — Beyond the Ordinary

Use Node 24 LTS or a compatible newer release. The original build ran on Node 26.15 with npm 11.21.

```sh
npm ci
npm run dev
```

Visit [the local site](http://127.0.0.1:3000). All server scripts bind to loopback. For a production preview stop the development process, run `npm run build` then `npm start`. Use a separate terminal for `npm run lint`, `npm run typecheck` and `npm test`. Playwright expects Chrome installed and a running site at port 3000 or TEST_URL. Screenshots go to checks/.

## Editing

- Edit data/content.ts for the biography, links, skills, book details and projects. The book excerpt is optional. Only add text from an approved manuscript. Book cover and static alternative share public/images/books/fictional-life.webp.
- The About page offers public/shahid-mehmood-resume.pdf for download. Check the existing PDF’s contact details and job history before release. Certificates and presentation previews use local WebP files. Keep original documents outside public.
- Home uses all seven entries. Work shows the first four as featured and the remaining demo and concept briefs in Creative Lab. Keep this order when updating data or adjust both selectors together. Optional fields include stack, contribution, repos, live, overview and screens. Check claims against the underlying project.
- Set SITE_URL to the full production origin before building. The Vercel production domain is used when available. Without either variable the sitemap uses the local origin. Use the standard Next.js preset on Vercel. No deployment has been performed.

See [architecture](docs/architecture.md), [assets](docs/assets.md) and [performance](docs/performance.md).

