/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Potrebné pre Capacitor static build - Disabled for preview with API routes
  trailingSlash: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "three"],
  },
  compiler: {
    removeConsole: {
      exclude: ['error'],
    },
  },
  // async headers() {
  //   return [
  //     {
  //       source: "/:path*",
  //       headers: [
  //         { key: "X-DNS-Prefetch-Control", value: "on" },
  //         { key: "X-Frame-Options", value: "SAMEORIGIN" },
  //         { key: "X-Content-Type-Options", value: "nosniff" },
  //         { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  //         { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  //       ],
  //     },
  //   ]
  // },
}


// import withPWAInit from 'next-pwa';
//
// const withPWA = withPWAInit({
//   dest: 'public',
//   disable: process.env.NODE_ENV === 'development',
//   register: true,
//   skipWaiting: true,
// });
//
// export default withPWA(nextConfig);
export default nextConfig;

