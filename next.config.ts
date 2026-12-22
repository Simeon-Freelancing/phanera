import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Name corrected from "Austin" to "Austine"; keep the old link working.
      {
        source: "/team/austin-elumeze",
        destination: "/team/austine-elumeze",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
