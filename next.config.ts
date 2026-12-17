import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ['next-mdx-remote'],
  trailingSlash: false,
  // Gated lead-magnet PDFs live outside public/ so they cannot be fetched
  // directly, and the route reads them via a process.cwd() path that
  // @vercel/nft cannot trace. Without this they are absent from the
  // serverless bundle and every download 500s in production while working
  // fine locally. See src/app/api/lead-magnets/[slug]/route.ts.
  outputFileTracingIncludes: {
    '/api/lead-magnets/[slug]': ['./src/assets/collateral/**'],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
        ],
      },
      // WEB 117: only the production host may be indexed. Any other host
      // (insero-website.vercel.app, preview URLs, localhost) gets noindex.
      // Pages there already canonicalise to insero.cloud; this keeps the
      // copies out of the index altogether. robots.txt stays open on purpose:
      // a Disallow would stop crawlers from ever reading this header.
      {
        source: '/(.*)',
        missing: [{ type: 'host', value: 'insero.cloud' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
    ];
  },
  async redirects() {
    return [
      // Redirect www to non-www for canonical consistency
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.insero.cloud',
          },
        ],
        destination: 'https://insero.cloud/:path*',
        permanent: true,
      },
      // /tools and /guides were folded into the Learn hub (WEB 53). Exact
      // paths only: the tool pages under /tools/* stay where they are.
      // 301 (not Next's default 308 for permanent) as the brief specifies.
      {
        source: '/tools',
        destination: '/resources#tools',
        statusCode: 301,
      },
      {
        source: '/guides',
        destination: '/resources#downloads',
        statusCode: 301,
      },
      // The /audit page was folded into the Contact page's Bill review tab.
      {
        source: '/audit',
        destination: '/contact?tab=bill-review',
        permanent: true,
      },
      // The "Welcome to Insero Resources" placeholder article was removed.
      {
        source: '/resources/welcome',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/resources/multi-location-telecom-sourcing',
        destination: '/resources/multi-location-quotes-without-the-legwork',
        permanent: true,
      },
      {
        source: '/solutions',
        destination: '/services',
        permanent: true,
      },
      // The SD-WAN page moved from /services/sdwan to /services/sd-wan.
      {
        source: '/services/sdwan',
        destination: '/services/sd-wan',
        permanent: true,
      },
      {
        source: '/team',
        destination: '/',
        permanent: true,
      },
      {
        source: '/providers',
        destination: '/',
        permanent: true,
      },
      {
        source: '/home-2',
        destination: '/',
        permanent: true,
      },
      {
        source: '/real-world-examples',
        destination: '/services',
        permanent: true,
      },
      // Old WordPress URLs confirmed 404ing in Google Search Console
      {
        source: '/what-we-do',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/blog',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/category/blog',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/2023/09/01/this-is-the-second-blog-post',
        destination: '/resources',
        permanent: true,
      },
      // Broad catch-alls for common WordPress URL structures
      {
        source: '/category/:slug*',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/tag/:slug*',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/author/:slug*',
        destination: '/resources',
        permanent: true,
      },
      // Old dated permalink pattern (e.g. /2023/09/01/some-post)
      {
        source: '/:year(\\d{4})/:month(\\d{2})/:slug*',
        destination: '/resources',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
