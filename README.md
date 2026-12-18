# Astro Starter Kit: Minimal

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 🔍 Search indexing

Live at <https://zakymubarok.vercel.app>. Deploys run automatically on every push
to `main`.

`src/site.ts` is the only place the origin is defined; canonical URLs, Open
Graph URLs, the sitemap, and `robots.txt` all read from it.

A `*.vercel.app` domain has no DNS records, so Search Console verification uses
the URL-prefix method. Either:

- **HTML tag:** set `PUBLIC_GOOGLE_SITE_VERIFICATION` (see `.env.example`) and
  redeploy, or
- **HTML file:** drop the downloaded `google<token>.html` into `public/`.

Then submit `https://zakymubarok.vercel.app/sitemap.xml` in Search Console.

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
