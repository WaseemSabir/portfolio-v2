# [Waseem Sabir](https://www.waseemsabir.com)

Personal portfolio and engineering notes built with Next.js 16, React 19, TypeScript and CSS. The homepage and posts render as static HTML. Fonts are served locally, and the theme follows the system until a visitor chooses a preference.

## Run locally

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To check a production build, run the following commands.

```sh
npm run lint
npm run build
npm start
```

## Update the site

- Edit the profile, work history and project list in `src/content/*.json`. The introduction and contribution links live in `src/components/Hero.tsx` and `src/components/About.tsx`.
- Add trusted, local MDX files to `src/content/writing/`. The filename becomes the public slug. Use lowercase letters, numbers and hyphens. Keep existing filenames stable when revising a post.
- Set `title`, `description`, `tag` and a quoted ISO `date` in the front matter. Add `updated` for a revision or set `published: false` for a draft. The Writing link, homepage section, archive and sitemap entries appear when at least one post is published. Rebuild after changing publication status.
- Set the canonical origin in `src/content/seo.json`. The sitemap, page metadata and social previews use the same post data.
- The public résumé has its own LaTeX source in `resume/`. Build it with the commands at the top of the file and check the one-page PDF in `public/` before committing it.

## License

[MIT](LICENSE)
