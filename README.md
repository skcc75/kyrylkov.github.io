# kyrylkov.com

Use Node.js 22.23.4 or later. Run `npm ci` to install dependencies, `npm run dev` to develop locally, and `npm run build` to generate the static site in `dist/`.

The GitHub Pages workflow builds from `master`. In the repository’s Pages settings, set the source to **GitHub Actions** and keep `kyrylkov.com` as the custom domain.

## Permanent redirect

The Cloudflare Worker in `cloudflare/` returns an HTTP 301 for the old dated article URL, including its slash and `index.html` variants. It preserves the query string. Deploy the Worker with `npx wrangler deploy --config cloudflare/wrangler.json` after the new article URL is live. The GitHub Pages build also includes an HTML redirect for the dated URL.
