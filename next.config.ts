import type { NextConfig } from "next";

/** Images uploaded from the live /edit page are served by this site's own Blob store */
const blobStoreId = process.env.BLOB_READ_WRITE_TOKEN?.split("_")[3]?.toLowerCase();

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  images: {
    remotePatterns: blobStoreId
      ? [
          new URL(
            `https://${blobStoreId}.public.blob.vercel-storage.com/uploads/**`,
          ),
        ]
      : [],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
