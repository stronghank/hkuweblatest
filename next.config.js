// /* eslint-disable import/no-extraneous-dependencies */
// const withBundleAnalyzer = require('@next/bundle-analyzer')({
//   enabled: process.env.ANALYZE === 'true',
// });

// module.exports = withBundleAnalyzer({
//   eslint: {
//     dirs: ['.'],
//   },
//   poweredByHeader: false,
//   trailingSlash: true,
//   basePath: '/hkuwebcatalog',

//   // The starter code load resources from `public` folder with `router.basePath` in React components.
//   // So, the source code is "basePath-ready".
//   // You can remove `basePath` if you don't need it.
//   reactStrictMode: true,
//   async rewrites() {
//     return [
//         {
//             source: '/callback/:path*',
//             destination: '/api/auth/callback/:path*',
//         }
//     ];
// }
// });

/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: "/hkuwebcatalog",

  // 开启 React 严格模式
  reactStrictMode: true,

  // 页面输出配置
  output: "standalone",

  // API 路由重写
  // async rewrites() {
  //   return [
  //     {
  //       source: "/api/auth/:path*",
  //       destination: "/api/auth/:path*",
  //     },
  //   ];
  // },
  // async rewrites() {
  //   return [
  //     {
  //       source: "/hkuwebcatalog/api/auth/:path*",
  //       destination: "/api/auth/:path*",
  //     },
  //     {
  //       source: "/api/auth/:path*",
  //       destination: "/api/auth/:path*",
  //     },
  //     {
  //       source: "/hkuwebcatalog/auth/:path*",
  //       destination: "/auth/:path*",
  //     },
  //     {
  //       source: "/error",
  //       destination: "/auth/error",
  //     },
  //     {
  //       source: "/session",
  //       destination: "/api/auth/session",
  //     },
  //     {
  //       source: "/api/auth/_log",
  //       destination: "/api/auth/log",
  //     },
  //   ];
  // },
};

module.exports = nextConfig;
