const markdownRoutes = ['/open', '/blog/:slug'];
module.exports = {
  env: { NEXT_PUBLIC_VERCEL: process.env.VERCEL },
  async headers() { return [{ source: '/(.*)', headers: [{ key: 'X-Frame-Options', value: 'DENY' }] }]; },
  async rewrites() {
    return {
      beforeFiles: [
        ...markdownRoutes.map((source) => ({ source: `${source}\\.md`, destination: `/api/markdown${source}` })),
        ...markdownRoutes.map((source) => ({ source, has: [{ type: 'header', key: 'accept', value: '(.*)text/markdown(.*)' }], destination: `/api/markdown${source}` })),
      ],
      afterFiles: [{ source: '/robots.txt', destination: '/api/robots' }],
    };
  },
  async redirects() { return [{ source: '/why', destination: '/open', permanent: true }, { source: '/blog/old-:name', destination: '/blog/:name', permanent: true }, { source: '/beds/closed-bed', destination: '/open', permanent: false }, { source: '/away', destination: 'https://garden.example', permanent: false }]; },
};
