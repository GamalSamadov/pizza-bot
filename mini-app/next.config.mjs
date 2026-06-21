/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Docker/production uchun ixcham, mustaqil server chiqaramiz (.next/standalone)
  output: "standalone",
};

export default nextConfig;
