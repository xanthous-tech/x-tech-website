import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/apps/ringsizer',
        destination: 'https://ringfitter.com/',
        statusCode: 301,
      },
      {
        source: '/apps/ringsizer/privacy',
        destination: 'https://ringfitter.com/docs/privacy',
        statusCode: 301,
      },
      {
        source: '/apps/ringsizer/support',
        destination: 'https://ringfitter.com/docs/support',
        statusCode: 301,
      },
      {
        source: '/apps/ringsizer/terms',
        destination: 'https://ringfitter.com/docs/terms',
        statusCode: 301,
      },
    ];
  },
};

export default withMDX(config);
