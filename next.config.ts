import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    '192.168.1.178',
    'test-hostingsite.callumcollins.com'
  ]
};

export default nextConfig;
