// Hosts next/image may optimise. next.config.ts builds remotePatterns from this list.
export const IMAGE_HOSTS = ["res.cloudinary.com", "cdn.dummyjson.com"];

/** False for URLs the optimiser would refuse, which would otherwise show as broken (or throw in dev). */
export const canOptimise = (src: string) => {
  if (src.startsWith("/") && !src.startsWith("//")) return true;
  try {
    const url = new URL(src);
    return url.protocol === "https:" && IMAGE_HOSTS.includes(url.hostname);
  } catch {
    return false;
  }
};
