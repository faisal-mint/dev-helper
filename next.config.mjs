/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: "/tools/epoch", destination: "/", permanent: true }];
  },
};

export default nextConfig;
