# alphareign.com

The website of [AlphaReign](https://github.com/AlphaReign/AlphaReign): the front page and the documentation.

It is a static site made with [Astro](https://astro.build) and Tailwind CSS. It uses the same colours, font and corner radius as the app, so the two look alike.

## Work on it

You need Node.js 24.

```sh
npm install
npm run dev        # http://localhost:4321, reloads as you save
npm run build      # writes dist/ and the search index
npm run preview    # serves dist/, with search
```

Search is made by [Pagefind](https://pagefind.app) when the site is built, so it answers in `npm run preview`, not in `npm run dev`.

## Where things are

| Path | What it is |
| --- | --- |
| `src/pages/index.astro` | The front page |
| `src/content/docs/` | The documentation, one Markdown file for each page (`.mdx` where a page shows a screenshot) |
| `src/nav.ts` | The order of the documentation in the side bar |
| `src/layouts/`, `src/components/` | The frame of the pages, the header, the search, the screenshot component |
| `src/styles/global.css` | The look. `color-schemes.css` beside it is a copy of the app's `web/src/color-schemes.css` |
| `src/assets/shots/` | Screenshots of the app: `name.webp` is the dark form, `name-light.webp` the light one |
| `public/` | Files served as they are: logos, `CNAME`, `robots.txt` |
| `scripts/sync-env.mjs` | Makes the page of environment variables from the server's own list |
| `scripts/og.mjs` | Makes the picture shown when a link is shared |

## Add or change a documentation page

1. Write `src/content/docs/<name>.md` with a `title` and a `description` at the top. Start with text and `##` headings; the page title comes from `title`.
2. Add it to `src/nav.ts`.
3. For a screenshot, name the file `.mdx` and use the `Shot` component:

   ```mdx
   import Shot from '../../components/Shot.astro'

   <Shot name="library" alt="What the picture shows" caption="A short line under it" />
   ```

Write as the app does: plain words, short sentences, and the names of buttons and pages exactly as they are shown.

## Keep it in step with the app

- **Environment variables:** after a setting changes in the server, build the server and run `npm run sync-env`. It asks the program in `../server/target` for its list (`alphareign --env-help`); another program, or a file with the list, can be named.
- **Colours:** after the app's colour schemes change, copy `web/src/color-schemes.css` to `src/styles/` and `web/src/lib/color-schemes.ts` to `src/colors.ts`.
- **Screenshots:** take them at 1440 by 900 at double density, in dark and in light, and save them as WebP in `src/assets/shots/`.

## Publishing

A push to `master` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`). In the repository settings, Pages must have **GitHub Actions** as its source. The address is in `public/CNAME`.
