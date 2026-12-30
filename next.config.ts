import type { NextConfig } from "next";
import { IMAGE_HOSTS } from "./lib/image-hosts";

// Stores now live under /{storeSlug}. Old single-store URLs go to the original store.
const DEFAULT_STORE = process.env.DEFAULT_STORE_SLUG || "hmx1";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: IMAGE_HOSTS.map((hostname) => ({ protocol: "https" as const, hostname })),
  },
  async redirects() {
    return [
      // The old address moved to drape.harshalx1.dev
      { source: "/:path*", has: [{ type: "host", value: "shop.harshalx1.dev" }], destination: "https://drape.harshalx1.dev/:path*", permanent: false },
      // First slug the HMX1 store had (briefly live)
      { source: "/hmx1-b5fffe/:path*", destination: "/hmx1/:path*", permanent: true },
      { source: "/products", destination: `/${DEFAULT_STORE}/products`, permanent: false },
      { source: "/products/:id", destination: `/${DEFAULT_STORE}/products/:id`, permanent: false },
      { source: "/categories/:id", destination: `/${DEFAULT_STORE}/categories/:id`, permanent: false },
      { source: "/cart", destination: `/${DEFAULT_STORE}/cart`, permanent: false },
      { source: "/orders", destination: `/${DEFAULT_STORE}/orders`, permanent: false },
    ];
  },
};

export default nextConfig;
