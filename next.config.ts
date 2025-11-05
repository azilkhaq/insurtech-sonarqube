import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  assetPrefix: '/app',
  basePath: '/app',
  // async redirects() {
  //   return [
  //     {
  //       source: '/',
  //       destination: '/app',
  //       permanent: true,
  //     },
  //   ];
  // },
};

export default nextConfig;
