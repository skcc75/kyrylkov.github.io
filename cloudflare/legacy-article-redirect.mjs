const articlePath = '/native-promises-async-functions-nodejs-8-performance';
const legacyPath = `/2017/04/25${articlePath}`;
const legacyPaths = new Set([legacyPath, `${legacyPath}/`, `${legacyPath}/index.html`]);

export default {
  fetch(request) {
    const url = new URL(request.url);
    if (url.hostname !== 'kyrylkov.com' || !legacyPaths.has(url.pathname)) {
      return fetch(request);
    }

    return Response.redirect(`https://kyrylkov.com${articlePath}${url.search}`, 301);
  },
};
