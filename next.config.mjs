/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Exclusive partner logo (lib/content.ts)
    remotePatterns: [new URL("https://mark-up.in/logo.png")],
  },
};

export default nextConfig;
