import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // React <ViewTransition> integration: blog covers morph between the list
    // and the article, and pages crossfade on navigation.
    viewTransition: true,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
      { protocol: "https", hostname: "encrypted-tbn0.gstatic.com" },
    ],
  },
  async redirects() {
    return [
      {
        // Post was rewritten around the current POS sync numbers.
        source: "/blog/pos-sap-sync-5000-records",
        destination: "/blog/pos-sync-checkpoints-selective-repair",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
