import type { NextConfig } from "next";

const config: NextConfig = {
  images: {
    formats: ["image/webp"],
    qualities: [75, 85],
  },
};

export default config;
