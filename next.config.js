/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: "/hkuwebcatalog",

  // 开启 React 严格模式
  reactStrictMode: true,

  // 页面输出配置
  output: "standalone",

  // API 路由重写
  async rewrites() {
    return [
      {
        source: "/callback/:path*",
        destination: "/api/auth/callback/:path*",
      } /*,
      {
        source: "/api/auth/:path*",
        destination: "/api/auth/:path*",
      },
      {
        source: "/hkuwebcatalog/api/auth/:path*",
        destination: "/api/auth/:path*",
      },*/,
    ];
  },
};

module.exports = nextConfig;
