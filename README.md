# Caesar Ning’s portfolio

This Next.js site builds to static HTML, CSS, JavaScript, and images. Content lives in the repository.

## Develop and build

Install dependencies with `npm ci` and run `npm run dev` for local development.
Run `npm run build` to generate `out/`. To preview the export, run
`python3 -m http.server 8000 --directory out` and open `http://localhost:8000`.
Deploy the contents of `out/` at the root of a static host.

## Edit content

- Edit the bio and résumé in `data/home.ts`.
- Add projects to `data/projects.json` and published posts to `data/blogs.json`. Their numeric IDs determine their permanent URLs. See `data/portfolio.ts` for the fields.
- The hobbies page uses the interests in `data/home.ts` by default. Add entries to `data/hobbies.json` to supply a separate list.
- Save images in `public/images/` and reference them as `/images/filename.jpg`.

Rebuild and publish `out/` after changing content.
