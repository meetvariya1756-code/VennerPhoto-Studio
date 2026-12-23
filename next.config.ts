import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "cdn.sanity.io" },
      { protocol: "https", hostname: "res.cloudinary.com" },
      // Supabase Storage — replace 'your-project-ref' pattern matches all Supabase projects
      { protocol: "https", hostname: "*.supabase.co" },
      { protocol: "https", hostname: "*.supabase.in" },
      // External blog & CMS media (e.g. VennerSEO)
      { protocol: "https", hostname: "**" },
    ],
  },
};

export default nextConfig;
