import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // photos are encoded at 90 (sharp, close to the source); 75 stays allowed for anything else
    qualities: [75, 90],
  },
  async redirects() {
    // Keep the old site's URLs working.
    return [
      { source: "/about_us", destination: "/about", permanent: true },
      { source: "/facials", destination: "/services/facials", permanent: true },
      { source: "/microdermabrasion", destination: "/services/microdermabrasion", permanent: true },
      { source: "/microblading", destination: "/services/microblading", permanent: true },
      { source: "/bb-glow-facials", destination: "/services/bb-glow", permanent: true },
      // Short link to the salon's video on YouTube
      { source: "/watch", destination: "https://www.youtube.com/watch?v=z6YZ206XY2M", permanent: false },
      { source: "/youtube", destination: "https://www.youtube.com/@krkthreadingsalonandspa1578", permanent: false },
    ];
  },
};

export default nextConfig;
