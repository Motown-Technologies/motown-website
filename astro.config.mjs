import { defineConfig } from 'astro/config';

import tailwindcss from "@tailwindcss/vite";

import mdx from "@astrojs/mdx";

import react from "@astrojs/react";

import sitemap from "@astrojs/sitemap";

import markdownPages from "./markdown-pages.mjs";

import unpublishedLinks from "./unpublished-links.mjs";

// https://astro.build/config
export default defineConfig({
  // Required for sitemap + canonical URLs. Change if this deploys elsewhere.
  site: 'https://motowntech.com',
  // Matches vercel.json trailingSlash: one URL per page, so Google never
  // sees /about and /about/ as two pages.
  trailingSlash: 'always',
  // Astro's HTML minifier eats the significant space around inline <span>/<a>
  // when the markup puts them on their own line ("a <span>x</span> app.").
  compressHTML: false,
  server: { host: '0.0.0.0' },
  // unpublishedLinks runs first so the markdown copies get the cleaned HTML.
  integrations: [mdx(), react(), sitemap(), unpublishedLinks(), markdownPages()],
  vite: {
    plugins: [
      tailwindcss(),
      {
        // Dev only: Vercel adds the trailing slash in production
        // (vercel.json), the Astro dev server shows a 404 page instead.
        name: 'dev-trailing-slash',
        // Astro puts its own slash check at the front of the stack after
        // the server is configured, so this runs last and goes in front of it.
        enforce: 'post',
        configureServer(server) {
          const handle = (req, res, next) => {
            const [path, query] = (req.url ?? '').split('?');
            const isPage = !path.endsWith('/') && !/\.|^\/(@|_|src\/|node_modules\/)/.test(path);
            if (req.method !== 'GET' || !isPage) return next();
            res.writeHead(308, { Location: `${path}/${query ? `?${query}` : ''}` });
            res.end();
          };
          return () => server.middlewares.stack.unshift({ route: '', handle });
        }
      }
    ]
  }
});
