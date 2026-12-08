const REDIRECTS = {
  '/blog/how-to-calculate-cpm-for-ad-campaigns/': '/blog/cpm-formula-how-it-works/',
  '/blog/what-is-cost-per-thousand-impressions/': '/blog/cpm-formula-how-it-works/',
  '/blog/cpm-advertising-explained-beginners/': '/blog/cpm-formula-how-it-works/',
  '/blog/how-to-calculate-advertising-cpm-effectively/': '/blog/cpm-formula-how-it-works/',
  '/blog/ad-viewability-invalid-traffic-real-cpm/': '/blog/viewable-cpm-guide/',
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const target = REDIRECTS[url.pathname];
    if (target && (request.method === 'GET' || request.method === 'HEAD')) {
      return Response.redirect(url.origin + target + url.search, 301);
    }
    return env.ASSETS.fetch(request);
  },
};
