# kyrylkov.com

Use Node.js 22.23.4 or later. Run `npm ci` to install dependencies, `npm run dev` to develop locally, and `npm run build` to generate the static site in `dist/`.

The GitHub Pages workflow builds from `master`. In the repository’s Pages settings, set the source to **GitHub Actions** and keep `kyrylkov.com` as the custom domain.

## Permanent redirect

The static build includes a browser redirect at the old article URL. To return an HTTP 301 on the public domain, create a [Single Redirect](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/create-dashboard/) in the `kyrylkov.com` Cloudflare zone using this custom filter expression.

```text
(http.host eq "kyrylkov.com" and http.request.uri.path in {"/2017/04/25/native-promises-async-functions-nodejs-8-performance/" "/2017/04/25/native-promises-async-functions-nodejs-8-performance" "/2017/04/25/native-promises-async-functions-nodejs-8-performance/index.html"})
```

Set the redirect type to **Static**, the destination to `https://kyrylkov.com/native-promises-async-functions-nodejs-8-performance`, the status code to **301**, and enable **Preserve query string**. Enable the rule after the new article URL is live.
