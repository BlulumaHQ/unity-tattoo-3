// Cloudflare Worker in front of the static build.
// 1) www -> bare domain (301)  2) keep temporary hosts out of Google  3) unknown URLs open the app
const APEX = "unity-tattoo.com";
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (APEX && url.hostname === "www." + APEX) {
      url.hostname = APEX;
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }
    let res = await env.ASSETS.fetch(request);
    const temporary = /\.(workers\.dev|designpreview\.dev|bluluma\.com)$/.test(url.hostname);
    if (!temporary) return res;
    res = new Response(res.body, res);
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    return res;
  },
};
